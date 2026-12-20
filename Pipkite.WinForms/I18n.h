#pragma once
// The UI's language. Each language is one table in Lang/, keyed by the English text exactly as the code writes it.
// A missing entry shows the English text, so a new string never breaks a screen; tools/check-ui-translations.py
// lists the ones a table lacks. Only what is shown is translated: values sent to the engine stay as they are, and
// numbers keep the Windows region format (CurrentCulture is never changed).

#include "Lang/de.h"
#include "Lang/ru.h"
#include "Lang/es.h"
#include "Lang/fr.h"

using namespace System;
using namespace System::Collections::Generic;
using namespace System::Text::RegularExpressions;

namespace PipkiteUI {

namespace LangDetail {
inline void Fill(Dictionary<String^, String^>^ exact, List<Regex^>^ patterns, List<String^>^ patternText, const wchar_t* const (*table)[2], size_t count) {
    List<String^>^ keys = gcnew List<String^>();
    List<String^>^ texts = gcnew List<String^>();
    for (size_t i = 0; i < count; ++i) {
        String^ en = gcnew String(table[i][0]);
        String^ tr = gcnew String(table[i][1]);
        if (patterns != nullptr && en->Contains("{0}")) {
            keys->Add(en);
            texts->Add(tr);
        } else {
            exact[en] = tr;
        }
    }
    if (patterns == nullptr) return;
    // the most specific template first (most fixed text), so "{0} ({1})" never takes a message a longer one fits
    array<String^>^ order = keys->ToArray();
    array<int>^ index = gcnew array<int>(order->Length);
    array<int>^ weight = gcnew array<int>(order->Length);
    for (int i = 0; i < order->Length; ++i) {
        index[i] = i;
        weight[i] = -Regex::Replace(order[i], "\\{\\d\\}", "")->Length;
    }
    Array::Sort(weight, index);
    for each (int i in index) {
        // "Spread {0} exceeds the cap {1}" matches the engine's text with any values in the gaps
        String^ re = Regex::Escape(keys[i]);
        for (int k = 0; k < 10; ++k) re = re->Replace("\\{" + k.ToString() + "}", "(.*?)");
        patterns->Add(gcnew Regex("^" + re + "$", RegexOptions::Singleline | RegexOptions::CultureInvariant));
        patternText->Add(texts[i]);
    }
}
}  // namespace LangDetail

public ref class I18n abstract sealed {
public:
    // Languages offered in Settings, in this order. Names are in their own language, never translated.
    static array<String^>^ Codes() { return gcnew array<String^>{"en", "fr", "es", "de", "ru"}; }
    static array<String^>^ Names() { return gcnew array<String^>{"English", L"Français", L"Español", "Deutsch", L"Русский"}; }
    static property String^ Language {
        String^ get() { return language_ == nullptr ? "en" : language_; }
    }

    static bool IsSupported(String^ code) { return code != nullptr && Array::IndexOf(Codes(), code) >= 0; }

    // The Windows display language when Pipkite has it, else English.
    static String^ WindowsDefault() {
        String^ code = Globalization::CultureInfo::CurrentUICulture->TwoLetterISOLanguageName;
        return IsSupported(code) ? code : "en";
    }

    // The language chosen in Settings, kept next to the UI's other files so it is known before the window is built
    // (the engine's ui.language setting is the copy that backups carry). Empty = never chosen.
    static String^ SavedChoice(String^ dataDir) {
        try {
            String^ code = IO::File::ReadAllText(IO::Path::Combine(dataDir, kChoiceFile))->Trim();
            return IsSupported(code) ? code : "";
        } catch (Exception^) {
            return "";
        }
    }
    static void SaveChoice(String^ dataDir, String^ code) {
        if (!IsSupported(code)) return;
        try {
            IO::Directory::CreateDirectory(dataDir);
            IO::File::WriteAllText(IO::Path::Combine(dataDir, kChoiceFile), code);
        } catch (Exception^) {
        }
    }

    static void Load(String^ code) {
        if (!IsSupported(code)) code = "en";
        language_ = code;
        ui_ = gcnew Dictionary<String^, String^>(StringComparer::Ordinal);
        engineExact_ = gcnew Dictionary<String^, String^>(StringComparer::Ordinal);
        enginePatterns_ = gcnew List<Regex^>();
        engineText_ = gcnew List<String^>();
        engineCache_ = gcnew Dictionary<String^, String^>(StringComparer::Ordinal);
        if (code == "fr") {
            LangDetail::Fill(ui_, nullptr, nullptr, Lang::kFr, sizeof(Lang::kFr) / sizeof(Lang::kFr[0]));
            LangDetail::Fill(engineExact_, enginePatterns_, engineText_, Lang::kFrEngine, sizeof(Lang::kFrEngine) / sizeof(Lang::kFrEngine[0]));
        } else if (code == "es") {
            LangDetail::Fill(ui_, nullptr, nullptr, Lang::kEs, sizeof(Lang::kEs) / sizeof(Lang::kEs[0]));
            LangDetail::Fill(engineExact_, enginePatterns_, engineText_, Lang::kEsEngine, sizeof(Lang::kEsEngine) / sizeof(Lang::kEsEngine[0]));
        } else if (code == "de") {
            LangDetail::Fill(ui_, nullptr, nullptr, Lang::kDe, sizeof(Lang::kDe) / sizeof(Lang::kDe[0]));
            LangDetail::Fill(engineExact_, enginePatterns_, engineText_, Lang::kDeEngine, sizeof(Lang::kDeEngine) / sizeof(Lang::kDeEngine[0]));
        } else if (code == "ru") {
            LangDetail::Fill(ui_, nullptr, nullptr, Lang::kRu, sizeof(Lang::kRu) / sizeof(Lang::kRu[0]));
            LangDetail::Fill(engineExact_, enginePatterns_, engineText_, Lang::kRuEngine, sizeof(Lang::kRuEngine) / sizeof(Lang::kRuEngine[0]));
        }
        try {
            Threading::Thread::CurrentThread->CurrentUICulture = Globalization::CultureInfo::GetCultureInfo(code);
        } catch (Exception^) {
        }
    }

    // UI text written in the code.
    static String^ T(String^ en) {
        String^ tr;
        return (en != nullptr && ui_ != nullptr && ui_->TryGetValue(en, tr)) ? tr : en;
    }
    // UI text with values: F("{0} of {1} read", a, b). The English text is the key, values are never translated.
    static String^ F(String^ en, ... array<Object^>^ args) {
        try {
            return String::Format(T(en), args);
        } catch (FormatException^) {
            return String::Format(en, args);  // a table entry with broken {n} falls back to English
        }
    }

    // Text the engine sends (reasons, errors, notices). Exact entries first, then templates whose {n} gaps take the
    // engine's values; a value that is itself a known message is translated too. Unknown text stays English.
    static String^ Engine(String^ text) { return Engine(text, 0); }

private:
    literal String^ kChoiceFile = "ui-language.txt";
    static String^ language_;
    static Dictionary<String^, String^>^ ui_;
    static Dictionary<String^, String^>^ engineExact_;
    static List<Regex^>^ enginePatterns_;
    static List<String^>^ engineText_;
    static Dictionary<String^, String^>^ engineCache_;

    static String^ Engine(String^ text, int depth) {
        if (String::IsNullOrEmpty(text) || engineExact_ == nullptr || engineExact_->Count + enginePatterns_->Count == 0) return text;
        String^ tr;
        if (engineExact_->TryGetValue(text, tr)) return tr;
        if (depth == 0 && engineCache_->TryGetValue(text, tr)) return tr;
        String^ result = text;
        for (int i = 0; i < enginePatterns_->Count; ++i) {
            Match^ m = enginePatterns_[i]->Match(text);
            if (!m->Success) continue;
            array<Object^>^ values = gcnew array<Object^>(m->Groups->Count - 1);
            for (int g = 1; g < m->Groups->Count; ++g) values[g - 1] = depth < 2 ? Engine(m->Groups[g]->Value, depth + 1) : m->Groups[g]->Value;
            try {
                result = String::Format(engineText_[i], values);
            } catch (FormatException^) {
                result = text;
            }
            break;
        }
        if (depth == 0) {
            if (engineCache_->Count > 4000) engineCache_->Clear();  // feed reasons repeat; keep the cache small
            engineCache_[text] = result;
        }
        return result;
    }
};

// Shorthand for UI text written in the code: Tr("Save").
inline String^ Tr(String^ en) { return I18n::T(en); }

}  // namespace PipkiteUI
