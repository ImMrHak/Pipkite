#include <algorithm>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <fstream>

#include "Pipkite.Core/BoundedRegex.h"
#include "Pipkite.Core/ParserBuilder.h"
#include "Pipkite.Core/SignalParser.h"
#include "Pipkite.Core/Text.h"
#include "TestFramework.h"

using namespace sr;

namespace {

std::shared_ptr<const CompiledTemplate> gold_();
std::shared_ptr<const CompiledTemplate> gold() { return gold_(); }
std::shared_ptr<const CompiledTemplate> gold_() {
    static auto c = CompiledTemplate::compile(starterGoldTemplate()).value();
    return c;
}

Signal parseGold(const std::string& text) {
    ParseContext ctx;
    return parseWithTemplate(text, *gold(), ctx);
}

std::string evidenceText(const Signal& s, const std::string& field) {
    for (auto& e : s.evidence)
        if (e.field == field) return s.rawText.substr(e.span.begin, e.span.end - e.span.begin);
    return "<none>";
}

}  // namespace

TEST(parser_spec_fixture_gold_buy_range) {
    auto s = parseGold("#GOLD BUY 4300 4295\nTP1 4305\nTP2 4310\nTP3 4315\nTP4 4320\nTP5 4325\nTP6 4330\nSL 4287");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK(s.side && *s.side == Side::Buy);
    CHECK_EQ(s.symbol, std::string("XAUUSD"));
    CHECK_EQ(s.symbolAlias, std::string("GOLD"));
    CHECK(s.entry.has_value());
    CHECK_EQ(s.entry->low, 4295.0);
    CHECK_EQ(s.entry->high, 4300.0);
    CHECK_EQ(s.targets.size(), std::size_t(6));
    CHECK_EQ(s.targets[5].price, 4330.0);
    CHECK_EQ(*s.stopLoss, 4287.0);
    CHECK(!s.marketIntent);
    CHECK_EQ(evidenceText(s, "sl"), std::string("4287"));
    CHECK_EQ(evidenceText(s, "symbol"), std::string("GOLD"));
}

TEST(parser_spec_fixture_gold_sell_now_range) {
    auto s = parseGold("GOLD (XAUUSD) Sell NOW\nEntry 4302–4306\nTP1 4296\nTP2 4288\nTP3 4282\nTP4 4276\nSL 4316");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK(*s.side == Side::Sell);
    CHECK(s.marketIntent);
    CHECK_EQ(s.entry->low, 4302.0);
    CHECK_EQ(s.entry->high, 4306.0);
    CHECK_EQ(s.targets.size(), std::size_t(4));
    CHECK_EQ(*s.stopLoss, 4316.0);
    CHECK_EQ(evidenceText(s, "now"), std::string("NOW"));
}

TEST(parser_spec_fixture_glued_sell_accepted_only_by_tested_template) {
    auto s = parseGold("GOLD SELL4295\nTP1 4285\nTP2 4280\nSL 4305");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(s.entry->low, 4295.0);
    CHECK_EQ(s.entry->high, 4295.0);
    auto strict = CompiledTemplate::compile(starterStrictTemplate()).value();
    ParseContext ctx;
    auto s2 = parseWithTemplate("GOLD SELL4295\nTP1 4285\nTP2 4280\nSL 4305", *strict, ctx);
    CHECK(s2.status != ParseStatus::Valid);
}

TEST(parser_commentary_is_not_an_entry) {
    for (const char* text : {"TP1 HIT", "great profit", "buy or sell?", "\xE2\x9C\x85 TP2 HIT +80 pips"}) {
        auto s = parseGold(text);
        CHECK(s.status != ParseStatus::Valid);
        CHECK_EQ(outcomeOf(s), std::string("ignore"));
    }
}

TEST(parser_both_directions_ambiguous) {
    auto s = parseGold("GOLD BUY 4300 SELL 4310\nSL 4290\nTP 4320");
    CHECK_EQ(std::string(toString(s.status)), std::string("Ambiguous"));
}

TEST(parser_entry_only_then_reply_not_executable) {
    auto a = parseGold("GOLD BUY 4300");
    CHECK_EQ(std::string(toString(a.status)), std::string("Incomplete"));
    auto b = parseGold("SL 4290\nTP1 4310");
    CHECK_EQ(std::string(toString(b.status)), std::string("Incomplete"));
}

TEST(parser_unicode_variants) {
    // Superscript TP label, NBSP, CRLF, Markdown, emoji, Arabic-Indic digits, en dash.
    std::string text = "\xF0\x9F\x9F\xA1 *GOLD* BUY\xC2\xA0" "4300 - 4295\r\nTP\xC2\xB9 4305\r\nTP\xC2\xB2 \xD9\xA4\xD9\xA3\xD9\xA1\xD9\xA0\r\nSL: 4287";
    auto s = parseGold(text);
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(s.targets.size(), std::size_t(2));
    CHECK_EQ(s.targets[0].index, 1);
    CHECK_EQ(s.targets[1].price, 4310.0);
    CHECK_EQ(evidenceText(s, "tp2"), std::string("\xD9\xA4\xD9\xA3\xD9\xA1\xD9\xA0"));  // highlight maps to the original Arabic digits
    CHECK_EQ(evidenceText(s, "symbol"), std::string("GOLD"));
}

TEST(parser_tp_label_variants_normalize) {
    for (const char* tp : {"TP1 4305", "TP 1 4305", "TP\xC2\xB9 4305", "TP1: 4305", "Tp 1 - 4305", "TP1\xEF\xB8\x8F\xE2\x83\xA3 4305"}) {
        auto s = parseGold(std::string("XAUUSD BUY 4300\n") + tp + "\nSL 4290");
        CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
        CHECK_EQ(s.targets.size(), std::size_t(1));
        CHECK_EQ(s.targets[0].price, 4305.0);
    }
}

TEST(parser_conflicts_require_review) {
    CHECK_EQ(std::string(toString(parseGold("GOLD BUY 4300\nSL 4290\nSL 4280\nTP 4310").status)), std::string("Ambiguous"));
    CHECK_EQ(std::string(toString(parseGold("GOLD BUY 4300\nSL 4290\nTP1 4310\nTP1 4320").status)), std::string("Ambiguous"));
    CHECK_EQ(std::string(toString(parseGold("GOLD EURUSD BUY 4300\nSL 4290\nTP 4310").status)), std::string("Ambiguous"));
    CHECK_EQ(std::string(toString(parseGold("GOLD BUY 4300\nSL 4290\nTP 4310\nGOLD BUY 4250\nSL 4240\nTP 4260").status)), std::string("Ambiguous"));
}

TEST(parser_geometry_invalid) {
    auto s = parseGold("GOLD BUY 4300\nSL 4310\nTP 4320");
    CHECK_EQ(std::string(toString(s.status)), std::string("Invalid"));
    auto t = parseGold("GOLD SELL 4300\nSL 4310\nTP 4320");
    CHECK_EQ(std::string(toString(t.status)), std::string("Invalid"));
}

TEST(parser_numbers_locale_independent_and_strict) {
    TokenizeOptions dot;
    CHECK(!parseStrictNumber("4,300", dot).has_value());  // ambiguous without explicit permission
    CHECK_EQ(*parseStrictNumber("4300.55", dot), 4300.55);
    TokenizeOptions dotThousands;
    dotThousands.allowThousandsSeparator = true;
    CHECK_EQ(*parseStrictNumber("4,300.5", dotThousands), 4300.5);
    CHECK(!parseStrictNumber("43,00", dotThousands).has_value());
    TokenizeOptions comma;
    comma.numberFormat = NumberFormat::CommaDecimal;
    CHECK_EQ(*parseStrictNumber("1,0850", comma), 1.085);
    CHECK(!parseStrictNumber("1234567890123456", dot).has_value());  // > 15 significant digits
    auto s = parseGold("GOLD BUY 4,300\nSL 4290\nTP 4310");
    CHECK(s.status != ParseStatus::Valid);
}

TEST(parser_limits_enforced) {
    std::string big(70 * 1024, 'A');
    CHECK_EQ(std::string(toString(parseGold(big).status)), std::string("Invalid"));
    std::string badUtf8 = "GOLD BUY \xC0\xAF 4300";
    CHECK_EQ(std::string(toString(parseGold(badUtf8).status)), std::string("Invalid"));
    std::string longLine(5000, 'B');
    CHECK_EQ(std::string(toString(parseGold(longLine).status)), std::string("Invalid"));
}

TEST(parser_pending_and_management) {
    auto s = parseGold("XAUUSD BUY LIMIT 4290\nSL 4280\nTP 4310");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK(s.explicitKind && s.orderKind == OrderKind::Limit);
    auto stop = parseGold("XAUUSD SELL STOP 4280\nSTOP LOSS 4295\nTAKE PROFIT 4260");
    CHECK_EQ(std::string(toString(stop.status)), std::string("Valid"));
    CHECK(stop.orderKind == OrderKind::Stop);
    CHECK_EQ(*stop.stopLoss, 4295.0);
    auto m = parseGold("Move SL to BE");
    CHECK(m.kind == MessageKind::Management);
    CHECK(m.status == ParseStatus::Unsupported);
}

TEST(parser_pips_are_informational) {
    auto s = parseGold("GOLD BUY 4300\nTP1 4305 (50 pips)\nTP2 100 pips\nSL 4290 (100 pips)");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(s.targets.size(), std::size_t(1));
    CHECK_EQ(*s.stopLoss, 4290.0);
}

TEST(parser_message_lot_extracted_but_flagged_by_policy_later) {
    auto s = parseGold("EURUSD SELL 1.0850\nSL 1.0880\nTP 1.0800\nLot 0.05");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK(s.lot && *s.lot == 0.05);
    CHECK_EQ(s.symbol, std::string("EURUSD"));
}

TEST(parser_media_without_text_is_non_executable) {
    ParseContext ctx;
    ctx.hasMedia = true;
    auto s = parseWithTemplate("", *gold(), ctx);
    CHECK(s.kind == MessageKind::NonText);
    CHECK(s.status == ParseStatus::Unsupported);
}

TEST(parser_multilingual_presets) {
    auto t = starterGoldTemplate();
    applyArabicPreset(t);
    auto c = CompiledTemplate::compile(t).value();
    ParseContext ctx;
    auto s = parseWithTemplate("\xD8\xA7\xD9\x84\xD8\xB0\xD9\x87\xD8\xA8 \xD8\xB4\xD8\xB1\xD8\xA7\xD8\xA1 4300\n\xD9\x88\xD9\x82\xD9\x81 \xD8\xA7\xD9\x84\xD8\xAE\xD8\xB3\xD8\xA7\xD8\xB1\xD8\xA9 4290\n\xD9\x87\xD8\xAF\xD9\x81 4310", *c, ctx);
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(s.symbol, std::string("XAUUSD"));
}

TEST(parser_required_fixture_suite_passes) {
    TemplateSignalParser p(gold());
    auto suite = runFixtures(p, requiredSpecFixtures());
    for (auto& r : suite.results)
        if (!r.passed) std::printf("        fixture %s: %s\n", r.id.c_str(), r.differences.empty() ? "" : r.differences[0].c_str());
    CHECK(suite.allPassed());
    CHECK(suite.passed >= 14);
}

TEST(fixture_results_report_what_the_parser_read) {
    TemplateSignalParser p(gold());
    Fixture sig;
    sig.id = "signal";
    sig.text = "XAUUSD BUY 3940/3936\nTP 3944\nTP 3948\nSL 3928";
    Fixture chat;
    chat.id = "chatter";
    chat.text = "Good morning traders";
    chat.expect = "ignore";
    auto suite = runFixtures(p, {sig, chat});
    const auto& read = suite.results[0].read;
    CHECK_EQ(read.value("side", ""), std::string("BUY"));
    CHECK_EQ(read.value("symbol", ""), std::string("XAUUSD"));
    CHECK(read.value("entryLow", 0.0) == 3936 && read.value("entryHigh", 0.0) == 3940 && read.value("stopLoss", 0.0) == 3928);
    CHECK(read["takeProfits"] == nlohmann::json::array({3944, 3948}));
    CHECK(suite.results[1].read.is_null());  // nothing read from chatter
    CHECK(suite.toJson()["results"][0].contains("read"));
}

TEST(parser_throughput_over_1000_per_second) {
    TemplateSignalParser p(gold());
    auto fixtures = requiredSpecFixtures();
    const int n = 20000;
    auto t0 = std::chrono::steady_clock::now();
    for (int i = 0; i < n; ++i) {
        ParseContext ctx;
        p.parse(fixtures[i % fixtures.size()].text, ctx);
    }
    double secs = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();
    CHECK(n / secs > 1000.0);
}

TEST(regex_bounded_basic) {
    auto re = BoundedRegex::compile("SL\\s*[:=]?\\s*(\\d+(?:\\.\\d+)?)").value();
    auto m = re->search("GOLD BUY\nSL = 4287.5\nTP 1");
    CHECK(m.has_value());
    CHECK(m->groups[1].has_value());
    auto [b, e] = *m->groups[1];
    CHECK_EQ(std::string("GOLD BUY\nSL = 4287.5\nTP 1").substr(b, e - b), std::string("4287.5"));
    CHECK(!BoundedRegex::compile("(a)\\1").ok());
    CHECK(!BoundedRegex::compile("(?=a)").ok());
    CHECK(!BoundedRegex::compile("a**").ok());
    auto alt = BoundedRegex::compile("^(BUY|SELL) (\\w+)$").value();
    auto m2 = alt->search("x\nsell gold");
    CHECK(m2.has_value());
}

TEST(regex_empty_repeats_fail_fast) {
    // each level emits nothing, so only a work count stops 32^6 emits (a hang) at compile
    const auto start = std::chrono::steady_clock::now();
    CHECK(!BoundedRegex::compile("(?:(?:(?:(?:(?:(?:){32}){32}){32}){32}){32}){32}").ok());
    CHECK(!BoundedRegex::compile("(?:(?:(?:(?:(?:a{0}){32}){32}){32}){32}){32}").ok());
    CHECK(std::chrono::steady_clock::now() - start < std::chrono::seconds(2));
    CHECK(BoundedRegex::compile("(?:\\d{1,3}(?:[ ,]\\d{3}){0,4})").ok());
}

TEST(regex_no_catastrophic_backtracking) {
    auto re = BoundedRegex::compile("(a+)+b").value();
    std::string input(20000, 'a');
    auto t0 = std::chrono::steady_clock::now();
    auto m = re->search(input);
    double ms = std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - t0).count();
    CHECK(!m.has_value());
    CHECK(ms < 2000.0);
}

TEST(parser_advanced_rule_fills_missing_field) {
    auto t = starterStrictTemplate();
    t.id = "adv_test";
    t.slLabels = {"SL"};
    t.advancedRules.push_back({"sl", "PROTECT(?:ION)?\\s+AT\\s+(\\d+)"});
    auto c = CompiledTemplate::compile(t).value();
    ParseContext ctx;
    auto s = parseWithTemplate("XAUUSD BUY 4300\nProtection at 4290\nTP 4310", *c, ctx);
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(*s.stopLoss, 4290.0);
}

TEST(builder_learns_labels_from_highlights) {
    auto base = starterStrictTemplate();
    base.id = "learned";
    std::string sample = "XAUUSD BUY 4300\nProtect 4290\nGoal 4310";
    std::vector<HighlightLabel> labels{{"sl", 24, 28, ""}, {"tp", 34, 38, ""}};
    CHECK_EQ(sample.substr(24, 4), std::string("4290"));
    CHECK_EQ(sample.substr(34, 4), std::string("4310"));
    auto r = learnFromHighlights(base, sample, labels);
    CHECK_EQ(r.learned.size(), std::size_t(2));
    auto c = CompiledTemplate::compile(r.updated).value();
    ParseContext ctx;
    auto s = parseWithTemplate(sample, *c, ctx);
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK_EQ(*s.stopLoss, 4290.0);
    CHECK_EQ(s.targets[0].price, 4310.0);
}

// an entry is often a range: highlighting "3624 - 3614" teaches its label like a single price would
TEST(builder_learns_an_entry_range_highlight) {
    auto base = starterStrictTemplate();
    base.id = "learned";
    std::string sample = "XAUUSD BUY\nPrice band 3624 - 3614\nSL 3610\nTP 3628";
    const auto at = static_cast<std::uint32_t>(sample.find("3624"));
    std::vector<HighlightLabel> labels{{"entry", at, at + 11, ""}};
    CHECK_EQ(sample.substr(at, 11), std::string("3624 - 3614"));
    auto r = learnFromHighlights(base, sample, labels);
    CHECK(r.warnings.empty());
    CHECK_EQ(r.learned.size(), std::size_t(1));
    auto c = CompiledTemplate::compile(r.updated).value();
    ParseContext ctx;
    auto s = parseWithTemplate(sample, *c, ctx);
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    CHECK(s.entry && s.entry->low == 3614 && s.entry->high == 3624);
    // two numbers are a range; three are not
    auto bad = learnFromHighlights(base, "BUY\nZone 1 - 2 - 3", {{"entry", 9, 18, ""}});
    CHECK_EQ(bad.warnings.size(), std::size_t(1));
}

TEST(registry_publish_activate_rollback_and_leases) {
    ParserRegistry reg;
    auto t1 = starterGoldTemplate();
    CHECK(reg.publish(t1, "builtin", 1).ok());
    CHECK(reg.activate(t1.id, "1.0.0", 1).ok());
    auto leaseOld = reg.lease(t1.id);
    auto t2 = t1;
    t2.version = "1.1.0";
    t2.tpLabels.push_back("GOAL");
    CHECK(reg.publish(t2, "local", 2).ok());
    auto t2bad = t2;
    t2bad.slLabels.push_back("X");
    CHECK(!reg.publish(t2bad, "local", 3).ok());  // immutable versions
    CHECK(reg.activate(t2.id, "1.1.0", 3).ok());
    auto leaseNew = reg.lease(t1.id);
    CHECK_EQ(leaseOld->version, std::string("1.0.0"));  // old lease still valid and unchanged
    CHECK_EQ(leaseNew->version, std::string("1.1.0"));
    CHECK(leaseNew->generation > leaseOld->generation);
    auto rb = reg.rollback(t1.id, 4);
    CHECK(rb.ok());
    CHECK_EQ(rb.value(), std::string("1.0.0"));
    CHECK_EQ(reg.lease(t1.id)->version, std::string("1.0.0"));
}

TEST(template_json_roundtrip_and_validation) {
    auto t = starterGoldTemplate();
    auto j = t.toJson();
    auto back = ParserTemplate::fromJson(j);
    CHECK(back.ok());
    CHECK(back.value().toJson() == j);
    j["schemaVersion"] = 99;
    CHECK(!ParserTemplate::fromJson(j).ok());
    auto bad = t;
    bad.sellWords.push_back("BUY");
    CHECK(!bad.validate().ok());
}

TEST(compare_parsers_reports_field_changes) {
    auto t1 = starterStrictTemplate();
    auto t2 = t1;
    t2.version = "1.0.1";
    t2.tpLabels.push_back("GOAL");
    TemplateSignalParser a(CompiledTemplate::compile(t1).value()), b(CompiledTemplate::compile(t2).value());
    auto diffs = compareParsers(a, b, {"XAUUSD BUY 4300\nSL 4290\nGOAL 4310"});
    CHECK_EQ(diffs.size(), std::size_t(1));
    CHECK(std::find(diffs[0].changedFields.begin(), diffs[0].changedFields.end(), "status") != diffs[0].changedFields.end());
}

TEST(shipped_samples_match_code) {
    // config/templates and Pipkite.Tests/fixtures are generated by `Pipkite.Tests.exe --export-samples <repo>`.
    auto root = std::filesystem::path(__FILE__).parent_path().parent_path();
    auto text = [&](const std::filesystem::path& p) -> std::string {
        std::ifstream f(p, std::ios::binary);
        return std::string((std::istreambuf_iterator<char>(f)), std::istreambuf_iterator<char>());
    };
    auto gold = text(root / "config" / "templates" / "gold_provider_v1.json");
    if (gold.empty()) return;  // not running from a source checkout
    CHECK(nlohmann::json::parse(gold) == starterGoldTemplate().toJson());
    for (auto& t : builtinTemplates()) CHECK(nlohmann::json::parse(text(root / "config" / "templates" / (t.id + ".json"))) == t.toJson());
    auto fx = nlohmann::json::parse(text(root / "Pipkite.Tests" / "fixtures" / "spec_fixtures.json"));
    TemplateSignalParser p(gold_());
    std::vector<Fixture> fixtures;
    for (auto& f : fx) fixtures.push_back(Fixture::fromJson(f));
    CHECK(runFixtures(p, fixtures).allPassed());
}

namespace {
Signal parseUniversal(const std::string& text) {
    static auto c = CompiledTemplate::compile(universalTemplate()).value();
    ParseContext ctx;
    return parseWithTemplate(text, *c, ctx);
}
}  // namespace

TEST(universal_reads_common_layouts) {
    auto a = parseUniversal("🟢 BUY XAUUSD @ 2350 - 2346\n🎯 TP1: 2355\n🎯 TP2: 2360\n🛑 SL: 2340");
    CHECK_EQ(std::string(toString(a.status)), std::string("Valid"));
    CHECK(a.side && *a.side == Side::Buy);
    CHECK_EQ(a.symbol, std::string("XAUUSD"));
    CHECK_EQ(a.entry->low, 2346.0);
    CHECK_EQ(a.entry->high, 2350.0);
    CHECK_EQ(a.targets.size(), std::size_t(2));
    CHECK_EQ(*a.stopLoss, 2340.0);

    auto b = parseUniversal("GOLD LONG NOW 2350\nStop loss 2340\nTake profit 2360");
    CHECK_EQ(std::string(toString(b.status)), std::string("Valid"));
    CHECK(b.marketIntent);

    auto c = parseUniversal("US100 sell 18500\nstop-loss 18600\ntgt 18400");
    CHECK_EQ(std::string(toString(c.status)), std::string("Valid"));
    CHECK_EQ(c.symbol, std::string("NAS100"));
    CHECK(*c.side == Side::Sell);
}

TEST(universal_never_trades_when_unsure_or_on_results) {
    CHECK_EQ(outcomeOf(parseUniversal("GOLD BUY 2350\nTP 2360")), std::string("review"));  // no SL
    CHECK_EQ(outcomeOf(parseUniversal("BUY 2350\nSL 2340\nTP 2360")), std::string("review"));  // no symbol
    CHECK_EQ(outcomeOf(parseUniversal("GOLD BUY NOW\nSL 2340\nTP 2360")), std::string("review"));  // NOW is not an entry price
    CHECK_EQ(outcomeOf(parseUniversal("XAUUSD SELL MARKET\nSL 2360\nTP 2340")), std::string("review"));
    CHECK(outcomeOf(parseUniversal("XAUUSD BUY trade closed +50 pips ✅")) != "signal");
    CHECK_EQ(outcomeOf(parseUniversal("TP1 reached ✅✅")), std::string("ignore"));
    CHECK_EQ(outcomeOf(parseUniversal("Gold TP2 HIT 🔥 +80 pips")), std::string("ignore"));
    TemplateSignalParser p(CompiledTemplate::compile(universalTemplate()).value());
    auto suite = runFixtures(p, requiredSpecFixtures());  // spec signals + shared negative corpus
    for (auto& r : suite.results)
        for (auto& d : r.differences) std::printf("    %s: %s\n", r.id.c_str(), d.c_str());
    CHECK(suite.allPassed());
}

// traps seen in real channels (prices changed)
// A take profit inside the entry zone is a real target (bought at the zone's bottom, it is ahead); one outside the
// zone on the wrong side still makes the signal invalid.
TEST(take_profit_inside_the_entry_zone_is_read) {
    auto in = parseUniversal("XAUUSD BUY 4020-4026\nSL 4008\nTP 4025\nTP 4030");
    CHECK_EQ(std::string(toString(in.status)), std::string("Valid"));
    CHECK_EQ(in.targets.size(), std::size_t(2));
    auto below = parseUniversal("XAUUSD BUY 4020-4026\nSL 4008\nTP 4019\nTP 4030");
    CHECK_EQ(std::string(toString(below.status)), std::string("Invalid"));
    CHECK(std::find(below.diagnostics.begin(), below.diagnostics.end(), "BUY take profit 4019 must be above entry 4020") != below.diagnostics.end());
    auto sell = parseUniversal("XAUUSD SELL 4020-4026\nSL 4038\nTP 4021\nTP 4010");
    CHECK_EQ(std::string(toString(sell.status)), std::string("Valid"));
    CHECK_EQ(std::string(toString(parseUniversal("XAUUSD SELL 4020-4026\nSL 4038\nTP 4027").status)), std::string("Invalid"));
}

// "XAUUSD BUY (ZONE)" with the range alone on the next line: only a bare one- or two-price line is the entry
TEST(entry_on_the_line_under_the_direction) {
    auto a = parseUniversal("XAUUSD BUY (ZONE)\n3624-3614\nSL 3610\nTP 3628");
    CHECK_EQ(outcomeOf(a), std::string("signal"));
    CHECK(a.entry && a.entry->low == 3614 && a.entry->high == 3624);
    CHECK(outcomeOf(parseUniversal("XAUUSD BUY\n+40\nSL 3610\nTP 3628")) != "signal");             // a result, not a price
    CHECK(outcomeOf(parseUniversal("XAUUSD BUY\n3624 3620 3616\nSL 3610\nTP 3628")) != "signal");  // three prices: not a range
    CHECK(outcomeOf(parseUniversal("XAUUSD BUY\nHold 3624\nSL 3610\nTP 3628")) != "signal");       // words on the line
}

TEST(universal_reads_real_channel_traps_safely) {
    auto a = parseUniversal("#XAU/Gold Sell at 4170/4173\nTP¹ 4160\nTP² 4150\nTP⁴ #Open\nSTOP LOSS : 4182");
    CHECK_EQ(outcomeOf(a), std::string("signal"));
    CHECK_EQ(a.targets.size(), std::size_t(2));  // TP4 has no price: never a take profit of 4
    // a stop given in pips is not "no stop": the opt-in to trade without one must not apply
    auto b = parseUniversal("XAUUSD BUY 4000-3995\nSL 30 pips\nTP 4010");
    CHECK(outcomeOf(b) != "signal");
    CHECK(!b.stopLossOmitted);
    // "3485/87" is short for 3485-3487, and "3698/02" for 3698-3702 (the closest price)
    auto c = parseUniversal("XAUUSD SELL 3485/87\nTP 3480\nSL 3493");
    CHECK_EQ(outcomeOf(c), std::string("signal"));
    CHECK(c.entry && c.entry->low == 3485 && c.entry->high == 3487);
    auto up = parseUniversal("XAUUSD BUY 3698/02\nTP 3710\nSL 3690");
    CHECK(up.entry && up.entry->low == 3698 && up.entry->high == 3702);
    // a 3-digit short price is not expanded: never guessed, and the reason says why
    auto wide = parseUniversal("XAUUSD SELL 3485/870\nTP 3480\nSL 3493");
    CHECK(outcomeOf(wide) != "signal");
    CHECK(wide.diagnostics.back().find("too wide") != std::string::npos);
    // result posts and @mentions are chatter, not signals waiting for review
    CHECK_EQ(outcomeOf(parseUniversal("XAUUSD SELL💥\nTARGET ⁴ COMPLETE 120+ PIPS DONE\n3586 check✔️")), std::string("ignore"));
    CHECK_EQ(outcomeOf(parseUniversal("XAUUSD SELL 🕯\nTP 2 HIT😎\nPrice Touched (3554)\n100+ PIPS RUNNING PROFIT")), std::string("ignore"));
    CHECK_EQ(outcomeOf(parseUniversal("3470 DONE\nGOLD SELL 400+PIPS 🔥")), std::string("ignore"));
    CHECK_EQ(outcomeOf(parseUniversal("Contact me @buy_signals_07 for VIP")), std::string("ignore"));
    CHECK_EQ(outcomeOf(parseUniversal("XAUUSD BUY NOW")), std::string("review"));  // a NOW without a price still waits for review
    // "Hold BUY" manages a trade already open; a signal that also says hold is still read
    CHECK(parseUniversal("Hold BUY 📈").kind == MessageKind::Management);
    CHECK(parseUniversal("Hold gold buy").kind == MessageKind::Management);
    auto d = parseUniversal("XAUUSD BUY 4000-3995\nSL 3990\nTP 4010\nHold for TP2");
    CHECK_EQ(outcomeOf(d), std::string("signal"));
    CHECK_EQ(d.targets.size(), std::size_t(1));
}

TEST(detect_format_ranks_the_parser_that_reads_the_channel) {
    std::vector<NamedParser> parsers{{"Strict", std::make_shared<TemplateSignalParser>(CompiledTemplate::compile(starterStrictTemplate()).value())},
                                     {"Universal", std::make_shared<TemplateSignalParser>(CompiledTemplate::compile(universalTemplate()).value())}};
    std::vector<std::string> samples{"US100 SELL4295\nSL 4305\nTP 4285", "GOLD BUY NOW 2350\nSL 2340\nTP 2360", "Good morning!"};
    auto r = detectFormat(parsers, samples);
    CHECK_EQ(r.size(), std::size_t(2));
    CHECK_EQ(r[0].parserId, std::string("universal"));
    CHECK_EQ(r[0].signals, 2);
    CHECK_EQ(r[0].ignored, 1);
    CHECK_EQ(r[0].samples[0].value("symbol", ""), std::string("NAS100"));
    CHECK_EQ(r[0].samples[2].value("kind", ""), std::string("Commentary"));  // the channel check skips what isn't a signal
    CHECK_EQ(r[1].signals, 0);
}

// "Compra por mercado en GainX 1200": a market signal with symbol, SL and TPs but no entry price. It is read fully
// and marked entryOmitted, still Incomplete: only the user's tradeMarketWithoutEntry setting may enter it at market.
TEST(parser_reads_a_market_signal_without_entry_price_and_a_spaced_symbol) {
    struct Want { const char* text; const char* side; const char* symbol; double sl; std::vector<double> tps; };
    const std::vector<Want> cases{
        {"\xF0\x9F\x94\x94SYNTHETIC SHARK\n \xF0\x9F\x94\xB5" "Compra por mercado en  GainX 1200\n \xF0\x9F\x8E\xAFTP 1: 93056\n \xF0\x9F\x8E\xAFTP 2: 93083\n \xE2\x9D\x8CSL: 92979",
         "BUY", "GAINX 1200", 92979, {93056, 93083}},
        {"\xF0\x9F\x94\x94SYNTHETIC SHARK\n \xF0\x9F\x94\xB4Venta por mercado en  PainX 400\n \xF0\x9F\x8E\xAFTP 1: 84160\n \xF0\x9F\x8E\xAFTP 2: 84132\n \xE2\x9D\x8CSL: 84229",
         "SELL", "PAINX 400", 84229, {84160, 84132}},
        {"SHARK PAIN GAIN VIP\n                                                           \xF0\x9F\x94\x94 SYNTHETIC SHARK\n"
         "                                                          \xF0\x9F\x94\xB4 Venta por mercado en PainX 400\n"
         "                                       \xF0\x9F\x8E\xAF TP 1: 84072                                 \n"
         "                                    \xF0\x9F\x8E\xAFTP 2: 84011\n"
         "                                                                        \xE2\x9D\x8C SL: 84196 (8:40 p. m.)",
         "SELL", "PAINX 400", 84196, {84072, 84011}},
    };
    for (const char* id : {"universal", "universal_emoji"}) {
        std::shared_ptr<const CompiledTemplate> c;
        for (auto& t : builtinTemplates())
            if (t.id == id) c = CompiledTemplate::compile(t).value();
        for (auto& w : cases) {
            ParseContext ctx;
            auto s = parseWithTemplate(w.text, *c, ctx);
            CHECK_EQ(std::string(toString(s.status)), std::string("Incomplete"));  // never a signal on its own
            CHECK(s.entryOmitted);
            CHECK(s.marketIntent && !s.entry);
            CHECK(s.side && std::string(toString(*s.side)) == w.side);
            CHECK_EQ(s.symbol, std::string(w.symbol));
            CHECK(s.stopLoss && *s.stopLoss == w.sl);
            CHECK_EQ(s.targets.size(), w.tps.size());
            for (std::size_t k = 0; k < s.targets.size() && k < w.tps.size(); ++k) CHECK_EQ(s.targets[k].price, w.tps[k]);
        }
    }
    auto c = CompiledTemplate::compile(universalTemplate()).value();
    ParseContext ctx;
    // a price, or anything else missing, is never "omitted": those stay what they were
    CHECK(!parseWithTemplate("GOLD BUY NOW\nTP 2360", *c, ctx).entryOmitted);                    // no SL either
    CHECK(!parseWithTemplate("GOLD BUY NOW\nSL 2370\nTP 2360", *c, ctx).entryOmitted);           // SL above TP for a BUY
    CHECK(!parseWithTemplate("GOLD BUY\nSL 2340\nTP 2360", *c, ctx).entryOmitted);               // no market word
    CHECK(!parseWithTemplate("GOLD BUY LIMIT NOW\nSL 2340\nTP 2360", *c, ctx).entryOmitted);     // pending and market
    CHECK(parseWithTemplate("GOLD BUY NOW\nSL 2340\nTP 2360", *c, ctx).entryOmitted);
    CHECK(!parseWithTemplate("GOLD BUY NOW 2350\nSL 2340\nTP 2360", *c, ctx).entryOmitted);      // has its price: Valid
}

TEST(parser_reads_an_expiry_in_minutes_or_hours_but_never_a_date_or_time) {
    auto c = CompiledTemplate::compile(universalTemplate()).value();
    ParseContext ctx;
    const std::string base = "XAUUSD SELL LIMIT 3710\nSL 3740\nTP 3620\n";
    CHECK(parseWithTemplate(base + "Expires: 90", *c, ctx).expiryMinutes == 90);
    CHECK(parseWithTemplate(base + "Expires: 2 hours", *c, ctx).expiryMinutes == 120);
    auto date = parseWithTemplate(base + "Expires: 2026-12-22 06:00 (GMT+00:00)", *c, ctx);
    CHECK(!date.expiryMinutes);  // was read as 2026 minutes
    CHECK_EQ(std::string(toString(date.status)), std::string("Valid"));
    CHECK(!parseWithTemplate(base + "Expires: 06:00", *c, ctx).expiryMinutes);
    CHECK(!parseWithTemplate(base + "Valid 22/12/2026", *c, ctx).expiryMinutes);
}

TEST(parser_reads_update_phrases_only_in_formats_that_list_them) {
    const std::string live = "[Live Trade] US30 SELL 49400\nSL 50200\nTP 47300";
    ParseContext ctx;
    auto u = parseWithTemplate(live, *CompiledTemplate::compile(universalTemplate()).value(), ctx);
    CHECK_EQ(std::string(toString(u.kind)), std::string("Management"));
    CHECK(u.status != ParseStatus::Valid);
    ParserTemplate plain = universalTemplate();
    plain.updatePhrases.clear();
    CHECK_EQ(std::string(toString(parseWithTemplate(live, *CompiledTemplate::compile(plain).value(), ctx).status)), std::string("Valid"));
    // kept through JSON; a format without them writes no key, so its file is unchanged
    CHECK(ParserTemplate::fromJson(universalTemplate().toJson()).value().updatePhrases == universalTemplate().updatePhrases);
    CHECK(!plain.toJson().contains("updates"));
    // "if triggered" in a real signal is not an update
    CHECK_EQ(std::string(toString(parseWithTemplate("XAUUSD SELL LIMIT 3710\nSL 3740 if triggered\nTP 3620", *CompiledTemplate::compile(universalTemplate()).value(), ctx).status)),
             std::string("Valid"));
}
