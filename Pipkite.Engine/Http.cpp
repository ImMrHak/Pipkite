#include "Http.h"

#include <windows.h>
#include <winhttp.h>

#include <chrono>

#include "Pipkite.Protocol/Platform.h"

#pragma comment(lib, "winhttp.lib")

namespace sr::engine {

namespace {

struct Handle {
    HINTERNET h = nullptr;
    explicit Handle(HINTERNET x) : h(x) {}
    ~Handle() {
        if (h) WinHttpCloseHandle(h);
    }
};

bool thisPc(const wchar_t* host) { return _wcsicmp(host, L"localhost") == 0 || wcscmp(host, L"127.0.0.1") == 0; }

HttpResponse requestOnce(const std::string& method, const std::string& url, const std::string& body, const std::string& contentType, unsigned timeoutMs, std::size_t maxBytes,
                         const HttpHeaders& extraHeaders, int redirectsLeft) {
    HttpResponse r;
    const auto t0 = std::chrono::steady_clock::now();
    auto done = [&]() -> HttpResponse {
        r.elapsedMs = std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - t0).count();
        return r;
    };
    std::wstring wurl = platform::widen(url);
    URL_COMPONENTS uc{sizeof uc};
    wchar_t host[256] = {}, path[2048] = {};
    uc.lpszHostName = host;
    uc.dwHostNameLength = 256;
    uc.lpszUrlPath = path;
    uc.dwUrlPathLength = 2048;
    if (!WinHttpCrackUrl(wurl.c_str(), 0, 0, &uc)) {
        r.error = "invalid URL";
        return done();
    }
    // the license and AI keys travel in headers: https only, plain http only to a server on this PC
    if (uc.nScheme != INTERNET_SCHEME_HTTPS && !(uc.nScheme == INTERNET_SCHEME_HTTP && thisPc(host))) {
        r.error = "only https:// addresses are allowed";
        return done();
    }
    Handle session(WinHttpOpen(L"Pipkite/1.1.2", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0));
    if (!session.h) {
        r.error = "WinHttpOpen failed";
        return done();
    }
    const int t = static_cast<int>(timeoutMs);
    WinHttpSetTimeouts(session.h, t, t, t, t);
    Handle connect(WinHttpConnect(session.h, host, uc.nPort, 0));
    if (!connect.h) {
        r.error = "connect failed";
        return done();
    }
    const DWORD flags = uc.nScheme == INTERNET_SCHEME_HTTPS ? WINHTTP_FLAG_SECURE : 0;
    Handle req(WinHttpOpenRequest(connect.h, platform::widen(method).c_str(), path, nullptr, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, flags));
    if (!req.h) {
        r.error = "request failed";
        return done();
    }
    if (!extraHeaders.empty()) {  // WinHTTP would resend the headers to wherever a redirect points: followed below instead
        DWORD never = WINHTTP_OPTION_REDIRECT_POLICY_NEVER;
        WinHttpSetOption(req.h, WINHTTP_OPTION_REDIRECT_POLICY, &never, sizeof never);
    }
    std::wstring headers;
    if (!contentType.empty()) headers = L"Content-Type: " + platform::widen(contentType) + L"\r\n";
    for (auto& [name, value] : extraHeaders)
        if (!name.empty() && !value.empty()) headers += platform::widen(name) + L": " + platform::widen(value) + L"\r\n";
    BOOL ok = WinHttpSendRequest(req.h, headers.empty() ? WINHTTP_NO_ADDITIONAL_HEADERS : headers.c_str(), headers.empty() ? 0 : static_cast<DWORD>(-1L),
                                 body.empty() ? WINHTTP_NO_REQUEST_DATA : const_cast<char*>(body.data()), static_cast<DWORD>(body.size()), static_cast<DWORD>(body.size()), 0);
    if (!ok || !WinHttpReceiveResponse(req.h, nullptr)) {
        const DWORD e = GetLastError();
        r.error = e == ERROR_WINHTTP_TIMEOUT ? "timeout" : "network error " + std::to_string(e);
        return done();
    }
    DWORD status = 0, len = sizeof status;
    WinHttpQueryHeaders(req.h, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &status, &len, WINHTTP_NO_HEADER_INDEX);
    r.status = static_cast<int>(status);
    if (!extraHeaders.empty() && (status == 301 || status == 302 || status == 303 || status == 307 || status == 308)) {
        wchar_t loc[2048] = {};
        DWORD locLen = sizeof loc;
        if (redirectsLeft <= 0 || !WinHttpQueryHeaders(req.h, WINHTTP_QUERY_LOCATION, WINHTTP_HEADER_NAME_BY_INDEX, loc, &locLen, WINHTTP_NO_HEADER_INDEX)) {
            r.error = "too many redirects";
            return done();
        }
        std::string next = platform::narrow(loc);
        const std::string origin = std::string(uc.nScheme == INTERNET_SCHEME_HTTPS ? "https://" : "http://") + platform::narrow(host) + ":" + std::to_string(uc.nPort);
        if (next.rfind("/", 0) == 0) next = origin + next;
        URL_COMPONENTS nc{sizeof nc};
        wchar_t nextHost[256] = {};
        nc.lpszHostName = nextHost;
        nc.dwHostNameLength = 256;
        nc.dwUrlPathLength = static_cast<DWORD>(-1);
        const std::wstring wnext = platform::widen(next);
        const bool sameServer = WinHttpCrackUrl(wnext.c_str(), 0, 0, &nc) && nc.nScheme == uc.nScheme && nc.nPort == uc.nPort && _wcsicmp(nextHost, host) == 0;
        const bool keepMethod = status == 307 || status == 308;
        HttpResponse n = requestOnce(keepMethod ? method : "GET", next, keepMethod ? body : "", keepMethod ? contentType : "", timeoutMs, maxBytes,
                              sameServer ? extraHeaders : HttpHeaders{}, redirectsLeft - 1);
        n.elapsedMs += done().elapsedMs;
        return n;
    }
    for (;;) {
        DWORD avail = 0;
        if (!WinHttpQueryDataAvailable(req.h, &avail) || avail == 0) break;
        if (r.body.size() + avail > maxBytes) {
            r.error = "response too large";
            r.body.clear();
            return done();
        }
        std::string chunk(avail, '\0');
        DWORD read = 0;
        if (!WinHttpReadData(req.h, chunk.data(), avail, &read)) break;
        r.body.append(chunk.data(), read);
    }
    return done();
}

}  // namespace

HttpResponse httpRequest(const std::string& method, const std::string& url, const std::string& body, const std::string& contentType, unsigned timeoutMs, std::size_t maxBytes,
                         const HttpHeaders& extraHeaders) {
    return requestOnce(method, url, body, contentType, timeoutMs, maxBytes, extraHeaders, 5);
}

}  // namespace sr::engine
