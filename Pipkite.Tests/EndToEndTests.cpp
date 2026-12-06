// End-to-end integration: launches the real Pipkite.Engine.exe and the test MT5 terminal
// (which drives the real MT5BridgeHost.dll + signed bridge implementation), then acts as the UI over the
// authenticated pipe. Runs in an isolated data directory and pipe instance so it never touches a real
// installation. Skipped when the binaries are not built next to the test runner.

#include <windows.h>
#include <winsock2.h>

#include <algorithm>
#include <cctype>
#include <condition_variable>
#include <filesystem>
#include <fstream>
#include <future>
#include <iterator>
#include <map>
#include <mutex>
#include <thread>

#include <nlohmann/json.hpp>

#include "Pipkite.Core/ParserTemplate.h"
#include "Pipkite.Core/Uuid.h"
#include "Pipkite.Engine/Http.h"
#include "Pipkite.Protocol/Crypto.h"
#include "Pipkite.Protocol/Envelope.h"
#include "Pipkite.Protocol/NamedPipe.h"
#include "Pipkite.Protocol/Platform.h"
#include "TestFramework.h"

using namespace sr;
using nlohmann::json;
namespace fs = std::filesystem;

namespace {

struct Proc {
    PROCESS_INFORMATION pi{};
    bool start(const std::wstring& cmd) {
        STARTUPINFOW si{sizeof si};
        std::wstring c = cmd;
        return CreateProcessW(nullptr, c.data(), nullptr, nullptr, FALSE, CREATE_NO_WINDOW, nullptr, nullptr, &si, &pi) != 0;
    }
    void kill() {
        if (pi.hProcess) {
            TerminateProcess(pi.hProcess, 0);
            WaitForSingleObject(pi.hProcess, 3000);
            CloseHandle(pi.hProcess);
            CloseHandle(pi.hThread);
            pi = {};
        }
    }
    bool waitExit(unsigned ms) { return pi.hProcess && WaitForSingleObject(pi.hProcess, ms) == WAIT_OBJECT_0; }
    ~Proc() { kill(); }
};

// A stand-in for an OpenAI-compatible AI provider on 127.0.0.1: answers /models and /chat/completions, one
// request per connection, and keeps what it received.
struct FakeAiProvider {
    SOCKET listener = INVALID_SOCKET;
    int port = 0;
    std::string chatAnswer;  // the model's answer text
    std::map<std::string, std::string> files;  // other paths served as-is, e.g. a fake GitHub release
    std::map<std::string, std::string> redirects;  // path -> Location of a 302
    std::mutex mu;
    std::vector<std::string> requests;  // request line, headers and body of each
    std::thread worker;
    bool started = false;

    bool start() {
        WSADATA w;
        if (WSAStartup(MAKEWORD(2, 2), &w) != 0) return false;
        started = true;
        listener = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
        sockaddr_in a{};
        a.sin_family = AF_INET;
        a.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
        int len = sizeof a;
        if (bind(listener, reinterpret_cast<sockaddr*>(&a), sizeof a) != 0 || listen(listener, 4) != 0 ||
            getsockname(listener, reinterpret_cast<sockaddr*>(&a), &len) != 0)
            return false;
        port = ntohs(a.sin_port);
        worker = std::thread([this] { serve(); });
        return true;
    }

    void serve() {
        for (;;) {
            SOCKET c = accept(listener, nullptr, nullptr);
            if (c == INVALID_SOCKET) return;  // stop() closed the listener
            std::string req;
            char buf[4096];
            std::size_t want = std::string::npos;
            for (;;) {
                const auto end = req.find("\r\n\r\n");
                if (end != std::string::npos && want == std::string::npos) {
                    std::string head = req.substr(0, end);
                    std::transform(head.begin(), head.end(), head.begin(), [](unsigned char ch) { return static_cast<char>(std::tolower(ch)); });
                    const auto cl = head.find("content-length:");
                    want = end + 4 + (cl == std::string::npos ? 0 : std::stoul(head.substr(cl + 15)));
                }
                if (want != std::string::npos && req.size() >= want) break;
                const int n = recv(c, buf, sizeof buf, 0);
                if (n <= 0) break;
                req.append(buf, n);
            }
            const auto sp = req.find(' ');
            const std::string path = sp == std::string::npos ? "" : req.substr(sp + 1, req.find(' ', sp + 1) - sp - 1);
            if (redirects.count(path)) {
                const std::string head = "HTTP/1.1 302 Found\r\nLocation: " + redirects[path] + "\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
                {
                    std::lock_guard lock(mu);
                    requests.push_back(req);
                }
                send(c, head.data(), static_cast<int>(head.size()), 0);
                closesocket(c);
                continue;
            }
            if (files.count(path)) {
                const std::string& f = files[path];
                const std::string head = "HTTP/1.1 200 OK\r\nContent-Type: application/octet-stream\r\nContent-Length: " + std::to_string(f.size()) +
                                         "\r\nConnection: close\r\n\r\n";
                send(c, head.data(), static_cast<int>(head.size()), 0);
                send(c, f.data(), static_cast<int>(f.size()), 0);
                closesocket(c);
                continue;
            }
            const bool models = req.find(" /v1/models ") != std::string::npos;
            std::string body = models ? std::string(R"({"object":"list","data":[]})")
                                      : json{{"choices", json::array({{{"index", 0}, {"message", {{"role", "assistant"}, {"content", chatAnswer}}}}})}}.dump();
            if (path.find("/ai/suggest") != std::string::npos) {  // a signal review: a Good verdict for its requestId
                const json in = json::parse(req.substr(req.find("\r\n\r\n") + 4), nullptr, false);
                body = json{{"requestId", in.is_object() ? in.value("requestId", "") : ""}, {"verdict", "Good"}, {"reasons", json::array()}, {"modelVersion", "test"}}.dump();
            }
            const std::string resp = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: " + std::to_string(body.size()) +
                                     "\r\nConnection: close\r\n\r\n" + body;
            {
                std::lock_guard lock(mu);  // recorded before answering, so the caller sees it once its call returns
                requests.push_back(req);
            }
            send(c, resp.data(), static_cast<int>(resp.size()), 0);
            closesocket(c);
        }
    }

    void stop() {
        if (!started) return;
        started = false;
        if (listener != INVALID_SOCKET) closesocket(listener);
        listener = INVALID_SOCKET;
        if (worker.joinable()) worker.join();
        WSACleanup();
    }
    ~FakeAiProvider() { stop(); }
};

}  // namespace

TEST(http_https_only_and_keys_stay_with_their_server) {
    using engine::httpRequest;
    CHECK(httpRequest("GET", "file:///C:/Windows/win.ini", "", "", 2000).status == 0);
    CHECK(httpRequest("GET", "http://example.com/", "", "", 2000).error.find("https") != std::string::npos);
    FakeAiProvider s;
    CHECK(s.start());
    const std::string port = std::to_string(s.port);
    s.redirects["/same"] = "/v1/models";
    s.redirects["/away"] = "http://localhost:" + port + "/v1/models";  // another host name: the key must not follow
    CHECK(httpRequest("GET", "http://127.0.0.1:" + port + "/same", "", "", 5000, 1 << 20, {{"X-License-Key", "KEY-SAME-111"}}).status == 200);
    CHECK(httpRequest("GET", "http://127.0.0.1:" + port + "/away", "", "", 5000, 1 << 20, {{"X-License-Key", "KEY-AWAY-222"}}).status == 200);
    std::lock_guard lock(s.mu);
    auto count = [&](const char* key) { return std::count_if(s.requests.begin(), s.requests.end(), [&](const std::string& r) { return r.find(key) != std::string::npos; }); };
    CHECK_EQ(s.requests.size(), std::size_t(4));
    CHECK_EQ(count("KEY-SAME-111"), std::ptrdiff_t(2));
    CHECK_EQ(count("KEY-AWAY-222"), std::ptrdiff_t(1));
}

namespace {

class UiClient {
public:
    bool connect() {
        std::string err;
        conn_ = ipc::connectPipe(platform::pipeName(L"ui"), 10000, &err);
        if (!conn_) return false;
        auto secret = platform::loadSecret(L"ui");
        if (!secret) return false;
        reader_ = std::thread([this] {
            conn_->readLoop([this](std::string&& f) {
                auto e = ipc::parseEnvelope(f);
                if (!e) return;
                std::lock_guard lock(mu_);
                if (e->type == ipc::msg::RESPONSE) responses_[e->id] = e->payload;
                else if (e->type == ipc::msg::EVENT && e->payload.value("topic", "") == "snapshot") snapshot_ = e->payload["data"];
                else if (e->type == ipc::msg::CHALLENGE || e->type == ipc::msg::WELCOME) handshake_.push_back(*e);
                cv_.notify_all();
            });
        });
        const std::string nonceU = crypto::toHex(crypto::randomBytes(16));
        ipc::Envelope hello;
        hello.type = ipc::msg::HELLO;
        hello.payload = {{"nonce", nonceU}};
        conn_->send(hello.serialize());
        ipc::Envelope ch;
        if (!waitHandshake(ch)) return false;
        const std::string nonceE = ch.payload.value("nonce", "");
        if (crypto::toHex(crypto::hmacSha256(*secret, "engine|" + nonceU + "|" + nonceE)) != ch.payload.value("proof", "")) return false;  // authenticate the engine
        ipc::Envelope auth;
        auth.type = ipc::msg::AUTH;
        auth.payload = {{"proof", crypto::toHex(crypto::hmacSha256(*secret, "ui|" + nonceE + "|" + nonceU))}};
        conn_->send(auth.serialize());
        ipc::Envelope w;
        return waitHandshake(w) && w.type == ipc::msg::WELCOME;
    }

    json call(const std::string& method, const json& params = json::object(), unsigned timeoutMs = 20000) {
        ipc::Envelope r;
        r.type = ipc::msg::REQUEST;
        r.id = newUuid();
        r.payload = {{"method", method}, {"params", params}};
        conn_->send(r.serialize());
        std::unique_lock lock(mu_);
        if (!cv_.wait_for(lock, std::chrono::milliseconds(timeoutMs), [&] { return responses_.count(r.id) > 0; })) throw srtest::Failure{"timeout calling " + method};
        json resp = responses_[r.id];
        if (!resp.value("ok", false)) throw srtest::Failure{method + " failed: " + resp.value("error", "")};
        return resp["result"];
    }

    json snapshot() {
        std::lock_guard lock(mu_);
        return snapshot_;
    }

    template <typename Pred>
    bool waitFor(Pred p, unsigned ms) {
        const auto end = std::chrono::steady_clock::now() + std::chrono::milliseconds(ms);
        while (std::chrono::steady_clock::now() < end) {
            json s = call("getSnapshot");
            if (p(s)) return true;
            Sleep(150);
        }
        return false;
    }

    ~UiClient() {
        if (conn_) conn_->close();
        if (reader_.joinable()) reader_.join();
    }

private:
    bool waitHandshake(ipc::Envelope& out) {
        std::unique_lock lock(mu_);
        if (!cv_.wait_for(lock, std::chrono::seconds(10), [&] { return !handshake_.empty(); })) return false;
        out = handshake_.front();
        handshake_.erase(handshake_.begin());
        return true;
    }
    std::shared_ptr<ipc::PipeConnection> conn_;
    std::thread reader_;
    std::mutex mu_;
    std::condition_variable cv_;
    std::map<std::string, json> responses_;
    std::vector<ipc::Envelope> handshake_;
    json snapshot_;
};

std::string historyStateOf(UiClient& ui, const std::string& chatId, const std::string& messageId) {
    auto page = ui.call("history.page", {{"limit", 50}});
    for (auto& r : page)
        if (r.value("chatId", "") == chatId && r.value("messageId", "") == messageId) return r.value("state", "");
    return "";
}

}  // namespace

TEST(e2e_engine_bridge_fake_terminal_full_flow) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe") || !fs::exists(bin / L"Pipkite.FakeTerminal.exe") || !fs::exists(bin / L"trusted_keys")) {
        std::printf("        (skipped: engine/fake terminal/signed modules not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteE2E-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"e2e" + std::to_wstring(GetCurrentProcessId())).c_str());
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", L"1");  // lets the test feed messages without Telegram
    // a module downloaded before the rename to Pipkite: never loaded, and no error at every start
    fs::create_directories(data / L"plugins" / L"old_gold" / L"1.0.0");
    {
        std::ofstream(data / L"plugins" / L"old_gold" / L"1.0.0" / L"manifest.json")
            << R"({"format":"signalrelay-module-v1","id":"old_gold","version":"1.0.0","moduleType":"parser","entry":"module.dll"})";
    }

    Proc engine;
    CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
    Sleep(300);
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);

    // no preview mode anymore: always automatic, paused until a terminal is paired and reconciled
    json s0 = ui.call("getSnapshot");
    CHECK_EQ(s0.value("mode", ""), std::string("automatic"));
    CHECK(s0.value("paused", false));
    CHECK(s0["errors"].dump().find("old_gold") == std::string::npos);
    // the detailed log, on for the rest of the flow; what the user types for Telegram never reaches it
    ui.call("settings.save", {{"values", {{"diagnostics.verbose", "true"}}}});
    ui.call("telegram.password", {{"password", "e2e-secret-pass"}});

    // Configure one source and symbol limits.
    const std::string chat = "-1000000000001";
    ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Gold signals"}, {"chatType", "channel"}, {"template", "gold_parser_native"},
                                                        {"entryMode", "wait_for_range"}, {"aiMode", "off"}}})}});
    json policy = ui.call("policy.get");
    policy["symbolLimits"] = {{"XAUUSD", {{"maxSpreadPrice", 0.5}, {"maxEntryDeviationPrice", 0.5}, {"maxLots", 1.0}}}};
    policy["accountLimits"]["maxOpenPositions"] = 100;
    policy["accountLimits"]["maxTotalLots"] = 10.0;
    ui.call("policy.save", {{"policy", policy}});

    // Sandbox: parse only, nothing submitted.
    json sb = ui.call("parser.sandbox", {{"text", "#GOLD BUY 4300 4295\nTP1 4305\nTP2 4310\nSL 4287"}});
    CHECK_EQ(sb["signal"].value("status", ""), std::string("Valid"));

    // Start the test terminal and approve pairing.
    Proc term;
    CHECK(term.start(L"\"" + (bin / L"Pipkite.FakeTerminal.exe").wstring() + L"\" --login 90000001"));
    CHECK(ui.waitFor([](const json& s) { return !s["bridge"]["pairingPending"].is_null(); }, 15000));
    ui.call("mt5.approvePairing", {{"confirmLogin", "90000001"}});
    CHECK(ui.waitFor([](const json& s) { return s.value("reconciled", false) && s["bridge"].value("paired", false) && !s.value("paused", true); }, 15000));
    json snap = ui.call("getSnapshot");
    CHECK_EQ(snap["account"]["account"].value("server", ""), std::string("Demo-Server"));

    // Automatic requires typing the destination account number.
    bool refused = false;
    try {
        ui.call("engine.setMode", {{"mode", "automatic"}, {"confirmLogin", "123"}});
    } catch (const srtest::Failure&) {
        refused = true;
    }
    CHECK(refused);
    ui.call("engine.setMode", {{"mode", "automatic"}, {"confirmLogin", "90000001"}});

    // Build a signal around the live test-terminal ask so the range is executable now.
    json st = ui.call("mt5.status");
    double ask = 0;
    for (auto& sym : st["symbols"])
        if (sym.value("name", "") == "XAUUSD") ask = sym["quote"].value("ask", 0.0);
    CHECK(ask > 0);
    char text[512];
    std::snprintf(text, sizeof text, "GOLD BUY %.2f %.2f\nTP1 %.2f\nTP2 %.2f\nSL %.2f", ask + 2.0, ask - 2.0, ask + 25, ask + 40, ask - 20);
    // A new channel's format waits for the user's OK: the first signal is shown with its plan, never sent.
    json held = ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(text)}});
    Sleep(500);
    json heldDetail = ui.call("history.detail", {{"chatId", chat}, {"messageId", held.value("messageId", "")}, {"revision", 0}});
    CHECK_EQ(heldDetail.value("state", ""), std::string("Review"));
    CHECK(heldDetail["commands"].empty());
    CHECK(heldDetail["decision"].value("reason", "").find("New format") != std::string::npos);
    json src = ui.call("sources.list")[0];
    CHECK(src.value("formatPending", false));
    bool stale = false;  // an OK for another version than the one in use is refused
    try {
        ui.call("source.confirmFormat", {{"chatId", chat}, {"format", "gold_parser_native@0.0.1"}});
    } catch (const srtest::Failure&) {
        stale = true;
    }
    CHECK(stale);
    ui.call("source.confirmFormat", {{"chatId", chat}, {"format", src.value("activeFormat", "")}});
    CHECK(!ui.call("sources.list")[0].value("formatPending", true));
    // editing the channel keeps the OK; only a parser change asks for it again
    json edited = ui.call("sources.list");
    edited[0]["aiMode"] = "off";
    edited[0]["confirmedFormat"] = "";  // the UI can't clear or set the OK itself
    ui.call("sources.save", {{"sources", edited}});
    CHECK(!ui.call("sources.list")[0].value("formatPending", true));

    // a different signal, so the duplicate check doesn't hold it back
    std::snprintf(text, sizeof text, "GOLD BUY %.2f %.2f\nTP1 %.2f\nTP2 %.2f\nSL %.2f", ask + 2.0, ask - 2.0, ask + 26, ask + 41, ask - 21);
    json inj = ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(text)}});
    const std::string msgId = inj.value("messageId", "");

    // Command must reach Filled through the durable journal; exactly one command for one plan.
    bool filled = false;
    json detail;
    for (int i = 0; i < 80 && !filled; ++i) {
        Sleep(150);
        detail = ui.call("history.detail", {{"chatId", chat}, {"messageId", msgId}, {"revision", 0}});
        if (detail.contains("commands") && !detail["commands"].empty()) filled = detail["commands"][0].value("state", "") == "Filled";
    }
    if (!filled) std::printf("        detail: %s\n", detail.dump().substr(0, 800).c_str());
    CHECK(filled);
    CHECK_EQ(detail["commands"].size(), std::size_t(1));
    CHECK(detail["commands"][0]["events"].size() >= 4);  // Prepared, Dispatching, ReceivedByEA, Submitted, Filled
    CHECK_EQ(detail.value("state", ""), std::string("Dispatched"));

    // the detailed log has the whole story of that signal: the message, what was read, the decision, the order sent
    // and MetaTrader's answer, plus the user's actions with what they typed hidden
    Sleep(300);
    std::string logText;
    for (auto& e : fs::directory_iterator(data / L"logs")) {
        std::ifstream in(e.path(), std::ios::binary);
        logText.append(std::istreambuf_iterator<char>(in), std::istreambuf_iterator<char>());
    }
    const std::string commandId = detail["commands"][0].value("commandId", "").substr(0, 8);
    for (const std::string& part : {json(std::string(text)).dump(), std::string("parse    "), std::string("decision ") + chat + ":" + msgId + " Planned",
                                    "-> EXECUTE " + commandId, "<- COMMAND_STATUS {\"commandId\":\"" + commandId, std::string("telegram.password {\"password\":\"<hidden>\"}"),
                                    std::string("rules saved")}) {
        if (logText.find(part) == std::string::npos) std::printf("        log is missing: %s\n", part.c_str());
        CHECK(logText.find(part) != std::string::npos);
    }
    bool filledLine = false;  // the order's journal steps, ending in Filled
    for (std::size_t at = logText.find(commandId + " "); at != std::string::npos && !filledLine; at = logText.find(commandId + " ", at + 1))
        filledLine = logText.substr(at, logText.find('\n', at) - at).find("-> Filled") != std::string::npos;
    CHECK(filledLine);
    CHECK(logText.find("e2e-secret-pass") == std::string::npos);

    // Latency sample: 20 more executable signals, then report the engine's own measured percentiles.
    for (int i = 0; i < 20; ++i) {
        json st2 = ui.call("mt5.status");
        double a2 = 0;
        for (auto& sym : st2["symbols"])
            if (sym.value("name", "") == "XAUUSD") a2 = sym["quote"].value("ask", 0.0);
        char t2[256];
        std::snprintf(t2, sizeof t2, "GOLD BUY %.2f %.2f\nTP1 %.2f\nSL %.2f", a2 + 2.0, a2 - 2.0, a2 + 25, a2 - 20);
        ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(t2)}});
        Sleep(250);
    }
    Sleep(1500);
    json m = ui.call("getSnapshot")["metrics"];
    for (const char* k : {"parseUs", "decisionMs", "journalMs", "journalWaitMs", "journalExecMs", "journalBodyMs", "journalFlushMs", "e2eMs", "brokerMs"})
        std::printf("        latency %-11s p50 %8.3f  p95 %8.3f  max %8.3f  n=%d\n", k, m[k].value("p50", 0.0), m[k].value("p95", 0.0), m[k].value("max", 0.0), m[k].value("n", 0));

    // Commentary never becomes an order.
    json c = ui.call("test.injectMessage", {{"chatId", chat}, {"text", "TP1 HIT"}});
    Sleep(400);
    CHECK_EQ(historyStateOf(ui, chat, c.value("messageId", "")), std::string("Rejected"));

    // Pause rejects new entries; positions untouched.
    ui.call("engine.pause");
    json p = ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(text)}});
    Sleep(400);
    CHECK_EQ(historyStateOf(ui, chat, p.value("messageId", "")), std::string("Rejected"));
    ui.call("engine.resume");

    // Profit accounting sees the opening commission deal (copier-owned).
    json prof = ui.call("profit.summary");
    CHECK(prof["copier"].value("deals", 0) >= 1);

    // Missing heartbeat inhibits dispatch: kill the terminal and confirm the blocked reason.
    term.kill();
    CHECK(ui.waitFor([](const json& s) { return !s.value("dispatchBlockedReason", "").empty(); }, 8000));

    // Settings round-trip (regression: the handler once iterated a destroyed temporary and saw garbage keys).
    json values = json::object();
    values["ui.theme"] = "light";
    values["ui.notifications"] = "false";
    json saveParams = json::object();
    saveParams["values"] = values;
    ui.call("settings.save", saveParams);
    json got = ui.call("settings.get");
    CHECK(got.value("ui.theme", "") == "light");
    CHECK(got.value("ui.notifications", "") == "false");

    // Backup while running, then orderly shutdown.
    json bk = ui.call("data.backup", {{"path", platform::narrow((data / L"e2e.srbackup").wstring())}, {"password", ""}, {"scope", "full"}});
    CHECK(bk.value("bytes", 0) > 0);
    ui.call("engine.shutdown");
    CHECK(engine.waitExit(10000));
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", nullptr);
    std::error_code ec;
    fs::remove_all(data, ec);
}

// Live check against a REAL MetaTrader 5 (demo account): connects to an already running isolated instance,
// starts the terminal with the EA, keeps copying paused (no trade), injects one gold signal and prints the
// AI review, which must show the market (candles from the EA, read by the backend's multi-timeframe review).
// Runs only when PIPKITE_LIVE_MT5=1, with PIPKITE_LIVE_MT5_DATA / _EXE (terminal) and _AI (review URL) set.
TEST(live_mt5_ai_review_reads_candles) {
    wchar_t flag[8];
    if (GetEnvironmentVariableW(L"PIPKITE_LIVE_MT5", flag, 8) == 0) return;
    auto env = [](const wchar_t* name) {
        wchar_t buf[1024];
        DWORD n = GetEnvironmentVariableW(name, buf, 1024);
        return n ? platform::narrow(std::wstring(buf, n)) : std::string();
    };
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);
    ui.call("settings.save", {{"values", {{"license.key", env(L"PIPKITE_LIVE_LICENSE")}, {"ui.firstRunComplete", "true"}}}});
    json policy = ui.call("policy.get");
    policy["ai"]["endpoint"] = env(L"PIPKITE_LIVE_MT5_AI");
    policy["ai"]["alwaysAssess"] = true;
    ui.call("policy.save", {{"policy", policy}});
    const std::string chat = "-1000000000001";
    ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Live check"}, {"chatType", "channel"}, {"template", "gold_parser_native"},
                                                        {"entryMode", "wait_for_range"}, {"aiMode", "advisory"}}})}});
    ui.call("engine.pause");  // never trade: the review is asked for even while copying is paused

    json launched = ui.call("mt5.launch", {{"dataPath", env(L"PIPKITE_LIVE_MT5_DATA")}, {"exePath", env(L"PIPKITE_LIVE_MT5_EXE")}, {"chartSymbol", "EURUSD"}}, 60000);
    std::printf("        launch: %s\n", launched.value("message", "").c_str());
    CHECK(ui.waitFor([](const json& s) { return !s["bridge"]["pairingPending"].is_null() || s["bridge"].value("paired", false); }, 120000));
    json s0 = ui.call("getSnapshot");
    if (!s0["bridge"].value("paired", false)) {
        const std::string login = s0["bridge"]["pairingPending"].value("login", "");
        CHECK(!login.empty());
        ui.call("mt5.approvePairing", {{"confirmLogin", login}});
    }
    CHECK(ui.waitFor([](const json& s) { return s["bridge"].value("paired", false) && s["bridge"].value("connected", false); }, 30000));
    ui.call("engine.pause");

    json catalog = ui.call("mt5.status")["catalog"];
    bool hasGold = false;
    for (auto& n : catalog) hasGold = hasGold || n.get<std::string>() == "XAUUSD";
    std::printf("        broker symbols: %zu, XAUUSD listed: %s\n", catalog.size(), hasGold ? "yes" : "no");

    std::string text = env(L"PIPKITE_LIVE_SIGNAL");  // a signal near today's price; '|' separates lines
    if (text.empty()) text = "#GOLD BUY 4300 4295|TP1 4305|TP2 4310|SL 4287";
    for (auto& ch : text)
        if (ch == '|') ch = '\n';
    json inj = ui.call("test.injectMessage", {{"chatId", chat}, {"text", text}});
    const std::string msgId = inj.value("messageId", "");
    json ai;
    for (int i = 0; i < 60 && (ai.is_null() || ai.value("verdict", "") == ""); ++i) {
        Sleep(250);
        json d = ui.call("history.detail", {{"chatId", chat}, {"messageId", msgId}, {"revision", 0}});
        if (d.contains("ai") && d["ai"].is_object()) ai = d["ai"];
        else if (d.contains("signal") && d["signal"].contains("ai")) ai = d["signal"]["ai"];
    }
    std::printf("        AI review: %s\n", ai.dump(2).c_str());
    CHECK(ai.value("modelVersion", "") == "pk-mtf-1.1");  // the backend got candles: only then this model answers
}

// Demo seeding for manual UI walkthroughs: connects to an ALREADY RUNNING isolated instance (same
// PIPKITE_DATA_DIR / PIPKITE_INSTANCE), configures demo sources, approves the test
// terminal, enables Automatic and injects sample signals. Runs only when PIPKITE_DEMO_SEED=1.
TEST(demo_seed_running_instance) {
    wchar_t flag[8];
    if (GetEnvironmentVariableW(L"PIPKITE_DEMO_SEED", flag, 8) == 0) return;
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {  // the engine may still be warming up when we attach
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);
    wchar_t theme[16];
    if (GetEnvironmentVariableW(L"PIPKITE_DEMO_THEME", theme, 16) > 0) {  // only switch the UI theme, then stop
        json values = json::object();
        values["ui.theme"] = platform::narrow(theme);
        json params = json::object();
        params["values"] = values;
        ui.call("settings.save", params);
        return;
    }
    // screenshots: the Get started list would cover the dashboard (the test terminal can't sign in to Telegram)
    ui.call("settings.save", {{"values", {{"ui.setupHidden", "true"}}}});
    const std::string chat = "-1000000000001";
    // the first channel has no OK yet, so Signal rules opens on what Pipkite reads in it, with Start copying
    ui.call("sources.save", {{"sources", json::array({{{"chatId", "-1000000000003"}, {"title", "XAU Scalpers"}, {"chatType", "channel"}, {"template", ""}, {"aiMode", "off"}},
                                                       {{"chatId", chat}, {"title", "Gold Signals VIP"}, {"chatType", "channel"}, {"template", "gold_parser_native"},
                                                        {"entryMode", "wait_for_range"}, {"aiMode", "advisory"}},
                                                       {{"chatId", "-1000000000002"}, {"title", "Forex Daily"}, {"chatType", "supergroup"}, {"template", "gold_parser_native"},
                                                        {"entryMode", "immediate_within_tolerance"}, {"aiMode", "off"}}})}});
    for (auto& s : ui.call("sources.list"))  // demo: the other two copy at once
        if (s.value("chatId", "") != "-1000000000003") ui.call("source.confirmFormat", {{"chatId", s.value("chatId", "")}});
    json policy = ui.call("policy.get");
    policy["symbolLimits"] = {{"XAUUSD", {{"maxSpreadPrice", 0.5}, {"maxEntryDeviationPrice", 0.5}, {"maxLots", 1.0}}},
                              {"EURUSD", {{"maxSpreadPrice", 0.0002}, {"maxEntryDeviationPrice", 0.0005}, {"maxLots", 1.0}}}};
    ui.call("policy.save", {{"policy", policy}});
    CHECK(ui.waitFor([](const json& s) { return !s["bridge"]["pairingPending"].is_null() || s["bridge"].value("paired", false); }, 20000));
    json s0 = ui.call("getSnapshot");
    if (!s0["bridge"].value("paired", false)) ui.call("mt5.approvePairing", {{"confirmLogin", "90000001"}});
    CHECK(ui.waitFor([](const json& s) { return s.value("reconciled", false) && !s.value("paused", true); }, 20000));
    ui.call("engine.setMode", {{"mode", "automatic"}, {"confirmLogin", "90000001"}});
    json st = ui.call("mt5.status");
    double ask = 0;
    for (auto& sym : st["symbols"])
        if (sym.value("name", "") == "XAUUSD") ask = sym["quote"].value("ask", 0.0);
    char a[256], b[256], c[256];
    std::snprintf(a, sizeof a, "#GOLD BUY %.2f %.2f\nTP1 %.2f\nTP2 %.2f\nTP3 %.2f\nSL %.2f", ask + 2, ask - 2, ask + 10, ask + 20, ask + 30, ask - 15);
    std::snprintf(b, sizeof b, "GOLD (XAUUSD) Sell NOW\nEntry %.2f-%.2f\nTP1 %.2f\nTP2 %.2f\nSL %.2f", ask + 30, ask + 34, ask + 20, ask + 10, ask + 45);
    std::snprintf(c, sizeof c, "GOLD BUY %.2f\nSL %.2f", ask, ask - 10);
    const char* samples[] = {a, "TP1 HIT \xE2\x9C\x85 +100 pips", b, c, "buy or sell?", "Move SL to BE"};
    for (const char* text : samples) {
        ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(text)}});
        Sleep(700);
    }
    ui.call("test.injectMessage", {{"chatId", "-1000000000002"}, {"text", "EURUSD SELL NOW 1.0850\nSL 1.0880\nTP 1.0800"}});
}

TEST(e2e_detect_teach_and_adopt_a_channel_format) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe")) {
        std::printf("        (skipped: engine not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteFmt-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"fmt" + std::to_wstring(GetCurrentProcessId())).c_str());
    Proc engine;
    CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);
    const std::string chat = "-1000000000077";
    ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Kanal"}, {"chatType", "channel"}, {"template", ""}, {"aiMode", "off"}}})}});

    // detection: the built-in universal format reads the common layout, not the Dutch one
    const std::string dutch = "GOLD KOPEN 2350\nVERLIES 2340\nDOEL 2360";  // not a built-in language
    json det = ui.call("source.detectFormat", {{"chatId", chat}, {"limit", 8}, {"samples", json::array({"\xF0\x9F\x9F\xA2 BUY XAUUSD @ 2350\nSL 2340\nTP 2360", dutch})}});
    json uni;
    for (auto& c : det["candidates"])
        if (c.value("id", "") == "universal") uni = c;
    CHECK(uni.is_object());
    CHECK(det["candidates"].size() >= builtinTemplates().size());  // every shipped format is installed and tried
    // ties: the channel's current parser first (the sample module, when installed), else universal over the narrower formats
    const std::string current = det.value("current", "");
    CHECK_EQ(det["candidates"][0].value("id", ""), current.empty() ? std::string("universal") : current);
    if (!current.empty()) CHECK_EQ(det["candidates"][1].value("id", ""), std::string("universal"));
    CHECK_EQ(uni.value("signals", 0), 1);
    CHECK(uni["samples"][1].value("outcome", "") != "signal");
    // Start copying from the channel check: the format shown is applied, then the OK is given for the exact version shown
    ui.call("sources.bulkApply", {{"chatIds", json::array({chat})}, {"template", "universal"}});
    ui.call("source.confirmFormat", {{"chatId", chat}, {"format", "universal@" + uni.value("version", "")}});
    CHECK(!ui.call("sources.list")[0].value("formatPending", true));
    CHECK_EQ(ui.call("sources.list")[0].value("activeFormat", ""), "universal@" + uni.value("version", ""));

    // teach: mark the Dutch words, test, adopt
    auto mark = [&](const char* field, const std::string& word) {
        const auto at = dutch.find(word);
        return json{{"field", field}, {"begin", at}, {"end", at + word.size()}};
    };
    json labels = json::array({mark("buy", "KOPEN"), mark("sl", "2340"), mark("tp", "2360")});
    json learned = ui.call("parser.learn", {{"chatId", chat}, {"sample", dutch}, {"labels", labels}});
    CHECK(learned["template"].is_object());
    json taught = ui.call("source.detectFormat", {{"chatId", chat}, {"template", learned["template"]}, {"samples", json::array({dutch})}});
    CHECK_EQ(taught["candidates"][0].value("signals", 0), 1);
    json adopted = ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", dutch}});
    CHECK_EQ(adopted.value("id", ""), "channel_" + chat);
    CHECK_EQ(adopted.value("version", ""), std::string("1.0.0"));
    json tp = ui.call("source.testParse", {{"chatId", chat}, {"text", "GOLD KOPEN 2400\nVERLIES 2390\nDOEL 2410"}});
    CHECK_EQ(tp["signal"].value("status", ""), std::string("Valid"));
    CHECK_EQ(tp.value("parser", ""), "channel_" + chat + "@1.0.0");
    // teaching again makes a new version, the old one stays for rollback
    CHECK_EQ(ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", dutch}}).value("version", ""), std::string("1.0.1"));
    // the channel's own format is always in the reply, also when another one reads more (here the Indonesian format)
    json own = ui.call("source.detectFormat", {{"chatId", chat}, {"limit", 1}, {"samples", json::array({"XAUUSD JUAL SEKARANG 2350\nSL 2360\nTP 2340"})}});
    CHECK_EQ(own.value("current", ""), "channel_" + chat);
    CHECK_EQ(own["candidates"][0].value("signals", 0), 1);
    CHECK_EQ(own["candidates"].size(), static_cast<std::size_t>(2));
    CHECK_EQ(own["candidates"][1].value("id", ""), "channel_" + chat);
    // an example that still doesn't read as a signal is refused
    bool refused = false;
    try {
        ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", "GOLD KOPEN 2350"}});
    } catch (const srtest::Failure&) {
        refused = true;
    }
    CHECK(refused);
    // with the marks: saved only when it reads what the user marked (here the SL is marked on the TP's price)
    bool wrongMarks = false;
    try {
        ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", dutch}, {"labels", json::array({mark("buy", "KOPEN"), mark("sl", "2360")})}});
    } catch (const srtest::Failure&) {
        wrongMarks = true;
    }
    CHECK(wrongMarks);
    CHECK_EQ(ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", dutch}, {"labels", labels}}).value("version", ""), std::string("1.0.2"));
    // a taught format waits for the user's OK before it trades
    json src = ui.call("sources.list")[0];
    CHECK(src.value("formatPending", false));
    CHECK_EQ(src.value("activeFormat", ""), "channel_" + chat + "@1.0.2");
    ui.call("source.confirmFormat", {{"chatId", chat}, {"format", src.value("activeFormat", "")}});
    CHECK(!ui.call("sources.list")[0].value("formatPending", true));
    // a new version (taught again, or delivered) asks again
    ui.call("parser.adopt", {{"chatId", chat}, {"template", learned["template"]}, {"sample", dutch}});
    CHECK(ui.call("sources.list")[0].value("formatPending", false));
}

// "Ask AI for a format" with the user's own key, against a stand-in AI provider on this PC: the key stays in the
// protected store, the provider gets redacted messages, and the answer becomes a format the user can test and use.
TEST(e2e_ai_format_help_with_the_users_own_key) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe")) {
        std::printf("        (skipped: engine not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteAi-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"ai" + std::to_wstring(GetCurrentProcessId())).c_str());
    FakeAiProvider ai;
    ai.chatAnswer = R"J({"name": "Dutch gold", "explanation": "The channel writes in Dutch.",
        "add": {"buyWords": ["KOPEN"], "slLabels": ["VERLIES"], "tpLabels": ["DOEL"], "symbolAliases": {"GOUD": "XAUUSD"}},
        "requireStopLoss": false})J";
    CHECK(ai.start());
    {
        Proc engine;
        CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
        UiClient ui;
        bool connected = false;
        for (int i = 0; i < 40 && !connected; ++i) {
            connected = ui.connect();
            if (!connected) Sleep(250);
        }
        CHECK(connected);
        const std::string base = "http://127.0.0.1:" + std::to_string(ai.port) + "/v1";
        ui.call("settings.save", {{"values", {{"ai.formatProvider", "own"}, {"ai.ownBaseUrl", base}, {"ai.ownModel", "test-model"}}}});
        json saved = ui.call("ai.setOwnKey", {{"key", "sk-test-123456789"}});
        CHECK(saved.value("checked", false));  // the provider's /models accepted it
        json settings = ui.call("settings.get");
        CHECK(settings.value("ai.ownKeySet", false));
        CHECK(settings.dump().find("sk-test") == std::string::npos);  // the key is never a plain setting

        const std::string chat = "-1000000000088";
        ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Goud"}, {"chatType", "channel"}, {"template", ""}, {"aiMode", "off"}}})}});
        const std::string dutch = "GOUD KOPEN 2350\nVERLIES 2340\nDOEL 2360\nJoin @vipgoldnl";
        json s = ui.call("ai.suggestFormat", {{"chatId", chat}, {"example", dutch}}, 30000);
        CHECK(s["template"].is_object());
        CHECK(s.value("via", "").find("test-model") != std::string::npos);
        CHECK(s["template"].value("requireStopLoss", false));  // the AI asked to drop it: ignored
        std::string chatRequest;
        {
            std::lock_guard lock(ai.mu);
            for (auto& r : ai.requests)
                if (r.rfind("POST /v1/chat/completions", 0) == 0) chatRequest = r;
        }
        CHECK(chatRequest.find("Bearer sk-test-123456789") != std::string::npos);
        CHECK(chatRequest.find("\"test-model\"") != std::string::npos);
        CHECK(chatRequest.find("GOUD KOPEN 2350") != std::string::npos);
        CHECK(chatRequest.find("@vipgoldnl") == std::string::npos);  // redacted before it leaves the PC
        CHECK(chatRequest.find("@<handle>") != std::string::npos);

        json det = ui.call("source.detectFormat", {{"chatId", chat}, {"template", s["template"]}, {"templateName", "AI suggestion"}, {"samples", json::array({dutch})}});
        CHECK_EQ(det["candidates"][0].value("name", ""), std::string("AI suggestion"));
        CHECK_EQ(det["candidates"][0].value("signals", 0), 1);
        json adopted = ui.call("parser.adopt", {{"chatId", chat}, {"template", s["template"]}, {"sample", dutch}});
        CHECK_EQ(adopted.value("id", ""), "channel_" + chat);
        CHECK(ui.call("sources.list")[0].value("formatPending", false));  // and it waits for the user's OK

        // https only, except a model server on this PC
        ui.call("settings.save", {{"values", {{"ai.ownBaseUrl", "http://example.com/v1"}}}});
        bool refused = false;
        try {
            ui.call("ai.suggestFormat", {{"chatId", chat}, {"example", dutch}}, 30000);
        } catch (const srtest::Failure&) {
            refused = true;
        }
        CHECK(refused);
        ui.call("ai.clearOwnKey");
        CHECK(!ui.call("settings.get").value("ai.ownKeySet", true));
        ui.call("engine.shutdown");
        CHECK(engine.waitExit(10000));
    }
    ai.stop();
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", nullptr);
    std::error_code ec;
    fs::remove_all(data, ec);
}

// The backend stores each AI review it is asked for, so the same trade from the same channel is reviewed once:
// an edit or a repost that changes nothing gets the first verdict; a changed trade is reviewed again.
TEST(e2e_same_signal_is_sent_for_ai_review_once) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe") || !fs::exists(bin / L"trusted_keys")) {
        std::printf("        (skipped: engine/signed modules not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteRev-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"rev" + std::to_wstring(GetCurrentProcessId())).c_str());
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", L"1");
    FakeAiProvider backend;
    CHECK(backend.start());
    {
        Proc engine;
        CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
        UiClient ui;
        bool connected = false;
        for (int i = 0; i < 40 && !connected; ++i) {
            connected = ui.connect();
            if (!connected) Sleep(250);
        }
        CHECK(connected);
        const std::string chat = "-1000000000099";
        ui.call("settings.save", {{"values", {{"license.key", "PK-TEST"}}}});
        ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Gold"}, {"chatType", "channel"}, {"template", "gold_parser_native"}, {"aiMode", "advisory"}}})}});
        json policy = ui.call("policy.get");
        policy["ai"]["endpoint"] = "http://127.0.0.1:" + std::to_string(backend.port) + "/api/v1/ai/suggest";
        ui.call("policy.save", {{"policy", policy}});
        auto reviews = [&] {
            Sleep(1500);  // reviews are sent in the background
            std::lock_guard lock(backend.mu);
            return std::count_if(backend.requests.begin(), backend.requests.end(), [](const std::string& r) { return r.rfind("POST /api/v1/ai/suggest", 0) == 0; });
        };
        auto ai = [&](const json& injected, int revision) {
            return ui.call("history.detail", {{"chatId", chat}, {"messageId", injected.value("messageId", "")}, {"revision", revision}}).dump();
        };
        const std::string text = "GOLD BUY 4300 4295\nTP1 4305\nSL 4287";
        json first = ui.call("test.injectMessage", {{"chatId", chat}, {"text", text}});
        CHECK_EQ(reviews(), 1);
        // the channel edits the message without changing the trade, then posts it again
        ui.call("test.injectMessage", {{"chatId", chat}, {"text", text + "\nGood luck"}, {"messageId", first.value("messageId", "")}, {"editVersion", 1}});
        Sleep(20);
        json repost = ui.call("test.injectMessage", {{"chatId", chat}, {"text", text}});
        CHECK_EQ(reviews(), 1);
        CHECK(ai(repost, 0).find("\"Good\"") != std::string::npos);  // the repost shows the first verdict
        // a different trade is reviewed
        Sleep(20);
        ui.call("test.injectMessage", {{"chatId", chat}, {"text", "GOLD BUY 4300 4295\nTP1 4310\nSL 4287"}});
        CHECK_EQ(reviews(), 2);
        ui.call("engine.shutdown");
        CHECK(engine.waitExit(10000));
    }
    backend.stop();
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", nullptr);
    std::error_code ec;
    fs::remove_all(data, ec);
}

// The "update available" bar: a newer release on (a fake) GitHub is offered, and only an installer signed like
// this copy of Pipkite is accepted. Set PIPKITE_TEST_SETUP to a signed installer to check the accepted case.
TEST(e2e_app_update_is_offered_and_an_unsigned_installer_is_refused) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe")) {
        std::printf("        (skipped: engine not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteUpd-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"upd" + std::to_wstring(GetCurrentProcessId())).c_str());
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", L"1");
    wchar_t signedSetup[MAX_PATH] = {};
    const bool expectAccepted = GetEnvironmentVariableW(L"PIPKITE_TEST_SETUP", signedSetup, MAX_PATH) > 0;
    FakeAiProvider github;
    CHECK(github.start());
    const std::string base = "http://127.0.0.1:" + std::to_string(github.port);
    github.files["/latest"] = json{{"tag_name", "v99.0.0"},
                                   {"html_url", "https://github.com/ImMrHak/Pipkite/releases/tag/v99.0.0"},
                                   {"assets", json::array({{{"name", "Pipkite-99.0.0-setup.exe"}, {"browser_download_url", base + "/setup"}}})}}
                                  .dump();
    github.files["/setup"] = expectAccepted ? platform::readFileUtf8(signedSetup, 256 * 1024 * 1024).value_or("") : std::string("MZ not a real installer");
    SetEnvironmentVariableW(L"PIPKITE_RELEASES_URL", platform::widen(base + "/latest").c_str());
    // The engine only offers to install into a copy made by the setup program (it has an uninstaller).
    const fs::path uninstaller = bin / L"unins000.exe";
    const bool madeUninstaller = !fs::exists(uninstaller);
    if (madeUninstaller) platform::writeFileAtomic(uninstaller.wstring(), "test");
    struct RemoveAtEnd {
        fs::path p;
        ~RemoveAtEnd() {
            std::error_code ec;
            if (!p.empty()) fs::remove(p, ec);  // also when a check fails: never leave it next to the build
        }
    } removeUninstaller{madeUninstaller ? uninstaller : fs::path{}};
    {
        Proc engine;
        CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
        UiClient ui;
        bool connected = false;
        for (int i = 0; i < 40 && !connected; ++i) {
            connected = ui.connect();
            if (!connected) Sleep(250);
        }
        CHECK(connected);
        ui.call("updates.check");
        json offer;
        for (int i = 0; i < 40 && offer.is_null(); ++i) {
            json st = ui.call("updates.status");
            if (st.contains("appUpdate")) offer = st["appUpdate"];
            else Sleep(250);
        }
        CHECK(!offer.is_null());
        CHECK_EQ(offer.value("version", ""), std::string("99.0.0"));
        CHECK(offer.value("installable", false));
        const fs::path saved = data / L"updates" / L"Pipkite-99.0.0-setup.exe";
        if (expectAccepted) {
            json r = ui.call("app.downloadUpdate", json::object(), 120000);
            CHECK(fs::exists(platform::widen(r.value("path", ""))));
        } else {
            std::string error;
            try {
                ui.call("app.downloadUpdate", json::object(), 60000);
            } catch (const srtest::Failure& f) {
                error = f.message;
            }
            CHECK(error.find("signed") != std::string::npos);  // unsigned dev build, or an installer not signed by Pipkite
            CHECK(!fs::exists(saved));
        }
        ui.call("engine.shutdown");
    }
    SetEnvironmentVariableW(L"PIPKITE_RELEASES_URL", nullptr);
    github.stop();
    std::error_code ec;
    fs::remove_all(data, ec);
}

TEST(e2e_channel_settings_are_kept_and_new_symbols_get_prices) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe") || !fs::exists(bin / L"Pipkite.FakeTerminal.exe")) {
        std::printf("        (skipped: engine or fake terminal not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteChan-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"chan" + std::to_wstring(GetCurrentProcessId())).c_str());
    Proc engine;
    CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);
    auto source = [&](const std::string& chat) {
        for (auto& s : ui.call("sources.list"))
            if (s.value("chatId", "") == chat) return s;
        return json();
    };

    // ticking a chat adds it without a format; settings change one field at a time
    const std::string chat = "-1000000000088";
    ui.call("sources.add", {{"chatId", chat}, {"title", "Gold room"}, {"chatType", "channel"}});
    CHECK_EQ(source(chat).value("template", "?"), std::string(""));
    ui.call("source.update", {{"chatId", chat}, {"entryMode", "explicit_pending_only"}});
    ui.call("source.update", {{"chatId", chat}, {"overrideSizing", true}, {"sizing", {{"mode", "risk_percent"}, {"riskPercent", 1.5}}}});
    json s = source(chat);
    CHECK_EQ(s.value("entryMode", ""), std::string("explicit_pending_only"));  // the second change kept the first
    CHECK(s.value("overrideSizing", false));
    // unticking only pauses the channel; ticking it again brings everything back
    ui.call("source.update", {{"chatId", chat}, {"enabled", false}});
    CHECK(!source(chat).value("enabled", true));
    CHECK_EQ(ui.call("getSnapshot")["telegram"].value("sources", -1), 0);  // a paused channel isn't counted
    ui.call("sources.add", {{"chatId", chat}, {"title", "Gold room"}, {"chatType", "channel"}});
    s = source(chat);
    CHECK(s.value("enabled", false));
    CHECK_EQ(s.value("entryMode", ""), std::string("explicit_pending_only"));
    CHECK_EQ(s["sizing"].value("riskPercent", 0.0), 1.5);
    bool refused = false;
    try {
        ui.call("source.update", {{"chatId", chat}, {"entryMode", "sometimes"}});
    } catch (const srtest::Failure&) {
        refused = true;
    }
    CHECK(refused);

    // MetaTrader connects first; a symbol added to Symbol limits afterwards still gets its prices
    Proc term;
    CHECK(term.start(L"\"" + (bin / L"Pipkite.FakeTerminal.exe").wstring() + L"\" --login 90000001"));
    CHECK(ui.waitFor([](const json& snap) { return !snap["bridge"]["pairingPending"].is_null(); }, 15000));
    ui.call("mt5.approvePairing", {{"confirmLogin", "90000001"}});
    CHECK(ui.waitFor([](const json& snap) { return snap.value("reconciled", false) && snap["bridge"].value("paired", false); }, 15000));
    auto hasPrice = [&](const std::string& name) {
        const json status = ui.call("mt5.status");  // keep the reply alive while looping over a part of it
        for (auto& sym : status["symbols"])
            if (sym.value("name", "") == name && sym.contains("quote")) return true;
        return false;
    };
    json catalog = ui.call("mt5.status")["catalog"];
    CHECK(std::find(catalog.begin(), catalog.end(), json("GBPUSD")) != catalog.end());  // the whole broker list, for pickers
    CHECK(!hasPrice("GBPUSD"));
    json policy = ui.call("policy.get");
    policy["symbolLimits"]["GBPUSD"] = {{"maxSpreadPrice", 0.0003}, {"maxEntryDeviationPrice", 0.0005}, {"maxLots", 1.0}};
    ui.call("policy.save", {{"policy", policy}});
    bool priced = false;
    for (int i = 0; i < 40 && !priced; ++i) {
        priced = hasPrice("GBPUSD");
        if (!priced) Sleep(250);
    }
    CHECK(priced);

    // close / cancel copier trades: the count shown to the user arrives as text
    json sent = ui.call("mt5.manage", {{"action", "cancel_pending"}, {"confirmLogin", "90000001"}, {"expectedCount", "0"}});
    CHECK(sent.value("sent", false));
}

// MetaTrader connected while gold was closed (a weekend, the daily break, a holiday): the EA reported the market
// closed once, at connect, and every signal after the reopening was refused as "Market is closed" until the EA
// reconnected. A price with a newer tick time means the market trades again.
TEST(e2e_a_market_closed_at_connect_trades_again_once_prices_move) {
    const fs::path bin = platform::exeDir();
    if (!fs::exists(bin / L"Pipkite.Engine.exe") || !fs::exists(bin / L"Pipkite.FakeTerminal.exe")) {
        std::printf("        (skipped: engine or fake terminal not present in %s)\n", platform::narrow(bin.wstring()).c_str());
        return;
    }
    const fs::path data = fs::temp_directory_path() / (L"PipkiteOpen-" + std::to_wstring(GetCurrentProcessId()));
    fs::remove_all(data);
    fs::create_directories(data);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", data.c_str());
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", (L"open" + std::to_wstring(GetCurrentProcessId())).c_str());
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", L"1");
    Proc engine;
    CHECK(engine.start(L"\"" + (bin / L"Pipkite.Engine.exe").wstring() + L"\""));
    UiClient ui;
    bool connected = false;
    for (int i = 0; i < 40 && !connected; ++i) {
        connected = ui.connect();
        if (!connected) Sleep(250);
    }
    CHECK(connected);
    const std::string chat = "-1000000000099";
    ui.call("sources.save", {{"sources", json::array({{{"chatId", chat}, {"title", "Gold room"}, {"chatType", "channel"}, {"template", "universal"},
                                                        {"entryMode", "wait_for_range"}, {"aiMode", "off"}}})}});
    json policy = ui.call("policy.get");
    policy["symbolLimits"] = {{"XAUUSD", {{"maxSpreadPrice", 0.5}, {"maxEntryDeviationPrice", 1.0}, {"maxLots", 1.0}}}};
    ui.call("policy.save", {{"policy", policy}});

    Proc term;
    CHECK(term.start(L"\"" + (bin / L"Pipkite.FakeTerminal.exe").wstring() + L"\" --login 90000001 --closed-at-connect"));
    CHECK(ui.waitFor([](const json& s) { return !s["bridge"]["pairingPending"].is_null(); }, 15000));
    ui.call("mt5.approvePairing", {{"confirmLogin", "90000001"}});
    CHECK(ui.waitFor([](const json& s) { return s.value("reconciled", false) && s["bridge"].value("paired", false) && !s.value("paused", true); }, 15000));
    ui.call("source.confirmFormat", {{"chatId", chat}, {"format", ui.call("sources.list")[0].value("activeFormat", "")}});
    Sleep(500);  // a few more prices, with newer tick times

    double ask = 0;
    const json status = ui.call("mt5.status");  // keep the reply alive while looping over a part of it
    for (auto& sym : status["symbols"])
        if (sym.value("name", "") == "XAUUSD") ask = sym["quote"].value("ask", 0.0);
    CHECK(ask > 0);
    char text[256];
    std::snprintf(text, sizeof text, "GOLD BUY %.2f %.2f\nTP1 %.2f\nSL %.2f", ask + 0.5, ask - 0.5, ask + 10, ask - 10);
    const std::string msgId = ui.call("test.injectMessage", {{"chatId", chat}, {"text", std::string(text)}}).value("messageId", "");
    bool filled = false;
    json detail;
    for (int i = 0; i < 60 && !filled; ++i) {
        Sleep(150);
        detail = ui.call("history.detail", {{"chatId", chat}, {"messageId", msgId}, {"revision", 0}});
        filled = detail.contains("commands") && !detail["commands"].empty() && detail["commands"][0].value("state", "") == "Filled";
    }
    if (!filled) std::printf("        decision: %s\n", detail["decision"].dump().substr(0, 300).c_str());
    CHECK(filled);

    ui.call("engine.shutdown");
    CHECK(engine.waitExit(10000));
    SetEnvironmentVariableW(L"PIPKITE_TEST_HOOKS", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_DATA_DIR", nullptr);
    SetEnvironmentVariableW(L"PIPKITE_INSTANCE", nullptr);
    std::error_code ec;
    fs::remove_all(data, ec);
}
