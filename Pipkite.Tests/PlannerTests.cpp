#include "Pipkite.Core/AiContract.h"
#include "Pipkite.Core/Dedup.h"
#include "Pipkite.Core/JsonModels.h"
#include "Pipkite.Core/Planner.h"
#include "Pipkite.Core/Policy.h"
#include "Pipkite.Core/ProfitLedger.h"
#include "Pipkite.Core/SignalParser.h"
#include "Pipkite.Core/StateMachine.h"
#include "TestFramework.h"

#include <algorithm>

using namespace sr;

namespace {

constexpr std::int64_t kNow = 1790000000000;

struct Fixture {
    ExecutionPolicy policy;
    SourceBinding binding;
    AccountSnapshot account;
    SymbolSpec gold;
    Quote quote;
    int ids = 0;
    ExecutionPlanner planner{[this] { return "plan-" + std::to_string(++ids); }};

    Fixture() {
        policy.executionMode = ExecutionMode::Automatic;
        policy.symbolLimits["XAUUSD"] = {0.50, 0.50, 0};
        binding.chatId = -1001234567890;
        binding.title = "Gold VIP";
        policy.sources.push_back(binding);
        account.key = {"T1", 5550001, "Demo-Server"};
        account.connected = true;
        account.tradeAllowed = true;
        account.equity = 10000;
        account.balance = 10000;
        account.freeMargin = 10000;
        gold.name = "XAUUSD";
        gold.digits = 2;
        gold.point = 0.01;
        gold.tickSize = 0.01;
        gold.tickValue = 1.0;  // 1 USD per 0.01 per lot (100 oz contract)
        gold.contractSize = 100;
        gold.volumeMin = 0.01;
        gold.volumeMax = 50;
        gold.volumeStep = 0.01;
        quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    }

    Signal signal(const std::string& text) {
        static auto c = CompiledTemplate::compile(starterGoldTemplate()).value();
        ParseContext ctx;
        ctx.source = {binding.chatId, 42};
        ctx.publishedAtMs = kNow - 2000;
        ctx.receivedAtMs = kNow - 1990;
        return parseWithTemplate(text, *c, ctx);
    }

    Decision eval(const Signal& s, std::int64_t now = kNow) {
        PlanningInput in;
        in.signal = &s;
        in.binding = &binding;
        in.policy = &policy;
        in.account = &account;
        in.symbol = &gold;
        in.quote = &quote;
        in.nowMs = now;
        return planner.evaluate(in);
    }
};

const char* kBuyRange = "#GOLD BUY 4300 4295\nTP1 4305\nTP2 4310\nTP3 4315\nTP4 4320\nTP5 4325\nTP6 4330\nSL 4287";

}  // namespace

TEST(planner_wait_for_range_buy_uses_ask) {
    Fixture f;
    auto s = f.signal(kBuyRange);
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_EQ(d.plan->children.size(), std::size_t(1));
    CHECK_EQ(*d.plan->children[0].takeProfit, 4305.0);
    CHECK_EQ(d.plan->totalVolume, 0.01);
    CHECK_NEAR(d.plan->referencePrice, 4297.30, 1e-9);
    // Ask outside range -> waiting candidate (not a broker pending order), never chases.
    f.quote.ask = 4301.00;
    f.quote.bid = 4300.70;
    auto w = f.eval(s);
    CHECK_EQ(std::string(toString(w.kind)), std::string("Waiting"));
    CHECK_EQ(w.waitUntilMs, s.publishedAtMs + 120000);
    // After expiry it is rejected.
    auto e = f.eval(s, s.publishedAtMs + 121000);
    CHECK_EQ(std::string(toString(e.kind)), std::string("Rejected"));
}

TEST(planner_preview_mode_never_plans_dispatch) {
    Fixture f;
    f.policy.executionMode = ExecutionMode::Preview;
    auto d = f.eval(f.signal(kBuyRange));
    CHECK_EQ(std::string(toString(d.kind)), std::string("PreviewOnly"));
    CHECK(d.plan.has_value());
}

TEST(planner_sell_uses_bid_and_spread_cap) {
    Fixture f;
    f.binding.entryMode = EntryMode::WaitForRange;  // a too-wide spread waits; under Automatic this NOW signal would not
    auto s = f.signal("GOLD (XAUUSD) Sell NOW\nEntry 4302-4306\nTP1 4296\nTP2 4288\nSL 4316");
    f.quote = {"XAUUSD", 4303.00, 4303.30, kNow, kNow};
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_NEAR(d.plan->referencePrice, 4303.00, 1e-9);
    f.quote.ask = 4304.00;  // spread 1.00 > 0.50
    auto w = f.eval(s);
    CHECK_EQ(std::string(toString(w.kind)), std::string("Waiting"));
}

TEST(planner_risk_percent_rounds_down_and_rejects_min_lot) {
    Fixture f;
    f.policy.sizing.mode = SizingPolicy::Mode::RiskPercent;
    f.policy.sizing.riskPercent = 1.0;  // 100 USD
    auto s = f.signal(kBuyRange);
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    // loss per lot = (4297.30-4287)/0.01*1 = 1030 USD -> 100/1030 = 0.097 -> 0.09
    CHECK_NEAR(d.plan->totalVolume, 0.09, 1e-9);
    CHECK(d.plan->plannedRiskMoney <= 100.0);
    f.account.equity = 500;  // budget 5 USD -> 0.0048 lots < min 0.01
    auto r = f.eval(s);
    CHECK_EQ(std::string(toString(r.kind)), std::string("Rejected"));
}

TEST(planner_split_exact_and_min_lot_rules) {
    Fixture f;
    f.policy.targets.mode = TargetPolicy::Mode::Split;
    f.policy.targets.allocations = {50, 30, 20};
    f.policy.sizing.lots = 0.10;
    auto s = f.signal(kBuyRange);
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    double sum = 0;
    for (auto& c : d.plan->children) sum += c.volume;
    CHECK_NEAR(sum, 0.10, 1e-9);
    CHECK_EQ(d.plan->children.size(), std::size_t(3));
    CHECK_EQ(*d.plan->children[2].takeProfit, 4315.0);
    // 0.01 cannot be split across six targets: reject, never send 0.01 six times.
    f.policy.sizing.lots = 0.01;
    f.policy.targets.allocations = {20, 20, 15, 15, 15, 15};
    auto r = f.eval(s);
    CHECK_EQ(std::string(toString(r.kind)), std::string("Rejected"));
    f.policy.targets.singleTargetFallback = true;
    auto fb = f.eval(s);
    CHECK_EQ(std::string(toString(fb.kind)), std::string("Planned"));
    CHECK_EQ(fb.plan->children.size(), std::size_t(1));
}

TEST(planner_split_rejected_on_netting) {
    Fixture f;
    f.account.marginMode = MarginMode::Netting;
    f.policy.targets.mode = TargetPolicy::Mode::Split;
    f.policy.targets.allocations = {50, 50};
    f.policy.sizing.lots = 0.10;
    CHECK_EQ(std::string(toString(f.eval(f.signal(kBuyRange)).kind)), std::string("Rejected"));
    f.policy.targets.mode = TargetPolicy::Mode::Single;
    f.account.netExposureSymbols = {"XAUUSD"};
    CHECK_EQ(std::string(toString(f.eval(f.signal(kBuyRange)).kind)), std::string("Rejected"));
}

TEST(planner_symbol_mapping_is_explicit) {
    Fixture f;
    auto s = f.signal("USOIL BUY 70.10\nSL 69.50\nTP 71.00");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Rejected"));
    CHECK(d.reason.find("exact broker symbol") != std::string::npos);
}

TEST(planner_limits_and_account_checks) {
    Fixture f;
    auto s = f.signal(kBuyRange);
    f.account.copierOpenPositions = 5;
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Rejected"));
    f.account.copierOpenPositions = 0;
    f.policy.account.maxDailyLoss = 100;
    f.account.copierDailyRealized = -150;
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Rejected"));
    f.account.copierDailyRealized = 0;
    f.account.connected = false;
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Rejected"));
    f.account.connected = true;
    f.quote.receivedAtMs = kNow - 10000;  // stale quote -> wait (range mode)
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Waiting"));
    f.quote.receivedAtMs = kNow;
    f.policy.symbolLimits.clear();
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Rejected"));
}

TEST(planner_immediate_and_pending_modes) {
    Fixture f;
    f.binding.entryMode = EntryMode::ImmediateWithinTolerance;  // within the symbol's entry deviation (0.50)
    auto nowSig = f.signal("GOLD SELL NOW 4303\nSL 4316\nTP 4290");
    f.quote = {"XAUUSD", 4303.20, 4303.50, kNow, kNow};
    CHECK_EQ(std::string(toString(f.eval(nowSig).kind)), std::string("Planned"));
    f.quote = {"XAUUSD", 4305.00, 4305.30, kNow, kNow};
    CHECK_EQ(std::string(toString(f.eval(nowSig).kind)), std::string("Rejected"));
    auto old = f.eval(nowSig, nowSig.publishedAtMs + 31000);
    CHECK_EQ(std::string(toString(old.kind)), std::string("Rejected"));

    f.binding.entryMode = EntryMode::ExplicitPendingOnly;
    auto lim = f.signal("XAUUSD BUY LIMIT 4290\nSL 4280\nTP 4310");
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    auto d = f.eval(lim);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan->kind == OrderKind::Limit);
    CHECK(d.plan->pendingExpiryMs > kNow);
    f.gold.expirationModes = 1;  // GTC only -> never leave a permanent order silently
    CHECK_EQ(std::string(toString(f.eval(lim).kind)), std::string("Rejected"));
    f.gold.expirationModes = 15;
    auto noKind = f.signal("XAUUSD BUY 4290\nSL 4280\nTP 4310");
    CHECK_EQ(std::string(toString(f.eval(noKind).kind)), std::string("Rejected"));  // never infer LIMIT vs STOP
}

TEST(planner_automatic_entry_follows_each_message) {
    Fixture f;
    CHECK(f.binding.entryMode == EntryMode::Automatic);  // a new channel
    auto kindOf = [&](const Signal& s) { return std::string(toString(f.eval(s).kind)); };

    // NOW: entered at once within the symbol's entry deviation; further away it is refused, not waited for
    auto nowSig = f.signal("GOLD SELL NOW 4303\nSL 4316\nTP 4290");
    f.quote = {"XAUUSD", 4303.20, 4303.50, kNow, kNow};
    auto d = f.eval(nowSig);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan && d.plan->kind == OrderKind::Market);
    f.quote = {"XAUUSD", 4305.00, 4305.30, kNow, kNow};
    CHECK_EQ(kindOf(nowSig), std::string("Rejected"));

    // LIMIT at one price: a pending order
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    d = f.eval(f.signal("XAUUSD BUY LIMIT 4290\nSL 4280\nTP 4310"));
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan && d.plan->kind == OrderKind::Limit);

    // a price or a zone with no NOW or LIMIT: waits until the price is inside it, then a market order
    auto price = f.signal("XAUUSD BUY 4290\nSL 4280\nTP 4310");
    CHECK_EQ(kindOf(price), std::string("Waiting"));
    auto zone = f.signal(kBuyRange);  // 4295-4300
    f.quote = {"XAUUSD", 4304.00, 4304.30, kNow, kNow};
    CHECK_EQ(kindOf(zone), std::string("Waiting"));
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    d = f.eval(zone);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan && d.plan->kind == OrderKind::Market);

    // a LIMIT zone has no one price for a pending order, so it waits like any zone
    auto limitZone = f.signal("XAUUSD BUY LIMIT 4300 - 4295\nSL 4287\nTP 4310");
    CHECK(limitZone.explicitKind && limitZone.entry && limitZone.entry->low == 4295 && limitZone.entry->high == 4300);
    f.quote = {"XAUUSD", 4304.00, 4304.30, kNow, kNow};
    CHECK(entryModeFor(EntryMode::Automatic, limitZone) == EntryMode::WaitForRange);
    CHECK_EQ(kindOf(limitZone), std::string("Waiting"));

    // a manual choice still wins over the message
    CHECK(entryModeFor(EntryMode::WaitForRange, nowSig) == EntryMode::WaitForRange);
    CHECK(entryModeFor(EntryMode::ExplicitPendingOnly, zone) == EntryMode::ExplicitPendingOnly);

    // saved: "automatic" round-trips; a channel saved without a mode keeps waiting for the price
    auto saved = SourceBinding::fromJson(nlohmann::json{{"chatId", "-5"}, {"entryMode", "automatic"}});
    CHECK(saved && saved.value().entryMode == EntryMode::Automatic);
    CHECK_EQ(saved.value().toJson().value("entryMode", ""), std::string("automatic"));
    auto old = SourceBinding::fromJson(nlohmann::json{{"chatId", "-5"}});
    CHECK(old && old.value().entryMode == EntryMode::WaitForRange);
}

TEST(planner_market_orders_channel_enters_every_signal_right_away) {
    Fixture f;
    f.binding.entryMode = EntryMode::MarketOrders;
    f.policy.symbolLimits["XAUUSD"].maxEntryDeviationPrice = 3.0;  // the user allows $3 from the zone
    auto kindOf = [&](const Signal& s, std::int64_t now = kNow) { return std::string(toString(f.eval(s, now).kind)); };

    // a zone with no NOW, as a market-execution channel posts it: entered at once
    auto zone = f.signal("GOLD SELL SETUP\n\nGold Sell Zone 4300 - 4305\n\nSL : 4310\n\nTP1 : 4294\nTP2 : 4291\nTP3 : 4284\nTP4 : Hold");
    CHECK_EQ(std::string(toString(zone.status)), std::string("Valid"));
    CHECK(!zone.marketIntent);
    f.quote = {"XAUUSD", 4298.00, 4298.30, kNow, kNow};  // bid 2 below the zone, within the $3 deviation
    auto d = f.eval(zone);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan && d.plan->kind == OrderKind::Market);
    CHECK_NEAR(d.plan->referencePrice, 4298.00, 1e-9);

    // further than the deviation: skipped, never chased or waited for
    f.quote = {"XAUUSD", 4296.00, 4296.30, kNow, kNow};
    CHECK_EQ(kindOf(zone), std::string("Rejected"));
    // older than Max signal age: skipped
    f.quote = {"XAUUSD", 4301.00, 4301.30, kNow, kNow};
    CHECK_EQ(kindOf(zone), std::string("Planned"));
    CHECK_EQ(kindOf(zone, zone.publishedAtMs + 31000), std::string("Rejected"));

    // LIMIT at one price is still a pending order; a LIMIT zone still waits for the price
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    d = f.eval(f.signal("XAUUSD BUY LIMIT 4290\nSL 4280\nTP 4310"));
    CHECK(d.plan && d.plan->kind == OrderKind::Limit);
    auto limitZone = f.signal("XAUUSD BUY LIMIT 4290 - 4285\nSL 4277\nTP 4310");
    CHECK_EQ(kindOf(limitZone), std::string("Waiting"));

    // the same zone on an Automatic channel waits for the price instead
    f.binding.entryMode = EntryMode::Automatic;
    f.quote = {"XAUUSD", 4298.00, 4298.30, kNow, kNow};
    CHECK_EQ(kindOf(zone), std::string("Waiting"));

    auto saved = SourceBinding::fromJson(nlohmann::json{{"chatId", "-5"}, {"entryMode", "market_orders"}});
    CHECK(saved && saved.value().entryMode == EntryMode::MarketOrders);
}

TEST(planner_rejects_a_pending_price_far_from_the_market) {
    Fixture f;
    f.binding.entryMode = EntryMode::ExplicitPendingOnly;
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    auto misread = f.signal("XAUUSD BUY LIMIT 42.90\nSL 42.80\nTP 43.10");  // 4290 read as 42.90: every level consistent, all wrong
    auto d = f.eval(misread);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Rejected"));
    CHECK(d.reason.find("misread") != std::string::npos);
    auto real = f.signal("XAUUSD BUY LIMIT 4290\nSL 4280\nTP 4310");
    CHECK_EQ(std::string(toString(f.eval(real).kind)), std::string("Planned"));
}

TEST(source_keeps_the_format_the_user_confirmed) {
    SourceBinding b;
    b.chatId = -1001234567890;
    b.confirmedFormat = "universal@1.0.0";
    auto r = SourceBinding::fromJson(b.toJson());
    CHECK(static_cast<bool>(r));
    CHECK_EQ(r.value().confirmedFormat, std::string("universal@1.0.0"));
    CHECK(SourceBinding::fromJson(nlohmann::json{{"chatId", "-5"}}).value().confirmedFormat.empty());  // older files: no wait
}

TEST(planner_force_enter_when_price_slipped_just_past_the_range) {
    Fixture f;  // gold: digits 2, point 0.01 -> 1 pip = 0.01
    auto buy = f.signal(kBuyRange);  // BUY range [4295, 4300], SL 4287
    // Ask 0.02 above the band (2 pips). Default: wait.
    f.quote = {"XAUUSD", 4299.85, 4300.02, kNow, kNow};
    CHECK_EQ(std::string(toString(f.eval(buy).kind)), std::string("Waiting"));
    // Force-enter on, tolerance 2 pips -> take it at market.
    f.policy.forceEnterMissed = true;
    f.policy.forceEnterPips = 2.0;
    auto d = f.eval(buy);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan->kind == OrderKind::Market);
    CHECK(d.plan->maxDeviationPrice >= 0.02 - 1e-9);  // deviation widened to cover the deliberate slip
    // Just beyond the tolerance (0.05 past = 5 pips) still waits.
    f.quote = {"XAUUSD", 4299.85, 4300.05, kNow, kNow};
    CHECK_EQ(std::string(toString(f.eval(buy).kind)), std::string("Waiting"));
    // A better price (ask below the band) is never force-entered; it waits for the range.
    f.quote = {"XAUUSD", 4293.90, 4294.10, kNow, kNow};
    CHECK_EQ(std::string(toString(f.eval(buy).kind)), std::string("Waiting"));
}

TEST(planner_review_for_ambiguous_and_stops_never_widened) {
    Fixture f;
    auto amb = f.signal("GOLD BUY 4300 SELL 4310\nSL 4290\nTP 4320");
    CHECK_EQ(std::string(toString(f.eval(amb).kind)), std::string("Review"));
    f.gold.stopsLevelPoints = 2000;  // 20.00 minimum distance
    CHECK_EQ(std::string(toString(f.eval(f.signal(kBuyRange)).kind)), std::string("Rejected"));
}

TEST(sizing_helpers) {
    CHECK_EQ(toSteps(0.0299999999, 0.01), 2);
    CHECK_EQ(toSteps(0.03, 0.01), 3);
    CHECK_NEAR(roundVolumeDown(0.097, 0.01), 0.09, 1e-12);
    CHECK_NEAR(normalizeToTick(4297.304, 0.01), 4297.30, 1e-9);
    CHECK_NEAR(normalizeToTick(1.08507, 0.00005), 1.08505, 1e-12);
    SymbolSpec spec;
    spec.volumeMin = 0.01;
    spec.volumeStep = 0.01;
    auto r = splitVolume(0.07, {50, 50}, spec);
    CHECK(r.ok);
    CHECK_NEAR(r.volumes[0] + r.volumes[1], 0.07, 1e-12);
    CHECK_NEAR(r.volumes[0], 0.04, 1e-12);
}

TEST(state_machine_rules) {
    CHECK(canTransition(CommandState::Prepared, CommandState::Dispatching));
    CHECK(!canTransition(CommandState::Filled, CommandState::Rejected));
    CHECK(!canTransition(CommandState::Unknown, CommandState::Dispatching));  // never blindly retried
    CHECK(canTransition(CommandState::Unknown, CommandState::Filled));
    CHECK(canTransition(CommandState::PartiallyFilled, CommandState::PartiallyFilled));
    CHECK(canTransition(CommandState::Submitted, CommandState::Working));
    CHECK(canTransition(CommandState::Working, CommandState::Expired));
    CHECK(!crossedSubmissionBoundary(CommandState::Prepared));
    CHECK(crossedSubmissionBoundary(CommandState::Dispatching));
}

TEST(dedup_revision_and_semantic) {
    RevisionDeduplicator d(3);
    CHECK(d.firstSeen(1, 10, 0));
    CHECK(!d.firstSeen(1, 10, 0));
    CHECK(d.firstSeen(1, 10, 1700000000));  // an edit is a new revision
    Fixture f;
    SemanticDuplicateDetector sem;
    auto a = f.signal(kBuyRange);
    auto b = a;
    b.source = {-100999, 7};
    CHECK(!sem.check(a, kNow, 60).has_value());
    auto m = sem.check(b, kNow + 5000, 60);
    CHECK(m.has_value());
    CHECK_EQ(m->original.chatId, a.source.chatId);
    auto c = a;
    c.source = {-100998, 8};
    CHECK(!sem.check(c, kNow + 120000, 60).has_value());  // outside window
}

TEST(profit_ledger_accounting) {
    ProfitLedger L;
    auto deal = [](std::uint64_t t, int type, int entry, double profit, double comm, double swap, double fee, std::int64_t magic, const char* cmd) {
        Deal d;
        d.ticket = t;
        d.type = type;
        d.entry = entry;
        d.profit = profit;
        d.commission = comm;
        d.swap = swap;
        d.fee = fee;
        d.magic = magic;
        d.commandId = cmd;
        d.symbol = "XAUUSD";
        d.timeMs = static_cast<std::int64_t>(t) * 1000;
        return d;
    };
    CHECK(L.addDeal(deal(1, 2, 0, 5000, 0, 0, 0, 0, "")));                     // deposit
    CHECK(L.addDeal(deal(2, 0, 0, 0, -3.5, 0, 0, kCopierMagic, "c1")));       // opening commission
    CHECK(L.addDeal(deal(3, 1, 1, 40, -3.5, -1.2, -0.3, kCopierMagic, "c1"))); // partial close
    CHECK(L.addDeal(deal(4, 1, 1, 25, 0, 0, 0, kCopierMagic, "c1")));          // final close
    CHECK(L.addDeal(deal(5, 0, 0, -100, 0, 0, 0, 0, "")));                     // manual trade
    CHECK(!L.addDeal(deal(3, 1, 1, 40, -3.5, -1.2, -0.3, kCopierMagic, "c1"))); // replay ignored
    CHECK(L.addDeal(deal(6, 0, 1, 10, 0, 0, 0, kCopierMagic, "")));            // unresolved attribution
    ProfitFilter f;
    auto s = L.summarize(f);
    CHECK_NEAR(s.net, 40 - 3.5 - 3.5 - 1.2 - 0.3 + 25 + 10, 1e-9);
    CHECK_NEAR(s.deposits, 0, 1e-9);  // deposits are account cash flows, never copier profit
    CHECK_EQ(s.unresolvedCount, 1);
    ProfitFilter all;
    all.copierOnly = false;
    auto w = L.summarize(all);
    CHECK_NEAR(w.deposits, 5000, 1e-9);
    CHECK_NEAR(w.net, 40 - 3.5 - 3.5 - 1.2 - 0.3 + 25 - 100 + 10, 1e-9);
    auto curve = L.cumulativeRealized(f);
    CHECK(!curve.empty());
    CHECK_NEAR(curve.back().value, s.net, 1e-9);
}

TEST(ai_request_contains_only_the_signal) {
    Fixture f;
    auto s = f.signal(kBuyRange);
    auto req = buildAiRequest(s, "11111111-2222-4333-8444-555555555555");
    for (auto& [k, v] : req.items())
        CHECK(std::find(allowedAiRequestKeys().begin(), allowedAiRequestKeys().end(), k) != allowedAiRequestKeys().end());
    for (auto& [k, v] : req["signal"].items())
        CHECK(std::find(allowedAiSignalKeys().begin(), allowedAiSignalKeys().end(), k) != allowedAiSignalKeys().end());
    std::string dump = req.dump();
    CHECK(dump.find("1001234567890") == std::string::npos);  // no chat id
    CHECK(dump.find("5550001") == std::string::npos);        // no account login
}

TEST(ai_request_adds_only_market_prices_from_the_ea) {
    // as the bridge delivers the EA's RATES payload: packed bars per timeframe
    nlohmann::json rates = {{"requestId", "r1"},
                            {"symbol", "XAUUSD.m"},
                            {"bid", 3940.1},
                            {"ask", 3940.4},
                            {"login", 5550001},  // anything else the EA might add is dropped
                            {"bars",
                             {{"M1", "1793486880,3939.5,3941.2,3939.1,3940.8,152;1793486940,3940.8,3941.9,3940.2,3941.0,98"},
                              {"H1", "1793484000,3930,3945,3925,3940,5000;bad,1,2,3,4,5;1793487600,3940,3939,3941,3940,10"},  // bad number, high < low
                              {"W1", "1793484000,1,2,0.5,1.5,7"},  // not a timeframe the review reads
                              {"M5", ""}}}};
    auto market = marketFromEa(rates);
    CHECK(market.is_object());
    CHECK(market["candles"]["M1"].size() == 2);
    CHECK(market["candles"]["M1"][0] == nlohmann::json::array({1793486880, 3939.5, 3941.2, 3939.1, 3940.8, 152}));
    CHECK(market["candles"]["H1"].size() == 1);
    CHECK(!market["candles"].contains("W1") && !market["candles"].contains("M5"));
    CHECK(market["bid"] == 3940.1 && market["ask"] == 3940.4);
    for (auto& [k, v] : market.items())
        CHECK(std::find(allowedAiMarketKeys().begin(), allowedAiMarketKeys().end(), k) != allowedAiMarketKeys().end());

    Fixture f;
    auto req = buildAiRequest(f.signal(kBuyRange), "11111111-2222-4333-8444-555555555555", market);
    CHECK(req["schemaVersion"] == 2);
    CHECK(req.dump().find("5550001") == std::string::npos);  // no account login
    CHECK(req.dump().find("XAUUSD.m") == std::string::npos);  // the broker's symbol name is not needed either
    CHECK(buildAiRequest(f.signal(kBuyRange), "x")["schemaVersion"] == 1);  // no candles: the old format
    CHECK(marketFromEa({{"bars", {{"M1", ""}}}}).is_null());
}

TEST(ai_response_validation_and_gates) {
    const std::string id = "11111111-2222-4333-8444-555555555555";
    auto good = parseAiResponse(R"({"requestId":"11111111-2222-4333-8444-555555555555","verdict":"Good","reasons":["RR 1:2"],"modelVersion":"sr-review-1.0","score":0.8})", id);
    CHECK(good.verdict == AiVerdict::Good);
    CHECK(evaluateGate(good, 0.6, "review") == GateOutcome::Pass);
    auto low = good;
    low.score = 0.3;
    CHECK(evaluateGate(low, 0.6, "review") == GateOutcome::Review);
    auto bad = parseAiResponse(R"({"requestId":"x","verdict":"Good","reasons":[],"modelVersion":"m"})", id);
    CHECK(bad.verdict == AiVerdict::Unavailable);
    auto malformed = parseAiResponse("not json", id);
    CHECK(malformed.verdict == AiVerdict::Unavailable);
    CHECK(evaluateGate(malformed, 0.6, "review") == GateOutcome::Review);
    CHECK(evaluateGate(malformed, 0.6, "skip") == GateOutcome::Skip);
    auto outOfRange = parseAiResponse(R"({"requestId":"11111111-2222-4333-8444-555555555555","verdict":"Good","reasons":[],"modelVersion":"m","score":7})", id);
    CHECK(outOfRange.verdict == AiVerdict::Unavailable);
    // wrong field types are a bad reply, never an exception (it ran on a thread with no handler and ended the engine)
    CHECK(parseAiResponse(R"({"requestId":1})", id).verdict == AiVerdict::Unavailable);
    CHECK(parseAiResponse(R"({"requestId":"11111111-2222-4333-8444-555555555555","verdict":"Good","reasons":[],"modelVersion":7})", id).verdict == AiVerdict::Unavailable);
    // a long reason is cut between characters, so it stays valid UTF-8
    const std::string longReason(299, 'a');
    auto cut = parseAiResponse(R"({"requestId":"11111111-2222-4333-8444-555555555555","verdict":"Good","reasons":[")" + longReason + "\xC3\xA9\xC3\xA9" +
                                   R"("],"modelVersion":"m"})", id);
    CHECK(cut.verdict == AiVerdict::Good && cut.reasons.size() == 1 && cut.reasons[0] == longReason);
}

TEST(local_model_requires_a_real_model_file) {
    CHECK(!LocalLinearModel::load("{}").ok());
    auto m = LocalLinearModel::load(R"({"format":"pipkite-linear-v1","modelVersion":"test-1","bias":-1.0,"weights":{"rr_first":1.2}})");
    CHECK(m.ok());
    Fixture f;
    auto a = m.value().assess(f.signal(kBuyRange));
    CHECK(a.score.has_value());
    CHECK(!a.scoreCalibrated);
}

TEST(policy_json_roundtrip_spec_example) {
    const char* spec = R"({
      "schemaVersion": 1, "executionMode": "preview",
      "source": {"chatId": "-1001234567890", "template": "gold_provider_v1", "entryMode": "wait_for_range"},
      "sizing": {"mode": "fixed_total_lots", "lots": 0.01},
      "targets": {"mode": "single", "selectedIndex": 1},
      "requireStopLoss": true, "maxImmediateAgeSeconds": 30, "rangeExpirySeconds": 120,
      "catchUpAfterReconnect": false, "symbolMap": {"GOLD": "XAUUSD"},
      "symbolLimits": {"XAUUSD": {"maxSpreadPrice": 0.50, "maxEntryDeviationPrice": 0.50}}
    })";
    auto p = ExecutionPolicy::fromJson(nlohmann::json::parse(spec));
    CHECK(p.ok());
    CHECK_EQ(p.value().sources.size(), std::size_t(1));
    CHECK_EQ(p.value().sources[0].chatId, -1001234567890LL);
    auto j = p.value().toJson();
    CHECK(j["sources"][0]["chatId"].is_string());  // int64 as string in UI-facing JSON
    auto back = ExecutionPolicy::fromJson(j);
    CHECK(back.ok());
    CHECK(back.value().toJson() == j);
    auto future = nlohmann::json::parse(spec);
    future["schemaVersion"] = 2;
    auto r = ExecutionPolicy::fromJson(future);
    CHECK(!r.ok());
    CHECK(r.error().message.find("migrate") != std::string::npos);
    auto badSplit = j;
    badSplit["targets"] = {{"mode", "split"}, {"allocations", {60, 30}}};
    CHECK(!ExecutionPolicy::fromJson(badSplit).ok());
}

TEST(plan_json_roundtrip) {
    Fixture f;
    auto d = f.eval(f.signal(kBuyRange));
    auto j = toJson(*d.plan);
    auto back = planFromJson(j);
    CHECK(back.ok());
    CHECK(toJson(back.value()) == j);
}

TEST(planner_max_stop_distance_tightens_the_stop_but_never_widens_it) {
    Fixture f;  // BUY [4295, 4300], published SL 4287; ask 4297.30 -> published stop is 10.30 away
    auto buy = f.signal(kBuyRange);
    CHECK_NEAR(f.eval(buy).plan->stopLoss, 4287.0, 1e-9);  // off by default: the message's SL as-is
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 5.0;
    auto d = f.eval(buy);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_NEAR(d.plan->stopLoss, 4292.30, 1e-9);  // 5.00 below the ask: closer than 4287, so it wins
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 20.0;
    CHECK_NEAR(f.eval(buy).plan->stopLoss, 4287.0, 1e-9);  // 20.00 would be wider than 4287: never widened
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 5.005;
    CHECK_NEAR(f.eval(buy).plan->stopLoss, 4292.30, 1e-9);  // rounded to the tick toward the entry, never past the distance

    auto sell = f.signal("GOLD (XAUUSD) Sell NOW\nEntry 4302-4306\nTP1 4296\nTP2 4288\nSL 4316");
    f.quote = {"XAUUSD", 4303.00, 4303.30, kNow, kNow};
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 5.0;
    CHECK_NEAR(f.eval(sell).plan->stopLoss, 4308.0, 1e-9);  // 5.00 above the bid
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 20.0;
    CHECK_NEAR(f.eval(sell).plan->stopLoss, 4316.0, 1e-9);

    // a stop the broker won't accept rejects the trade
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 5.0;
    f.gold.stopsLevelPoints = 600;  // 6.00 minimum distance
    auto r = f.eval(sell);
    CHECK_EQ(std::string(toString(r.kind)), std::string("Rejected"));
    CHECK(r.reason.find("stops level") != std::string::npos);
}

TEST(planner_risk_percent_sizes_from_the_tightened_stop) {
    Fixture f;
    f.policy.sizing.mode = SizingPolicy::Mode::RiskPercent;
    f.policy.sizing.riskPercent = 0.5;  // 50 USD of 10000
    auto buy = f.signal(kBuyRange);
    CHECK_NEAR(f.eval(buy).plan->totalVolume, 0.04, 1e-9);  // 10.30 away -> 1030 USD per lot
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 5.0;
    auto d = f.eval(buy);
    CHECK_NEAR(d.plan->totalVolume, 0.10, 1e-9);  // 5.00 away -> 500 USD per lot: more lots, same risk
    CHECK(d.plan->plannedRiskMoney <= 50.0 + 1e-9);
}

TEST(planner_trades_a_signal_without_stop_loss_only_when_the_user_allowed_it) {
    Fixture f;
    auto noSl = f.signal("#GOLD BUY 4300 4295\nTP1 4305\nTP2 4310");
    CHECK_EQ(std::string(toString(f.eval(noSl).kind)), std::string("Review"));  // default: never traded
    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 20.0;
    CHECK_EQ(std::string(toString(f.eval(noSl).kind)), std::string("Review"));  // a distance alone isn't enough
    f.policy.tradeWithoutStopLoss = true;
    auto d = f.eval(noSl);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_NEAR(d.plan->stopLoss, 4277.30, 1e-9);  // 20.00 below the ask
    bool explained = false;
    for (auto& c : d.checks) explained = explained || c.find("not in the message") != std::string::npos;
    CHECK(explained);

    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 0;  // switch on, but no distance for the symbol
    auto r = f.eval(noSl);
    CHECK_EQ(std::string(toString(r.kind)), std::string("Rejected"));
    CHECK(r.reason.find("max stop distance") != std::string::npos);

    f.policy.symbolLimits["XAUUSD"].maxStopDistancePrice = 20.0;
    // never for an SL that is still to come, a message missing more than the SL, or prices on the wrong side
    CHECK_EQ(std::string(toString(f.eval(f.signal("#GOLD BUY 4300 4295\nTP1 4305\nSL: soon")).kind)), std::string("Review"));
    CHECK_EQ(std::string(toString(f.eval(f.signal("#GOLD BUY 4300 4295")).kind)), std::string("Review"));
    CHECK(f.eval(f.signal("#GOLD BUY 4300 4295\nTP1 4290")).kind != DecisionKind::Planned);
    // a published SL still wins when it is closer
    CHECK_NEAR(f.eval(f.signal(kBuyRange)).plan->stopLoss, 4287.0, 1e-9);
}

TEST(parser_marks_a_signal_whose_only_gap_is_an_unwritten_stop_loss) {
    auto c = CompiledTemplate::compile(starterGoldTemplate()).value();
    ParseContext ctx;
    auto s = parseWithTemplate("#GOLD BUY 4300 4295\nTP1 4305", *c, ctx);
    CHECK_EQ(std::string(toString(s.status)), std::string("Incomplete"));  // still not a signal on its own
    CHECK(s.stopLossOmitted);
    CHECK(!parseWithTemplate("#GOLD BUY 4300 4295\nTP1 4305\nSL: soon", *c, ctx).stopLossOmitted);  // SL named, still to come
    CHECK(!parseWithTemplate("#GOLD BUY 4300 4295", *c, ctx).stopLossOmitted);                      // TP missing too
    CHECK(!parseWithTemplate("#GOLD BUY 4300 4295\nTP1 4290", *c, ctx).stopLossOmitted);            // TP on the wrong side
    CHECK(!parseWithTemplate("SL 4290\nTP 4310", *c, ctx).stopLossOmitted);                         // no direction
    CHECK(!parseWithTemplate(kBuyRange, *c, ctx).stopLossOmitted);
}

TEST(policy_keeps_the_stop_loss_settings) {
    ExecutionPolicy p;
    CHECK(!p.tradeWithoutStopLoss);
    p.symbolLimits["XAUUSD"] = {0.40, 1.00, 0, 20.0};
    p.tradeWithoutStopLoss = true;
    auto back = ExecutionPolicy::fromJson(p.toJson());
    CHECK(back.ok());
    CHECK_NEAR(back.value().symbolLimits["XAUUSD"].maxStopDistancePrice, 20.0, 1e-9);
    CHECK(back.value().tradeWithoutStopLoss);
    auto old = p.toJson();  // a policy saved before these settings existed
    old.erase("tradeWithoutStopLoss");
    old["symbolLimits"]["XAUUSD"].erase("maxStopDistancePrice");
    auto o = ExecutionPolicy::fromJson(old);
    CHECK(o.ok());
    CHECK(!o.value().tradeWithoutStopLoss);
    CHECK_NEAR(o.value().symbolLimits["XAUUSD"].maxStopDistancePrice, 0.0, 1e-9);
    auto bad = p.toJson();
    bad["symbolLimits"]["XAUUSD"]["maxStopDistancePrice"] = -1;
    CHECK(!ExecutionPolicy::fromJson(bad).ok());
}

TEST(planner_enter_right_away_uses_the_symbols_entry_deviation) {
    Fixture f;  // one per-symbol distance for every entry mode, no hidden per-channel tolerance
    f.binding.entryMode = EntryMode::ImmediateWithinTolerance;
    auto nowSig = f.signal("GOLD SELL NOW 4303\nSL 4316\nTP 4290");
    f.quote = {"XAUUSD", 4303.40, 4303.70, kNow, kNow};  // bid 0.40 from the signal's price
    f.policy.symbolLimits["XAUUSD"].maxEntryDeviationPrice = 0.50;
    auto d = f.eval(nowSig);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_NEAR(d.plan->entry->low, 4302.50, 1e-9);  // the band the EA re-checks
    CHECK_NEAR(d.plan->entry->high, 4303.50, 1e-9);
    f.policy.symbolLimits["XAUUSD"].maxEntryDeviationPrice = 0.30;
    CHECK_EQ(std::string(toString(f.eval(nowSig).kind)), std::string("Rejected"));
}

TEST(planner_never_enters_without_an_entry_price) {
    Fixture f;
    // the parser shows BUY NOW without a price for review, never as a signal
    auto noPrice = f.signal("GOLD BUY NOW\nSL 4280\nTP 4320");
    CHECK_EQ(std::string(toString(noPrice.status)), std::string("Incomplete"));
    CHECK_EQ(std::string(toString(f.eval(noPrice).kind)), std::string("Review"));
    // and even a parser module built before that rule can't get one traded, in any entry mode
    auto priced = f.signal("GOLD BUY NOW 4297\nSL 4280\nTP 4320");
    Signal stripped = priced;
    stripped.entry.reset();
    f.quote = {"XAUUSD", 4297.00, 4297.30, kNow, kNow};
    for (EntryMode mode : {EntryMode::WaitForRange, EntryMode::ImmediateWithinTolerance, EntryMode::ExplicitPendingOnly, EntryMode::Automatic, EntryMode::MarketOrders}) {
        f.binding.entryMode = mode;
        auto d = f.eval(stripped);
        CHECK_EQ(std::string(toString(d.kind)), std::string("Rejected"));
    }
    f.binding.entryMode = EntryMode::ImmediateWithinTolerance;  // with its price, the same NOW signal is a setup
    CHECK_EQ(std::string(toString(f.eval(priced).kind)), std::string("Planned"));
}

TEST(broker_symbol_names_map_to_the_instrument) {
    CHECK_EQ(canonicalSymbolOf("XAUUSD.m"), std::string("XAUUSD"));
    CHECK_EQ(canonicalSymbolOf("XAUUSDm"), std::string("XAUUSD"));
    CHECK_EQ(canonicalSymbolOf("GOLD#"), std::string("XAUUSD"));
    CHECK_EQ(canonicalSymbolOf("Gold"), std::string("XAUUSD"));
    CHECK_EQ(canonicalSymbolOf("GOLDmicro"), std::string("XAUUSD"));
    CHECK_EQ(canonicalSymbolOf("US30.cash"), std::string("US30"));
    CHECK_EQ(canonicalSymbolOf("DJ30"), std::string("US30"));
    CHECK_EQ(canonicalSymbolOf("#USTEC"), std::string("NAS100"));
    CHECK_EQ(canonicalSymbolOf("EURUSD.pro"), std::string("EURUSD"));
    CHECK_EQ(canonicalSymbolOf("BTCUSDT"), std::string("BTCUSD"));
    CHECK_EQ(canonicalSymbolOf("GOLDEUR"), std::string(""));  // gold in euros is not XAUUSD
    CHECK_EQ(canonicalSymbolOf("AAPL.US"), std::string(""));
    CHECK(sameInstrument("XAUUSD.m", "XAUUSD", "GOLD"));
    CHECK(sameInstrument("XAUUSD.m", "GOLD", "GOLD"));  // a taught format that kept the word GOLD
    CHECK(sameInstrument("AAPL.US", "AAPL", "AAPL"));
    CHECK(!sameInstrument("XAUUSD.m", "EURUSD", "EURUSD"));
    CHECK(!sameInstrument("EURUSD.m", "GBPUSD", "GBPUSD"));
    CHECK(!sameInstrument("GOLDEUR", "XAUUSD", "GOLD"));
}

TEST(planner_pinned_channel_trades_only_its_instrument) {
    Fixture f;
    f.binding.tradeSymbol = "XAUUSD.m";
    f.gold.name = "XAUUSD.m";
    f.quote.symbol = "XAUUSD.m";
    auto d = f.eval(f.signal(kBuyRange));
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_EQ(d.plan->brokerSymbol, std::string("XAUUSD.m"));
    auto other = f.eval(f.signal("EURUSD BUY 1.0850\nSL 1.0820\nTP 1.0900"));  // never moved onto the gold symbol
    CHECK_EQ(std::string(toString(other.kind)), std::string("Rejected"));
    CHECK(other.reason.find("EURUSD") != std::string::npos);
    CHECK(other.reason.find("XAUUSD.m") != std::string::npos);
}

TEST(planner_finds_the_broker_symbol_in_symbol_limits) {
    Fixture f;
    f.policy.symbolLimits.clear();
    f.policy.symbolLimits["XAUUSDm"] = {0.50, 0.50, 0};  // the broker's name for gold, picked from MetaTrader
    f.gold.name = "XAUUSDm";
    f.quote.symbol = "XAUUSDm";
    auto gold = f.signal(kBuyRange);
    auto d = f.eval(gold);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_EQ(d.plan->brokerSymbol, std::string("XAUUSDm"));
    std::string why;
    f.policy.symbolLimits["XAUUSD.pro"] = {0.50, 0.50, 0};  // two names for gold: never guess between them
    CHECK(!ExecutionPlanner::resolveBrokerSymbol(gold, f.policy, f.binding, why));
    CHECK(why.find("XAUUSD.pro") != std::string::npos);
    f.policy.symbolLimits["XAUUSD"] = {0.50, 0.50, 0};  // the exact name wins
    CHECK_EQ(ExecutionPlanner::resolveBrokerSymbol(gold, f.policy, f.binding, why).value_or(""), std::string("XAUUSD"));

    auto dow = f.signal("US30 SELL 39250\nSL 39350\nTP 39100");  // indices are never guessed from the bare name
    CHECK(!ExecutionPlanner::resolveBrokerSymbol(dow, f.policy, f.binding, why));
    CHECK(why.find("Symbol limits") != std::string::npos);
    f.policy.symbolLimits["US30.cash"] = {2.0, 2.0, 0};
    CHECK_EQ(ExecutionPlanner::resolveBrokerSymbol(dow, f.policy, f.binding, why).value_or(""), std::string("US30.cash"));
}

TEST(planner_trading_hours_can_wrap_past_midnight) {
    Fixture f;
    auto s = f.signal(kBuyRange);
    auto at = [&](int minute) {
        PlanningInput in;
        in.signal = &s;
        in.binding = &f.binding;
        in.policy = &f.policy;
        in.account = &f.account;
        in.symbol = &f.gold;
        in.quote = &f.quote;
        in.nowMs = kNow;
        in.localMinuteOfDay = minute;
        return std::string(toString(f.planner.evaluate(in).kind));
    };
    f.policy.account.tradingStartMinute = 22 * 60;  // 22:00 to 06:00
    f.policy.account.tradingEndMinute = 6 * 60;
    CHECK(f.policy.validate().ok());
    CHECK_EQ(at(23 * 60), std::string("Planned"));
    CHECK_EQ(at(3 * 60), std::string("Planned"));
    CHECK_EQ(at(12 * 60), std::string("Rejected"));
    f.policy.account.tradingStartMinute = 8 * 60;  // 08:00 to 17:00 as before
    f.policy.account.tradingEndMinute = 17 * 60;
    CHECK_EQ(at(9 * 60), std::string("Planned"));
    CHECK_EQ(at(17 * 60), std::string("Rejected"));
    f.policy.account.tradingEndMinute = 8 * 60;  // same start and end: not a window
    CHECK(!f.policy.validate().ok());
}

TEST(policy_ignores_the_old_per_channel_tolerance) {
    auto b = SourceBinding::fromJson(nlohmann::json{{"chatId", "-5"}, {"entryMode", "immediate_within_tolerance"}, {"immediateTolerancePrice", 0.5}});
    CHECK(b.ok());
    CHECK(b.value().entryMode == EntryMode::ImmediateWithinTolerance);
    CHECK(!b.value().toJson().contains("immediateTolerancePrice"));
}

TEST(planner_uses_only_targets_beyond_the_price_paid) {
    Fixture f;
    // BUY 4295-4300 with TP1 4298 inside the zone: bought at 4297.30, TP1 is still ahead and used
    auto s = f.signal("#GOLD BUY 4300 4295\nTP1 4298\nTP2 4310\nSL 4287");
    CHECK_EQ(std::string(toString(s.status)), std::string("Valid"));
    auto d = f.eval(s);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK_EQ(*d.plan->children[0].takeProfit, 4298.0);
    CHECK_EQ(d.plan->children[0].tpIndex, 1);
    // bought at 4299.30: TP1 is behind the price paid, so the next target is used and the check says why
    f.quote.bid = 4299.00;
    f.quote.ask = 4299.30;
    auto later = f.eval(s);
    CHECK_EQ(std::string(toString(later.kind)), std::string("Planned"));
    CHECK_EQ(*later.plan->children[0].takeProfit, 4310.0);
    CHECK_EQ(later.plan->children[0].tpIndex, 2);
    CHECK(std::find(later.checks.begin(), later.checks.end(), "TP1 4298 left out: not beyond the buy price 4299.3") != later.checks.end());
    // split targets share the remaining targets; too few left falls back or refuses, as with too few written
    f.policy.targets.mode = TargetPolicy::Mode::Split;
    f.policy.targets.allocations = {50, 50};
    f.policy.sizing.lots = 0.10;
    CHECK_EQ(std::string(toString(f.eval(s).kind)), std::string("Rejected"));
    f.policy.targets.singleTargetFallback = true;
    auto fb = f.eval(s);
    CHECK_EQ(std::string(toString(fb.kind)), std::string("Planned"));
    CHECK_EQ(*fb.plan->children[0].takeProfit, 4310.0);
    // nothing beyond the price paid: no trade
    f.policy.targets = TargetPolicy{};
    auto none = f.signal("#GOLD BUY 4300 4295\nTP1 4298\nTP2 4299\nSL 4287");
    f.quote.bid = 4299.20;
    f.quote.ask = 4299.50;
    auto r = f.eval(none);
    CHECK_EQ(std::string(toString(r.kind)), std::string("Rejected"));
    CHECK_EQ(r.reason, std::string("No take profit is beyond the buy price 4299.5"));
    // SELL mirror: 4300-4305 with TP1 4302 inside; sold at 4303 it is ahead, sold at 4301 it is passed
    auto sell = f.signal("#GOLD SELL 4300 4305\nTP1 4302\nTP2 4290\nSL 4312");
    CHECK_EQ(std::string(toString(sell.status)), std::string("Valid"));
    f.quote.bid = 4303.00;
    f.quote.ask = 4303.30;
    CHECK_EQ(*f.eval(sell).plan->children[0].takeProfit, 4302.0);
    f.quote.bid = 4301.00;
    f.quote.ask = 4301.30;
    CHECK_EQ(*f.eval(sell).plan->children[0].takeProfit, 4290.0);
}

TEST(planner_enters_a_market_signal_without_entry_price_only_when_the_user_allowed_it) {
    Fixture f;
    auto noEntry = f.signal("#GOLD BUY NOW\nTP1 4305\nTP2 4310\nSL 4287");
    CHECK(noEntry.entryOmitted);
    auto off = f.eval(noEntry);
    CHECK_EQ(std::string(toString(off.kind)), std::string("Review"));  // default: never traded
    f.policy.tradeMarketWithoutEntry = true;
    auto d = f.eval(noEntry);
    CHECK_EQ(std::string(toString(d.kind)), std::string("Planned"));
    CHECK(d.plan->kind == OrderKind::Market);
    CHECK_NEAR(d.plan->stopLoss, 4287.0, 1e-9);
    // the EA may fill only within the entry deviation (0.50) of the ask it was planned at
    CHECK(d.plan->entry && std::abs(d.plan->entry->low - 4296.80) < 1e-9 && std::abs(d.plan->entry->high - 4297.80) < 1e-9);
    bool explained = false;
    for (auto& c : d.checks) explained = explained || c.find("no entry price in the message") != std::string::npos;
    CHECK(explained);

    // still never: the stop already passed, a target already passed, too old, a misread price, a missing SL
    CHECK(f.eval(f.signal("#GOLD BUY NOW\nTP1 4305\nSL 4298")).kind != DecisionKind::Planned);
    CHECK(f.eval(f.signal("#GOLD BUY NOW\nTP1 4297\nSL 4287")).kind != DecisionKind::Planned);
    CHECK(f.eval(noEntry, kNow + static_cast<std::int64_t>(f.policy.maxImmediateAgeSeconds + 5) * 1000).kind != DecisionKind::Planned);
    auto far = f.eval(f.signal("#GOLD BUY NOW\nTP1 9305\nSL 4287"));
    CHECK_EQ(std::string(toString(far.kind)), std::string("Rejected"));
    CHECK(far.reason.find("too far") != std::string::npos);
    CHECK_EQ(std::string(toString(f.eval(f.signal("#GOLD BUY NOW\nTP1 4305")).kind)), std::string("Review"));
    // a channel set to wait for its entry range has nothing to wait for
    f.binding.entryMode = EntryMode::WaitForRange;
    CHECK_EQ(std::string(toString(f.eval(noEntry).kind)), std::string("Rejected"));
}

TEST(policy_matches_a_spaced_synthetic_symbol_to_the_broker_name) {
    CHECK(sameInstrument("PainX 400", "PAINX 400", "PAINX 400"));
    CHECK(!sameInstrument("PainX 1200", "PAINX 400", "PAINX 400"));
    CHECK(!sameInstrument("GainX 400", "PAINX 400", "PAINX 400"));
}

TEST(policy_keeps_the_market_without_entry_setting) {
    ExecutionPolicy p;
    CHECK(!p.tradeMarketWithoutEntry);
    p.tradeMarketWithoutEntry = true;
    CHECK(ExecutionPolicy::fromJson(p.toJson()).value().tradeMarketWithoutEntry);
    auto old = p.toJson();  // saved before the setting existed
    old.erase("tradeMarketWithoutEntry");
    CHECK(!ExecutionPolicy::fromJson(old).value().tradeMarketWithoutEntry);
}
