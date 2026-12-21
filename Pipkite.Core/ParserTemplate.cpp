#include "ParserTemplate.h"

#include <algorithm>
#include <set>

#include "Text.h"

namespace sr {

using nlohmann::json;

json ParserTemplate::toJson() const {
    json j;
    j["schemaVersion"] = schemaVersion;
    j["id"] = id;
    j["version"] = version;
    j["name"] = name;
    j["description"] = description;
    j["keywords"] = {{"buy", buyWords}, {"sell", sellWords}, {"limit", limitWords}, {"stop", stopWords}, {"now", nowWords}};
    j["labels"] = {{"entry", entryLabels}, {"sl", slLabels}, {"tp", tpLabels}, {"lot", lotLabels}, {"reference", referenceLabels}, {"expiry", expiryLabels}};
    j["commentary"] = commentaryWords;
    j["management"] = managementPhrases;
    if (!updatePhrases.empty()) j["updates"] = updatePhrases;  // older formats have none: their JSON stays as it was
    j["symbolAliases"] = symbolAliases;
    j["recognizeCurrencyPairs"] = recognizeCurrencyPairs;
    j["numberFormat"] = numberFormat == NumberFormat::DotDecimal ? "dot_decimal" : "comma_decimal";
    j["allowThousandsSeparator"] = allowThousandsSeparator;
    j["allowGluedTokens"] = allowGluedTokens;
    j["requireStopLoss"] = requireStopLoss;
    j["requireTakeProfit"] = requireTakeProfit;
    j["maxTargets"] = maxTargets;
    j["conflictBehavior"] = conflictBehavior;
    json rules = json::array();
    for (auto& r : advancedRules) rules.push_back({{"field", r.field}, {"pattern", r.pattern}});
    j["advancedRules"] = rules;
    if (!emojiLabels.empty()) j["emojiLabels"] = emojiLabels;  // omitted when unused, so older files stay identical
    return j;
}

namespace {

template <typename T>
void readIf(const json& j, const char* key, T& out) {
    if (j.contains(key) && !j[key].is_null()) out = j[key].get<T>();
}

}  // namespace

Result<ParserTemplate> ParserTemplate::fromJson(const json& j) {
    try {
        ParserTemplate t;
        readIf(j, "schemaVersion", t.schemaVersion);
        if (t.schemaVersion != 1) return Error{"schema_unsupported", "Parser template schema version " + std::to_string(t.schemaVersion) + " is not supported by Pipkite 1.0; migrate the template first."};
        readIf(j, "id", t.id);
        readIf(j, "version", t.version);
        readIf(j, "name", t.name);
        readIf(j, "description", t.description);
        if (j.contains("keywords")) {
            auto& k = j["keywords"];
            readIf(k, "buy", t.buyWords);
            readIf(k, "sell", t.sellWords);
            readIf(k, "limit", t.limitWords);
            readIf(k, "stop", t.stopWords);
            readIf(k, "now", t.nowWords);
        }
        if (j.contains("labels")) {
            auto& l = j["labels"];
            readIf(l, "entry", t.entryLabels);
            readIf(l, "sl", t.slLabels);
            readIf(l, "tp", t.tpLabels);
            readIf(l, "lot", t.lotLabels);
            readIf(l, "reference", t.referenceLabels);
            readIf(l, "expiry", t.expiryLabels);
        }
        readIf(j, "commentary", t.commentaryWords);
        readIf(j, "management", t.managementPhrases);
        readIf(j, "updates", t.updatePhrases);
        readIf(j, "symbolAliases", t.symbolAliases);
        readIf(j, "recognizeCurrencyPairs", t.recognizeCurrencyPairs);
        std::string nf = "dot_decimal";
        readIf(j, "numberFormat", nf);
        if (nf == "dot_decimal") t.numberFormat = NumberFormat::DotDecimal;
        else if (nf == "comma_decimal") t.numberFormat = NumberFormat::CommaDecimal;
        else return Error{"template_invalid", "numberFormat must be dot_decimal or comma_decimal"};
        readIf(j, "allowThousandsSeparator", t.allowThousandsSeparator);
        readIf(j, "allowGluedTokens", t.allowGluedTokens);
        readIf(j, "requireStopLoss", t.requireStopLoss);
        readIf(j, "requireTakeProfit", t.requireTakeProfit);
        readIf(j, "maxTargets", t.maxTargets);
        readIf(j, "conflictBehavior", t.conflictBehavior);
        readIf(j, "emojiLabels", t.emojiLabels);
        if (j.contains("advancedRules")) {
            for (auto& r : j["advancedRules"]) t.advancedRules.push_back({r.value("field", ""), r.value("pattern", "")});
        }
        auto v = t.validate();
        if (!v) return v.error();
        return t;
    } catch (const std::exception& e) {
        return Error{"template_invalid", std::string("Template JSON is malformed: ") + e.what()};
    }
}

Status ParserTemplate::validate() const {
    if (id.empty() || id.size() > 64) return failStatus("template_invalid", "Template id must be 1-64 characters");
    for (char c : id)
        if (!((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_' || c == '-' || c == '.'))
            return failStatus("template_invalid", "Template id may contain only lowercase letters, digits, '_', '-' and '.'");
    if (version.empty()) return failStatus("template_invalid", "Template version is required");
    if (buyWords.empty() || sellWords.empty()) return failStatus("template_invalid", "BUY and SELL keyword lists cannot be empty");
    if (slLabels.empty() && requireStopLoss) return failStatus("template_invalid", "Stop-loss labels are required when SL is mandatory");
    if (tpLabels.empty() && requireTakeProfit) return failStatus("template_invalid", "Take-profit labels are required when TP is mandatory");
    if (maxTargets < 1 || maxTargets > 20) return failStatus("template_invalid", "maxTargets must be between 1 and 20");
    if (conflictBehavior != "review") return failStatus("template_invalid", "conflictBehavior must be 'review' in V1");
    // Keyword lists must not overlap between BUY and SELL, or direction becomes nondeterministic.
    std::set<std::string> buys;
    for (auto& w : buyWords) buys.insert(toUpperAscii(w));
    for (auto& w : sellWords)
        if (buys.count(toUpperAscii(w))) return failStatus("template_invalid", "Keyword '" + w + "' is listed as both BUY and SELL");
    static const std::set<std::string> fields{"symbol", "side", "entry", "sl", "tp", "lot"};
    for (auto& r : advancedRules) {
        if (!fields.count(r.field)) return failStatus("template_invalid", "Advanced rule field '" + r.field + "' is not supported");
        auto re = BoundedRegex::compile(r.pattern);
        if (!re) return failStatus("template_invalid", "Advanced rule for '" + r.field + "': " + re.error().message);
        if (re.value()->groupCount() < 1) return failStatus("template_invalid", "Advanced rule for '" + r.field + "' needs a capture group ( ) around the value");
    }
    for (auto& [k, v] : symbolAliases)
        if (k.empty() || v.empty()) return failStatus("template_invalid", "Symbol aliases cannot be empty");
    for (auto& [k, label] : emojiLabels) {
        std::size_t i = 0;
        const bool oneSymbol = isValidUtf8(k) && !k.empty() && decodeUtf8(k, i) >= 0x80 && i == k.size();
        if (!oneSymbol) return failStatus("template_invalid", "Emoji label '" + k + "' must be a single emoji or symbol");
        if (label.empty() || label.size() > 32) return failStatus("template_invalid", "Emoji label for '" + k + "' needs a label word (1-32 characters)");
    }
    return okStatus();
}

namespace {

std::vector<std::vector<std::string>> compilePhrases(const std::vector<std::string>& phrases) {
    std::vector<std::vector<std::string>> out;
    for (auto& p : phrases) {
        auto toks = phraseTokens(p);
        if (!toks.empty()) out.push_back(std::move(toks));
    }
    // Longest phrases first so "STOP LOSS" wins over "STOP" deterministically.
    std::stable_sort(out.begin(), out.end(), [](auto& a, auto& b) { return a.size() > b.size(); });
    return out;
}

}  // namespace

Result<std::shared_ptr<const CompiledTemplate>> CompiledTemplate::compile(const ParserTemplate& t) {
    auto v = t.validate();
    if (!v) return v.error();
    auto c = std::make_shared<CompiledTemplate>();
    c->source = t;
    c->buy = compilePhrases(t.buyWords);
    c->sell = compilePhrases(t.sellWords);
    c->limit = compilePhrases(t.limitWords);
    c->stop = compilePhrases(t.stopWords);
    c->now = compilePhrases(t.nowWords);
    c->entry = compilePhrases(t.entryLabels);
    c->sl = compilePhrases(t.slLabels);
    c->tp = compilePhrases(t.tpLabels);
    c->lot = compilePhrases(t.lotLabels);
    c->ref = compilePhrases(t.referenceLabels);
    c->expiry = compilePhrases(t.expiryLabels);
    c->management = compilePhrases(t.managementPhrases);
    c->updates = compilePhrases(t.updatePhrases);
    for (auto& w : t.commentaryWords) {
        auto toks = phraseTokens(w);
        if (toks.size() == 1) c->commentary.push_back(toks[0]);
    }
    for (auto& [k, val] : t.symbolAliases) {
        std::string key;
        for (auto& tok : phraseTokens(k)) key += tok;
        c->aliases[key] = toUpperAscii(val);
    }
    for (auto& [k, label] : t.emojiLabels) {
        std::size_t i = 0;
        c->emoji[decodeUtf8(k, i)] = toUpperAscii(label);
    }
    for (auto& r : t.advancedRules) {
        auto re = BoundedRegex::compile(r.pattern);
        if (!re) return re.error();
        c->rules.push_back({r.field, re.value()});
    }
    return std::shared_ptr<const CompiledTemplate>(c);
}

ParserTemplate starterGoldTemplate() {
    ParserTemplate t;
    t.id = "gold_provider_v1";
    t.version = "1.0.0";
    t.name = "Gold provider (starter)";
    t.description = "Common XAUUSD layouts: '#GOLD BUY 4300 4295', 'GOLD SELL NOW' with Entry range, numbered TP lines, SL line.";
    t.allowGluedTokens = true;
    return t;
}

ParserTemplate starterForexTemplate() {
    ParserTemplate t;
    t.id = "forex_generic_v1";
    t.version = "1.0.0";
    t.name = "Forex pairs (starter)";
    t.description = "EURUSD-style pairs with Entry/SL/TP labels. Glued tokens disabled.";
    t.allowGluedTokens = false;
    return t;
}

ParserTemplate starterStrictTemplate() {
    ParserTemplate t;
    t.id = "strict_v1";
    t.version = "1.0.0";
    t.name = "Strict labels";
    t.description = "Requires explicit labels; rejects glued tokens and market words.";
    t.allowGluedTokens = false;
    t.nowWords.clear();
    return t;
}

ParserTemplate universalTemplate() {
    ParserTemplate t;
    t.id = "universal";
    // bump when this or the way the parser reads changes: a new version makes each channel wait for the user's OK
    // 1.1.0: running-text Buy/Sell words ignored, BUY NOW without a price is not a setup; SL in pips, a stop or target far
    // from the entry and "TP4 #open" are never read as prices; styled letters, "SELL FROM 3965", result posts, @mentions,
    // "Hold BUY" is trade management
    // 1.2.0: a take profit inside the entry zone is read (the planner uses only targets beyond the price paid)
    // 1.3.0: a short second entry price is read ("3630/25" is 3625-3630, "3630-34" is 3630-3634)
    // 1.4.0: a price alone on the line under the direction is its entry ("XAUUSD BUY (ZONE)" / "3624-3614"); "BUY LIMITS"
    // 1.5.0: an entry in brackets after its label is read ("Enter <3765-3755>")
    // 1.6.0: Spanish "por mercado" is a market word; "PainX 400" / "GainX 1200" are symbols; a market signal with no
    // entry price is marked so the opt-in "enter at market" setting can trade it; "Market Chart" is not a market word;
    // "Live Trade" / "triggered our" posts report a trade already placed; a date or time after "Expires" is not minutes;
    // a limit word just before the direction ("LIMIT SELL", Arabic "أمر حد البيع") makes a limit order
    t.version = "1.6.0";
    t.name = "Universal (built in)";
    t.description = "Reads common signal layouts in any channel: GOLD/XAUUSD, BUY/LONG, entry ranges, SL, numbered TPs, emojis.";
    t.allowGluedTokens = true;  // "SELL4295" is common; the shared negative corpus still has to pass
    for (const char* w : {"ENTRY POINT", "ENTRY AREA", "BUY ZONE", "SELL ZONE"}) t.entryLabels.push_back(w);
    for (const char* w : {"TGT", "TAKE-PROFIT", "TARGETS", "PROFIT TARGET"}) t.tpLabels.push_back(w);
    for (const char* w : {"STOP-LOSS", "SL PRICE", "STOP"}) t.slLabels.push_back(w);  // "BUY STOP 2350" stays a stop order
    // only without an entry price: "Hold BUY" manages an open trade, "BUY 4000 ... hold for TP2" is still a signal
    for (const char* w : {"CLOSED", "CLOSE TRADE", "TRADE CLOSED", "EXIT NOW", "BOOK PROFIT", "TAKE PARTIAL", "HOLD"}) t.managementPhrases.push_back(w);
    // "[Live Trade] ... The move to 49470 triggered our short trade"; Arabic "[متاجرة حية]" is [Live Trade]
    t.updatePhrases = {"LIVE TRADE", "TRIGGERED OUR", "متاجرة حية"};
    for (auto [alias, canon] : std::initializer_list<std::pair<const char*, const char*>>{
             {"XAU", "XAUUSD"}, {"XAG", "XAGUSD"}, {"OIL", "USOIL"}, {"CRUDE", "USOIL"}, {"XTIUSD", "USOIL"}, {"XBRUSD", "UKOIL"},
             {"US100", "NAS100"}, {"USTEC", "NAS100"}, {"NAS", "NAS100"}, {"NDX", "NAS100"}, {"DJ30", "US30"}, {"DJI", "US30"},
             {"US500", "US500"}, {"SPX", "US500"}, {"SPX500", "US500"}, {"SP500", "US500"}, {"GER40", "GER40"}, {"DE40", "GER40"}, {"DAX", "GER40"},
             {"GER30", "GER40"}, {"UK100", "UK100"}, {"FTSE", "UK100"}, {"JP225", "JP225"}, {"NIKKEI", "JP225"},
             {"BITCOIN", "BTCUSD"}, {"BTCUSDT", "BTCUSD"}, {"ETH", "ETHUSD"}, {"ETHUSD", "ETHUSD"}, {"ETHUSDT", "ETHUSD"}, {"ETHEREUM", "ETHUSD"}})
        t.symbolAliases[alias] = canon;
    // crypto: BTC, BTCUSD, BTCUSDT (also BTC/USDT) -> BTCUSD
    for (const char* coin : {"SOL", "XRP", "BNB", "DOGE", "ADA", "AVAX", "LTC", "DOT", "LINK", "TRX", "TON", "SHIB", "PEPE", "SUI"}) {
        const std::string c = coin;
        t.symbolAliases[c] = c + "USD";
        t.symbolAliases[c + "USD"] = c + "USD";
        t.symbolAliases[c + "USDT"] = c + "USD";
    }
    // synthetic indices named with a spaced number: "PainX 400" is one symbol, its 400 never a price
    for (const char* name : {"PainX", "GainX"})
        for (const char* n : {"400", "600", "800", "999", "1200"}) t.symbolAliases[std::string(name) + " " + n] = std::string(name) + " " + n;
    applyArabicPreset(t);
    applyRussianPreset(t);
    applySpanishPreset(t);
    applyEuropeanPreset(t);
    for (const char* w : {"خرید"}) t.buyWords.push_back(w);  // Persian
    for (const char* w : {"فروش"}) t.sellWords.push_back(w);
    for (const char* w : {"حد ضرر"}) t.slLabels.push_back(w);
    for (const char* w : {"حد سود"}) t.tpLabels.push_back(w);
    return t;
}

std::vector<ParserTemplate> builtinTemplates() {
    std::vector<ParserTemplate> out{universalTemplate()};
    {
        ParserTemplate t = universalTemplate();
        t.id = "universal_emoji";
        t.name = "Emoji labels (🎯 TP, 🛑 SL)";
        t.description = "Channels that mark levels with emojis instead of words: 🎯 / 💰 for take profit, 🛑 ⛔ ❌ 🚫 for stop loss, 📍 for entry.";
        t.emojiLabels = {{"🎯", "TP"}, {"💰", "TP"}, {"🛑", "SL"}, {"⛔", "SL"}, {"❌", "SL"}, {"🚫", "SL"}, {"📍", "ENTRY"}};
        out.push_back(t);
    }
    {
        ParserTemplate t = universalTemplate();
        t.id = "universal_comma";
        t.name = "Comma decimals (1,0850)";
        t.description = "Prices written with a decimal comma, as in much of Europe and Latin America: EURUSD KAUFEN 1,0850.";
        t.numberFormat = NumberFormat::CommaDecimal;
        out.push_back(t);
    }
    {
        ParserTemplate t = universalTemplate();
        t.id = "universal_thousands";
        t.name = "Thousands separators (18,250 / 65,000)";
        t.description = "Indices and crypto with a comma between thousands: NAS100 BUY 18,250.50, BTC LONG 65,000.";
        t.allowThousandsSeparator = true;
        out.push_back(t);
    }
    {
        ParserTemplate t = universalTemplate();
        t.id = "turkish_indonesian";
        t.name = "Turkish & Indonesian";
        t.description = "AL / SAT, HEDEF, ZARAR DURDUR (Turkish) and BELI / JUAL (Indonesian), plus the English words.";
        for (const char* w : {"AL", "ALIŞ", "ALIS", "BELI"}) t.buyWords.push_back(w);
        for (const char* w : {"SAT", "SATIŞ", "SATIS", "JUAL"}) t.sellWords.push_back(w);
        for (const char* w : {"HEDEF", "KAR AL"}) t.tpLabels.push_back(w);
        for (const char* w : {"ZARAR DURDUR", "STOP ZARAR"}) t.slLabels.push_back(w);
        for (const char* w : {"GIRIŞ", "GIRIS", "GİRİŞ", "MASUK"}) t.entryLabels.push_back(w);
        for (const char* w : {"ŞIMDI", "SIMDI", "SEKARANG"}) t.nowWords.push_back(w);
        t.symbolAliases["ALTIN"] = "XAUUSD";
        t.symbolAliases["EMAS"] = "XAUUSD";
        out.push_back(t);
    }
    {
        ParserTemplate t = starterStrictTemplate();
        t.id = "strict_labels";
        t.version = "1.6.0";  // 1.6.0: "Live Trade" / "triggered our" posts and dates after "Expires" as in universal 1.6.0
        t.updatePhrases = universalTemplate().updatePhrases;
        t.name = "Strict labels only";
        t.description = "The careful choice: needs Entry/SL/TP written as labels, no market words, no glued numbers. Reads less, guesses nothing.";
        out.push_back(t);
    }
    return out;
}

void applyEuropeanPreset(ParserTemplate& t) {
    // French, German, Italian, Portuguese (Spanish has its own preset)
    for (const char* w : {"ACHAT", "ACHETER", "KAUFEN", "KAUF", "ACQUISTO", "COMPRAR"}) t.buyWords.push_back(w);
    for (const char* w : {"VENTE", "VENDRE", "VERKAUFEN", "VERKAUF", "VENDI", "VENDITA", "VENDA"}) t.sellWords.push_back(w);
    for (const char* w : {"OBJECTIF", "ZIEL", "KURSZIEL", "OBIETTIVO", "ALVO"}) t.tpLabels.push_back(w);
    for (const char* w : {"VERLUSTBEGRENZUNG", "STOPP"}) t.slLabels.push_back(w);
    for (const char* w : {"ENTREE", "ENTRÉE", "Entrée", "EINSTIEG", "ENTRATA"}) t.entryLabels.push_back(w);
    for (const char* w : {"MAINTENANT", "JETZT", "ADESSO", "AGORA", "AHORA"}) t.nowWords.push_back(w);
}

void applyArabicPreset(ParserTemplate& t) {
    for (const char* w : {"شراء", "اشتري", "الشراء"}) t.buyWords.push_back(w);
    for (const char* w : {"بيع", "بع", "البيع"}) t.sellWords.push_back(w);
    for (const char* w : {"أمر حد"}) t.limitWords.push_back(w);  // "[أمر حد البيع]" is [Sell Limit]: written before the direction
    for (const char* w : {"وقف الخسارة", "وقف"}) t.slLabels.push_back(w);
    for (const char* w : {"الهدف", "هدف", "جني الربح", "المستهدف السعري"}) t.tpLabels.push_back(w);
    for (const char* w : {"دخول", "سعر الدخول", "عند مستوى"}) t.entryLabels.push_back(w);
    for (const char* w : {"تنتهي في"}) t.expiryLabels.push_back(w);
    t.symbolAliases["الذهب"] = "XAUUSD";
    t.symbolAliases["ذهب"] = "XAUUSD";
}

void applyRussianPreset(ParserTemplate& t) {
    for (const char* w : {"ПОКУПКА", "Покупка", "покупка", "КУПИТЬ", "Купить"}) t.buyWords.push_back(w);
    for (const char* w : {"ПРОДАЖА", "Продажа", "продажа", "ПРОДАТЬ", "Продать"}) t.sellWords.push_back(w);
    for (const char* w : {"СТОП", "Стоп", "стоп"}) t.slLabels.push_back(w);
    for (const char* w : {"ТЕЙК", "Тейк", "тейк", "ЦЕЛЬ", "Цель"}) t.tpLabels.push_back(w);
    for (const char* w : {"ВХОД", "Вход", "вход"}) t.entryLabels.push_back(w);
    t.symbolAliases["ЗОЛОТО"] = "XAUUSD";
    t.symbolAliases["Золото"] = "XAUUSD";
}

void applySpanishPreset(ParserTemplate& t) {
    for (const char* w : {"COMPRA", "COMPRAR"}) t.buyWords.push_back(w);
    for (const char* w : {"VENTA", "VENDER"}) t.sellWords.push_back(w);
    for (const char* w : {"ENTRADA"}) t.entryLabels.push_back(w);
    for (const char* w : {"OBJETIVO"}) t.tpLabels.push_back(w);
    for (const char* w : {"POR MERCADO", "A MERCADO", "A PRECIO DE MERCADO"}) t.nowWords.push_back(w);
    t.symbolAliases["ORO"] = "XAUUSD";
}

}  // namespace sr
