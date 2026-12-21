// Real-world signal layouts against the formats shipped with the app. Each case names the format that must
// read it and what it must read; result/commentary/management messages must never read as a signal in any format.
#include <cstdio>
#include <map>

#include "Pipkite.Core/ParserBuilder.h"
#include "Pipkite.Core/SignalParser.h"
#include "TestFramework.h"

using namespace sr;

namespace {

struct Case {
    const char* format;
    const char* text;
    const char* side;  // nullptr = expect not a signal
    const char* symbol;
    double entryLow, entryHigh;  // a signal always has an entry price (NOW alone is not one)
    double sl;
    std::vector<double> tps;
    const char* kind = nullptr;  // "LIMIT" / "STOP" when the case is a pending order
};

const std::vector<Case>& cases() {
    static const std::vector<Case> v{
        // gold
        // trade ideas: the [Sell Limit] tag is the order type; "Market Chart" captions a link and is not "enter at market"
        {"universal", "📉 [Sell Limit] XAUUSD - Bearish - We look to Sell at 3710.5\n\n▪ Daily signals are bearish.\n▪ 20 1day EMA is at 3714.2.\n▪ 3727.1 has been pivotal.\n\nConfidence: ⭐⭐⭐\n⛔ Stop: 3741.5\n🎯 Target 1: 3618.5\n🎯 Target 2: 3598.5\n⌛ Expires: 2026-12-22 06:00 (GMT+00:00)\nAll trading involves risk.\nMarket Chart",
         "SELL", "XAUUSD", 3710.5, 3710.5, 3741.5, {3618.5, 3598.5}, "LIMIT"},
        {"universal", "📈 [Buy Limit] BTCUSD - Bullish - We look to Buy at 43900\n\n▪ Expect trading to remain mixed and volatile.\n▪ Preferred trade is to buy on dips.\n\nConfidence: ⭐⭐\n⛔ Stop: 42600\n🎯 Target 1: 48900\n🎯 Target 2: 53400\n⌛ Expires: 2026-12-22 12:00 (GMT+00:00)\nAll trading involves risk.\nMarket Chart",
         "BUY", "BTCUSD", 43900, 43900, 42600, {48900, 53400}, "LIMIT"},
        // the same trade ideas in Arabic: "[أمر حد البيع]" (limit order, sell) names the order type before the direction
        {"universal", "📉 [أمر حد البيع] XAUUSD - هابط - نتطلع إلى البيع عند مستوى 3710.5.\n⛔ وقف الخسارة: 3741.5\n🎯 المستهدف السعري 1: 3618.5\n🎯 المستهدف السعري 2: 3598.5\n⌛ تنتهي في: 2026-12-18 21:00 (GMT+00:00)",
         "SELL", "XAUUSD", 3710.5, 3710.5, 3741.5, {3618.5, 3598.5}, "LIMIT"},
        {"universal", "📈 [أمر حد الشراء] BTCUSD - صاعد - نتطلع إلى الشراء عند مستوى 43900.\n⛔ وقف الخسارة: 42600\n🎯 المستهدف السعري 1: 48900\n🎯 المستهدف السعري 2: 53400\n⌛ تنتهي في: 2026-12-22 12:00 (GMT+00:00)",
         "BUY", "BTCUSD", 43900, 43900, 42600, {48900, 53400}, "LIMIT"},
        {"universal", "Limit Sell XAUUSD 3710\nSL 3740\nTP 3620", "SELL", "XAUUSD", 3710, 3710, 3740, {3620}, "LIMIT"},
        {"universal", "XAUUSD SELL 2350-2355\nTP 2345/2340/2335\nSL 2360", "SELL", "XAUUSD", 2350, 2355, 2360, {2345, 2340, 2335}},
        // TP1 inside the entry zone: reached from a fill below it, so it is read; the planner keeps only targets beyond the fill
        {"universal", "XAUUSD BUY NOW\nEntry: 4020/4026\nSL 4008\nTake Profit 👊\nTP 4025\nTP 4030\nTP 4035", "BUY", "XAUUSD", 4020, 4026, 4008, {4025, 4030, 4035}},
        {"universal", "XAUUSD BUY 3630/25\n\nSL 3619\n\nTP 3635\nTP 3640\nTP 3650\nTP Open", "BUY", "XAUUSD", 3625, 3630, 3619, {3635, 3640, 3650}},
        {"universal", "XAUUSD SELL 3630-34\n\nTP1: 3624\nTP2: 3600\n\nSL: 3643", "SELL", "XAUUSD", 3630, 3634, 3643, {3624, 3600}},
        {"universal", "We are entering BUY GOLD\n\nEnter <3765-3755>\n\nStop Loss:3750\n\nTake profit 1:3769\nTake profit 2:3775\n\nEffective risk management is essential traders!\n\nNot financial advice. Trade and manage at your own risk", "BUY", "XAUUSD", 3755, 3765, 3750, {3769, 3775}},
        {"universal", "XAUUSD BUY (ZONE)\n➿➿3624-3614➿➿\n\n🚫SL:3610\n\n✅TP1:3628\n✅TP2:3633\n\nEnter with proper risk management\nTrade on own risk - I’m not responsible for any money loss - Not financial advice.", "BUY", "XAUUSD", 3614, 3624, 3610, {3628, 3633}},
        {"universal", "BUY LIMITS GOLD @ 3646/3640 AREA\n\nTP 3649\nTP 3653\nTP 3658\nTP OPEN\nSL 3639\n\nHIGH RISK TRADE", "BUY", "XAUUSD", 3640, 3646, 3639, {3649, 3653, 3658}, "LIMIT"},
        {"universal", "GOLD BUY NOW @2346\nTP1: 2350\nTP2: 2355\nTP3: OPEN\nSL: 2338", "BUY", "XAUUSD", 2346, 2346, 2338, {2350, 2355}},
        {"universal", "🔥 XAU/USD BUY 2346 - 2342 🔥\n\n✅ TP 2350\n✅ TP 2355\n✅ TP 2360\n\n❌ SL 2335", "BUY", "XAUUSD", 2342, 2346, 2335, {2350, 2355, 2360}},
        {"universal", "Gold buy zone 2342 - 2338\nStop loss : 2332\nTake profit : 2350 , 2360 , 2370", "BUY", "XAUUSD", 2338, 2342, 2332, {2350, 2360, 2370}},
        {"universal", "SELL GOLD @ 2365.50\nSL 2372.00\nTP1 2360.00\nTP2 2355.00\nTP3 2345.00", "SELL", "XAUUSD", 2365.5, 2365.5, 2372, {2360, 2355, 2345}},
        {"universal", "Gold Sell Now 2358\n\nTP 2355\nTP 2352\nTP 2349\nTP 2340\n\nSL 2366", "SELL", "XAUUSD", 2358, 2358, 2366, {2355, 2352, 2349, 2340}},
        {"universal", "XAUUSD BUY NOW\nEntry: 2341.5\nSL: 2335 (65 pips)\nTP1: 2345 (35 pips)\nTP2: 2350\nTP3: 2360", "BUY", "XAUUSD", 2341.5, 2341.5, 2335, {2345, 2350, 2360}},
        {"universal", "**XAUUSD** | __SELL__ | 2361\nSL | 2368\nTP | 2355", "SELL", "XAUUSD", 2361, 2361, 2368, {2355}},
        {"universal", "#GOLD SELL LIMIT 2370\nSL 2380\nTP 2360", "SELL", "XAUUSD", 2370, 2370, 2380, {2360}, "LIMIT"},
        {"universal", "GOLD BUY STOP 2355\nSL 2345\nTP 2365", "BUY", "XAUUSD", 2355, 2355, 2345, {2365}, "STOP"},
        // forex
        {"universal", "EURUSD BUY @ 1.0850\nSL 1.0820\nTP 1.0880\nTP 1.0920", "BUY", "EURUSD", 1.085, 1.085, 1.082, {1.088, 1.092}},
        {"universal", "GBPJPY SELL LIMIT 191.50\nSL: 192.20\nTP: 190.80 - 190.10", "SELL", "GBPJPY", 191.5, 191.5, 192.2, {190.8, 190.1}, "LIMIT"},
        {"universal", "📉 USDJPY SHORT\nEntry: 151.20 - 151.40\nStop: 151.90\nTargets: 150.80, 150.40, 149.90", "SELL", "USDJPY", 151.2, 151.4, 151.9, {150.8, 150.4, 149.9}},
        {"universal", "AUDUSD buy 0.6550 sl 0.6520 tp 0.6600", "BUY", "AUDUSD", 0.655, 0.655, 0.652, {0.66}},
        {"universal", "EUR/USD LONG 1.0850\nSL 1.0800\nTP 1.0950", "BUY", "EURUSD", 1.085, 1.085, 1.08, {1.095}},
        {"universal", "Pair: GBPUSD\nDirection: SELL\nEntry price: 1.2710\nStop-loss: 1.2760\nTake-profit: 1.2640", "SELL", "GBPUSD", 1.271, 1.271, 1.276, {1.264}},
        // indices and crypto without separators
        {"universal", "US30 SELL 39250\nSL 39350\nTP 39100\nTP 38950", "SELL", "US30", 39250, 39250, 39350, {39100, 38950}},
        {"universal", "#BTC/USDT LONG\nLeverage: 10x\nEntry: 64500 - 65000\nTargets: 66000 - 67000 - 68000\nStop-loss: 63000", "BUY", "BTCUSD", 64500, 65000, 63000, {66000, 67000, 68000}},
        {"universal", "SOLUSDT SHORT 145.5\nSL 150\nTP 140 / 135", "SELL", "SOLUSD", 145.5, 145.5, 150, {140, 135}},
        {"universal", "ETH LONG 20x 3150\nSL 3050\nTP 3250", "BUY", "ETHUSD", 3150, 3150, 3050, {3250}},
        // languages
        {"universal", "XAUUSD ACHAT 2350\nSL 2340\nObjectif 2360", "BUY", "XAUUSD", 2350, 2350, 2340, {2360}},
        {"universal", "GOLD VERKAUFEN 2350\nSTOP LOSS 2360\nZIEL 2340", "SELL", "XAUUSD", 2350, 2350, 2360, {2340}},
        {"universal", "EURUSD COMPRA 1.0850\nSTOP 1.0820\nALVO 1.0900", "BUY", "EURUSD", 1.085, 1.085, 1.082, {1.09}},
        {"universal", "ORO VENDI 2350 SL 2360 TP 2340", "SELL", "XAUUSD", 2350, 2350, 2360, {2340}},
        {"universal", "الذهب شراء 2350\nوقف الخسارة 2340\nالهدف 2360", "BUY", "XAUUSD", 2350, 2350, 2340, {2360}},
        {"universal", "ЗОЛОТО ПРОДАЖА 2350\nСТОП 2360\nТЕЙК 2340", "SELL", "XAUUSD", 2350, 2350, 2360, {2340}},
        // emoji labels
        {"universal_emoji", "#XAUUSD 🔴SELL LIMIT 2370\n🎯2360\n🎯2350\n🛑2380", "SELL", "XAUUSD", 2370, 2370, 2380, {2360, 2350}, "LIMIT"},
        {"universal_emoji", "GOLD BUY 2340\n🎯 2345\n🎯 2350\n⛔ 2332", "BUY", "XAUUSD", 2340, 2340, 2332, {2345, 2350}},
        {"universal_emoji", "EURUSD SELL\n📍 1.0870\n💰 1.0840\n❌ 1.0900", "SELL", "EURUSD", 1.087, 1.087, 1.09, {1.084}},
        {"universal_emoji", "🎯 TP1: 2355\n🎯 TP2: 2360\nGOLD BUY 2350\n🛑 SL: 2340", "BUY", "XAUUSD", 2350, 2350, 2340, {2355, 2360}},
        // comma decimals
        {"universal_comma", "EURUSD KAUFEN 1,0850\nSL 1,0820\nTP 1,0900", "BUY", "EURUSD", 1.085, 1.085, 1.082, {1.09}},
        {"universal_comma", "XAUUSD VENTE 2350,50\nSL 2358,00\nTP 2340,00", "SELL", "XAUUSD", 2350.5, 2350.5, 2358, {2340}},
        // thousands separators
        {"universal_thousands", "NAS100 BUY 18,250 - 18,200\nSL 18,150\nTP 18,350", "BUY", "NAS100", 18200, 18250, 18150, {18350}},
        {"universal_thousands", "ETH/USDT Buy 3,150\nTP 3,250\nSL 3,050", "BUY", "ETHUSD", 3150, 3150, 3050, {3250}},
        {"universal_thousands", "📍 BTCUSDT LONG 20x\nEntry: 65,000\nTP: 66,000 / 67,500\nSL: 63,800", "BUY", "BTCUSD", 65000, 65000, 63800, {66000, 67500}},
        {"universal_thousands", "US30 SELL 39,250.5\nSL 39,350\nTP 39,100", "SELL", "US30", 39250.5, 39250.5, 39350, {39100}},
        // Turkish / Indonesian
        {"turkish_indonesian", "XAUUSD SAT 2350\nZARAR DURDUR 2360\nHEDEF 2340", "SELL", "XAUUSD", 2350, 2350, 2360, {2340}},
        {"turkish_indonesian", "ALTIN AL 2340\nSL 2330\nHEDEF 2350", "BUY", "XAUUSD", 2340, 2340, 2330, {2350}},
        {"turkish_indonesian", "EMAS BELI 2340\nSL 2330\nTP 2350", "BUY", "XAUUSD", 2340, 2340, 2330, {2350}},
        {"turkish_indonesian", "XAUUSD JUAL SEKARANG 2350\nSL 2360\nTP 2340", "SELL", "XAUUSD", 2350, 2350, 2360, {2340}},
        // strict labels
        {"strict_labels", "XAUUSD BUY\nEntry: 2340\nSL: 2330\nTP: 2350", "BUY", "XAUUSD", 2340, 2340, 2330, {2350}},
        // a direction word in running text ("long term success" in a footer) is not a direction
        {"universal", "1. GOLD SELL SETUP\n\nGold Sell Zone 3481 - 3486\n\nSL : 3491\n\nTP1 : 3476\nTP2 : 3471\nTP3 : 3466\nTP4 : Hold\n\n🔑 Use suitable lot sizes based on your capital. Money management is key to long term success", "SELL", "XAUUSD", 3481, 3486, 3491, {3476, 3471, 3466}},
        {"strict_labels", "1. GOLD SELL SETUP\n\nGold Sell Zone 3481 - 3486\n\nSL : 3491\n\nTP1 : 3476\nTP2 : 3471\nTP3 : 3466\nTP4 : Hold\n\n🔑 Use suitable lot sizes based on your capital. Money management is key to long term success", "SELL", "XAUUSD", 3481, 3486, 3491, {3476, 3471, 3466}},
        {"universal", "1. GOLD BUY SETUP\n\nGold Buy Zone 3476 - 3471\n\nSL : 3466\n\nTP1 : 3481\nTP2 : 3486\nTP3 : 3491\nTP4 : Hold\n\n🔑 Use suitable lot sizes based on your capital. Money management is key to long term success", "BUY", "XAUUSD", 3471, 3476, 3466, {3481, 3486, 3491}},
        {"universal", "XAUUSD SELL 3481\nSL 3491\nTP 3476\nBuy the dip, sell the news: discipline wins", "SELL", "XAUUSD", 3481, 3481, 3491, {3476}},
        {"universal", "XAUUSD\nSELL SETUP\nEntry: 3481\nSL: 3491\nTP: 3476", "SELL", "XAUUSD", 3481, 3481, 3491, {3476}},
        {"universal", "Sell gold\nEntry 3481\nSL 3491\nTP 3476", "SELL", "XAUUSD", 3481, 3481, 3491, {3476}},
        // layouts from real channels (prices changed): "FROM", a breakeven tip under the signal, styled letters, "TP4 #Open"
        {"universal", "XAUUSD BUY NOW FROM 4140/4137\nTP1 4144\nTP2 4148\nTP3 4152 OPEN TP\nSL : 4130\nAfter 40 Pips Profit Set Breakeven for a risk-free Trade", "BUY", "XAUUSD", 4137, 4140, 4130, {4144, 4148, 4152}},
        {"universal", "GOLD SELL NOW FROM 4165\nTP 4160\nTP 4155\nSL 4172", "SELL", "XAUUSD", 4165, 4165, 4172, {4160, 4155}},
        {"universal", "📊 𝖷𝖠𝖴𝖴𝖲𝖣 SELL NOW@4124/4127\n📊𝖳𝖯1💯@ 4120\n📊𝖳𝖯2💯 @ 4116\n📊TP3💯 @ 4112\n𝖲𝖫 4134❌", "SELL", "XAUUSD", 4124, 4127, 4134, {4120, 4116, 4112}},
        {"universal", "𝐗𝐀𝐔𝐔𝐒𝐃 𝐁𝐔𝐘 𝟒𝟏𝟎𝟎\n𝐒𝐋 𝟒𝟎𝟗𝟎\n𝐓𝐏 𝟒𝟏𝟏𝟎", "BUY", "XAUUSD", 4100, 4100, 4090, {4110}},
        {"universal", "#XAU/Gold Sell at 4170/4173\nTP¹ 4160\nTP² 4150\nTP³ 4140\nTP⁴ #Open\nSTOP LOSS : 4182", "SELL", "XAUUSD", 4170, 4173, 4182, {4160, 4150, 4140}},
        {"universal", "XAUUSD SELL 4170/4173\nTP1 4160\nTP2 4150\nTP3 (open)\nSL 4182", "SELL", "XAUUSD", 4170, 4173, 4182, {4160, 4150}},
        // must stay review: unsure about a required field
        {"universal", "GOLD BUY 2350\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},                       // no SL
        {"universal", "GOLD BUY NOW\nSL 2340\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},              // NOW without an entry price
        {"turkish_indonesian", "XAUUSD JUAL SEKARANG\nSL 2360\nTP 2340", nullptr, nullptr, 0, 0, 0, {}},
        {"universal", "GOLD BUY 2350\nSL: soon\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},            // SL still to come
        {"universal", "We are entering BUY GOLD\nEnter <3765-3755>\nTake profit 1:3769", nullptr, nullptr, 0, 0, 0, {}},  // a bracketed entry, no SL
        {"universal", "XAUUSD SELL 3481\nSL 3491\nTP 3476\nLong term target 3400", nullptr, nullptr, 0, 0, 0, {}},  // a line with a price still counts: conflict
        {"universal", "GOLD SELL 3481 SL 3491 TP 3476 or long gold 3470 SL 3460 TP 3490", nullptr, nullptr, 0, 0, 0, {}},  // a real conflict
        {"universal", "BUY 2350\nSL 2340\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},                   // no symbol
        {"universal", "XAUUSD BUY 2350 SL 50 pips TP 100 pips", nullptr, nullptr, 0, 0, 0, {}},       // SL in pips, not a price
        {"universal", "XAUUSD BUY 4000-3995\nSL 30 pips\nTP 4010", nullptr, nullptr, 0, 0, 0, {}},  // SL in pips with a real TP
        {"universal", "XAUUSD BUY 4000\nSL 30\nTP 4010", nullptr, nullptr, 0, 0, 0, {}},            // a stop that far from the entry is a distance
        {"universal", "XAUUSD SELL 4000\nSL 4010\nTP 40", nullptr, nullptr, 0, 0, 0, {}},           // so is a target
        {"universal", "XAUUSD BUY 2350 2346 2342\nSL 2335\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},  // three entries
        {"universal", "XAUUSD BUY 2350\nSL 2360\nTP 2370", nullptr, nullptr, 0, 0, 0, {}},            // SL on the wrong side
        {"universal", "NAS100 BUY 18,250\nSL 18,150\nTP 18,350", nullptr, nullptr, 0, 0, 0, {}},       // thousands: only its own format guesses
        {"universal", "XAUUSD BUY 2350 / EURUSD SELL 1.0850\nSL 2340\nTP 2360", nullptr, nullptr, 0, 0, 0, {}},  // two setups
    };
    return v;
}

// Results, updates and chatter: never a signal, whatever the format.
const std::vector<const char*>& nonSignals() {
    static const std::vector<const char*> v{
        "TP1 reached ✅✅",
        "Gold TP2 HIT 🔥 +80 pips",
        "XAUUSD BUY trade closed +50 pips ✅",
        "Close all gold trades now",
        "Move SL to entry on gold",
        "SL hit on EURUSD ❌ -30 pips, next one will be better",
        "🎯 Target 1 done! 🎯 Target 2 done!",
        "Gold running +120 pips 💰💰",
        "Weekly results: 18 wins, 4 losses, +1,240 pips",
        "Who is ready for NFP today? Gold could buy or sell hard",
        "Good morning traders! Market opens in 30 minutes.",
        "Cancel the gold buy limit",
        "🛑 Stop loss hit at 2340",
        "Join our VIP: https://t.me/example 50% off today",
        "TP 2355 ✅ TP 2360 ✅ TP 2365 ✅",
        "Señal exitosa ✅\nPainX 400\nTP 2 listo \n@ 84132",
        "GainX 1200 En Ganancia! 🔥🔥",
        // the limit above has filled: the channel repeats its levels, but it is the same trade
        "📉 [Live Trade] US30 - Bearish - We look to Sell at 49400\n\n▪ Preferred trade is to sell into rallies.\n\n🔔 Update 1: The move to 49400 triggered our short trade\n\nConfidence: ⭐⭐⭐\n⛔ Stop: 50200\n🎯 Target 1: 47300\n🎯 Target 2: 46500\n⌛ Expires: 2026-12-18 21:00 (GMT+00:00)\nAll trading involves risk.\nMarket Chart",
        "🔔 Update 1: The move to 3710.5 triggered our short trade\nXAUUSD SELL 3710.5\nSL 3741.5\nTP 3618.5",
        "📉 [متاجرة حية] US30 - هابط - نتطلع إلى البيع عند مستوى 48600.\n🔔 تحديث 1: أكدّت الحركة السعرية نحو مستوى 48600 على توصياتنا بشأن القيام بالبيع.\nنسبة الثقة: ⭐⭐⭐\n⛔ وقف الخسارة: 49100\n🎯 المستهدف السعري 1: 47400\n🎯 المستهدف السعري 2: 46500\n⌛ تنتهي في: 2026-12-18 12:00 (GMT+00:00)",
        "",
    };
    return v;
}

std::map<std::string, std::shared_ptr<const CompiledTemplate>>& formats() {
    static std::map<std::string, std::shared_ptr<const CompiledTemplate>> m = [] {
        std::map<std::string, std::shared_ptr<const CompiledTemplate>> out;
        for (auto& t : builtinTemplates()) out[t.id] = CompiledTemplate::compile(t).value();
        return out;
    }();
    return m;
}

bool near(double a, double b) { return std::abs(a - b) < 1e-9 * std::max(1.0, std::abs(a)); }

// empty when the signal reads exactly what the case says; else what differs
std::string differences(const Case& c, const Signal& s) {
    std::string why;
    if (toString(*s.side) != std::string(c.side)) why += " side " + std::string(toString(*s.side));
    if (s.symbol != c.symbol) why += " symbol " + s.symbol;
    if (c.entryLow == 0 ? s.entry.has_value() && !s.marketIntent : (!s.entry || !near(s.entry->low, c.entryLow) || !near(s.entry->high, c.entryHigh)))
        why += " entry " + (s.entry ? std::to_string(s.entry->low) + "-" + std::to_string(s.entry->high) : std::string("none"));
    if (!s.stopLoss || !near(*s.stopLoss, c.sl)) why += " sl " + (s.stopLoss ? std::to_string(*s.stopLoss) : std::string("none"));
    bool tpsOk = s.targets.size() == c.tps.size();
    for (std::size_t k = 0; tpsOk && k < c.tps.size(); ++k) tpsOk = near(s.targets[k].price, c.tps[k]);
    if (!tpsOk) {
        why += " tps";
        for (auto& t : s.targets) why += " " + std::to_string(t.price);
    }
    if (c.kind && !(s.explicitKind && toString(s.orderKind) == std::string(c.kind))) why += " kind " + std::string(toString(s.orderKind));
    return why;
}

// the same message as channels really post it: other spacing, line breaks, case, emojis and bold
std::vector<std::string> variants(const std::string& text) {
    auto replaceAll = [](std::string s, const std::string& from, const std::string& to) {
        for (std::size_t p = 0; (p = s.find(from, p)) != std::string::npos; p += to.size()) s.replace(p, from.size(), to);
        return s;
    };
    std::string lower = text;
    for (auto& ch : lower)
        if (ch >= 'A' && ch <= 'Z') ch = static_cast<char>(ch - 'A' + 'a');
    const auto nl = text.find('\n');
    const std::string firstLine = text.substr(0, nl), rest = nl == std::string::npos ? "" : text.substr(nl);
    return {replaceAll(text, "\n", "\r\n"),       replaceAll(text, "\n", "\n\n"),   replaceAll(text, " ", "  "),
            "  " + replaceAll(text, "\n", " \n  ") + "  ", lower,                     firstLine + " \xF0\x9F\x94\xA5" + rest,
            "**" + firstLine + "**" + rest,              "\xE2\x9C\x85 " + text};
}

}  // namespace

TEST(shipped_formats_read_the_case_corpus) {
    int failures = 0;
    for (auto& c : cases()) {
        auto it = formats().find(c.format);
        CHECK(it != formats().end());
        if (it == formats().end()) continue;
        ParseContext ctx;
        Signal s = parseWithTemplate(c.text, *it->second, ctx);
        std::string why;
        if (!c.side) {
            if (outcomeOf(s) == "signal") why = "read as a signal but must not be";
        } else if (outcomeOf(s) != "signal") {
            why = std::string("not a signal: ") + toString(s.status) + (s.diagnostics.empty() ? "" : " - " + s.diagnostics.back());
        } else {
            why = differences(c, s);
        }
        if (!why.empty()) {
            ++failures;
            std::printf("    [%s] %s\n      -> %s\n", c.format, c.text, why.c_str());
        }
    }
    CHECK_EQ(failures, 0);
}

// Changing how a message looks may make it unreadable (then it goes to review), never a different trade.
TEST(shipped_formats_never_read_a_changed_message_as_a_different_trade) {
    int failures = 0, checked = 0;
    for (auto& c : cases()) {
        auto it = formats().find(c.format);
        if (it == formats().end()) continue;
        for (auto& v : variants(c.text)) {
            ParseContext ctx;
            Signal s = parseWithTemplate(v, *it->second, ctx);
            ++checked;
            if (outcomeOf(s) != "signal") continue;  // unsure = review: allowed
            const std::string why = c.side ? differences(c, s) : std::string(" read as a signal but must not be");
            if (!why.empty()) {
                ++failures;
                std::printf("    [%s] %s\n      -> %s\n", c.format, v.c_str(), why.c_str());
            }
        }
    }
    for (auto& [id, f] : formats())
        for (auto* text : nonSignals())
            for (auto& v : variants(text)) {
                ParseContext ctx;
                ++checked;
                if (outcomeOf(parseWithTemplate(v, *f, ctx)) == "signal") {
                    ++failures;
                    std::printf("    [%s] read as a signal: %s\n", id.c_str(), v.c_str());
                }
            }
    CHECK(checked > 500);
    CHECK_EQ(failures, 0);
}

TEST(shipped_formats_never_read_results_or_chatter_as_signals) {
    int failures = 0;
    for (auto& [id, f] : formats())
        for (auto* text : nonSignals()) {
            ParseContext ctx;
            if (outcomeOf(parseWithTemplate(text, *f, ctx)) == "signal") {
                ++failures;
                std::printf("    [%s] read as a signal: %s\n", id.c_str(), text);
            }
        }
    CHECK_EQ(failures, 0);
}

TEST(shipped_formats_pass_the_negative_corpus_and_detection_picks_the_right_one) {
    for (auto& [id, f] : formats()) {
        auto suite = runFixtures(TemplateSignalParser(f), sharedNegativeCorpus());
        for (auto& r : suite.results)
            for (auto& d : r.differences) std::printf("    [%s] %s: %s\n", id.c_str(), r.id.c_str(), d.c_str());
        CHECK(suite.allPassed());
    }
    // a channel's own samples rank the format that reads them first
    std::vector<NamedParser> all;
    for (auto& [id, f] : formats()) all.push_back({id, std::make_shared<TemplateSignalParser>(f)});
    for (const char* id : {"universal_emoji", "universal_comma", "universal_thousands", "turkish_indonesian"}) {
        std::vector<std::string> samples;
        for (auto& c : cases())
            if (std::string(c.format) == id && c.side) samples.push_back(c.text);
        auto ranked = detectFormat(all, samples);
        CHECK_EQ(ranked[0].signals, static_cast<int>(samples.size()));
        // the dedicated format reads every one of them (others may tie, never beat it)
        bool topHasIt = false;
        for (auto& r : ranked)
            if (r.parserId == id) topHasIt = r.signals == ranked[0].signals;
        CHECK(topHasIt);
    }
}

TEST(emoji_labels_keep_evidence_on_the_original_text) {
    ParseContext ctx;
    const std::string text = "GOLD BUY 2340\n🎯 2345\n⛔ 2332";
    Signal s = parseWithTemplate(text, *formats()["universal_emoji"], ctx);
    CHECK_EQ(outcomeOf(s), std::string("signal"));
    for (auto& e : s.evidence)
        if (e.field == "sl") CHECK_EQ(text.substr(e.span.begin, e.span.end - e.span.begin), std::string("2332"));
    auto bad = ParserTemplate::fromJson({{"id", "x"}, {"emojiLabels", {{"ab", "TP"}}}});
    CHECK(!bad);  // keys must be one emoji
}
