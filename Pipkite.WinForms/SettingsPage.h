#pragma once
// Settings: theme, startup/tray, notifications, retention, local SQLite export/import/backup, updater,
// AI storage, future licensing (disabled), diagnostics and connection reset.

#include "Dialogs.h"
#include "DashboardPage.h"
#include "Pages.h"

using namespace Microsoft::Win32;

namespace PipkiteUI {

public delegate void ThemeRequest(String^ theme);

public ref class SettingsPage : public PageBase {
public:
    static ThemeRequest^ ThemeChangeRequested;
    static MethodInvoker^ ExitRequested;
    static MethodInvoker^ RestartRequested;  // rebuild the window only (new language); the engine keeps running
    static MethodInvoker^ ToursResetRequested;

    SettingsPage() {
        FlowLayoutPanel^ stack = L::Stack();

        TableLayoutPanel^ ap = L::Form2();
        // dropdowns show translated names but save the engine's values (kThemes, kChannels)
        theme_ = L::Combo(160, gcnew array<String^>{Tr("Dark"), Tr("Light"), Tr("System")});
        theme_->SelectedIndexChanged += gcnew EventHandler(this, &SettingsPage::OnTheme);
        L::AddField(ap, Tr("Theme"), theme_);
        language_ = L::Combo(160, I18n::Names());
        language_->DropDownStyle = ComboBoxStyle::DropDownList;
        language_->SelectedIndex = Math::Max(0, Array::IndexOf(I18n::Codes(), I18n::Language));
        L::AddField(ap, Tr("Language"), language_, Tr("The language of Pipkite's window. Messages from your channels are never translated."));
        tray_ = L::Check(Tr("Closing the window minimizes to the tray (use Exit to stop the engine)"));
        L::AddField(ap, "", tray_);
        startup_ = L::Check(Tr("Start Pipkite when I sign in to Windows (opt-in)"));
        L::AddField(ap, "", startup_);
        notify_ = L::Check(Tr("Show notifications for errors, reviews and updates"));
        L::AddField(ap, "", notify_);
        keepAwake_ = L::Check(Tr("Keep Windows awake while copying automatically (sleep would suspend execution)"));
        L::AddField(ap, "", keepAwake_);
        LinkLabel^ vps = gcnew LinkLabel();
        vps->Text = Tr("Copy 24/7 with your PC off: run Pipkite on a Windows VPS");
        vps->AutoSize = true;
        vps->Margin = Windows::Forms::Padding(0, 7, 16, 7);
        vps->LinkClicked += gcnew LinkLabelLinkClickedEventHandler(this, &SettingsPage::OnVpsGuide);
        L::Tip(vps, Tr("Opens pipkite.com in your browser: what to rent and how to set it up."));
        ap->Controls->Add(gcnew Label());
        ap->Controls->Add(vps);
        setupList_ = L::Check(Tr("Show the Get started list on the Dashboard until setup is complete"));
        L::AddField(ap, "", setupList_);
        Button^ saveAp = L::Btn(Tr("Apply"), "accent", Tr("Save the theme, tray, startup and notification choices above."));
        saveAp->Click += gcnew EventHandler(this, &SettingsPage::OnSaveGeneral);
        Button^ tours = L::Btn(Tr("Show page tours again"), nullptr, Tr("Each page shows its short tour again the next time you open it."));
        tours->Click += gcnew EventHandler(this, &SettingsPage::OnResetTours);
        ap->Controls->Add(gcnew Label());
        ap->Controls->Add(L::Row(saveAp, tours));
        stack->Controls->Add(L::Group(Tr("Appearance, startup and notifications"), ap));

        TableLayoutPanel^ rt = L::Form2();
        rawDays_ = L::Num(1, 3650, 30, 0, 1);
        L::AddField(rt, Tr("Raw message text retention (days)"), rawDays_);
        metaDays_ = L::Num(1, 3650, 180, 0, 1);
        L::AddField(rt, Tr("Execution metadata retention (days)"), metaDays_);
        Button^ saveRt = L::Btn(Tr("Save retention"), nullptr, Tr("Save how many days message text and trade details are kept on this PC."));
        saveRt->Click += gcnew EventHandler(this, &SettingsPage::OnSaveRetention);
        Button^ purge = L::Btn(Tr("Apply retention now"), nullptr, Tr("Delete data older than the days above right now, instead of waiting for the daily clean-up."));
        purge->Click += gcnew EventHandler(this, &SettingsPage::OnPurge);
        rt->Controls->Add(gcnew Label());
        rt->Controls->Add(L::Row(saveRt, purge));
        stack->Controls->Add(L::Group(Tr("Retention"), rt));

        FlowLayoutPanel^ dt = gcnew FlowLayoutPanel();
        dt->FlowDirection = FlowDirection::TopDown;
        dt->AutoSize = true;
        Button^ exportCfg = L::Btn(Tr("Export configuration and parsers..."), nullptr, Tr("Save your sources, rules and settings to a file (no secrets) to move to another PC or back up."));
        exportCfg->Click += gcnew EventHandler(this, &SettingsPage::OnExportConfig);
        Button^ backup = L::Btn(Tr("Back up now (full history)..."), "accent", Tr("Save a full snapshot of history and settings, optionally password-protected. Secrets are never exported."));
        backup->Click += gcnew EventHandler(this, &SettingsPage::OnBackup);
        Button^ import = L::Btn(Tr("Import data..."), nullptr, Tr("Restore configuration or history from an export or backup file."));
        import->Click += gcnew EventHandler(this, &SettingsPage::OnImport);
        Button^ erase = L::Btn(Tr("Erase local history..."), "danger", Tr("Permanently delete local signal and trade history from this PC. Cannot be undone."));
        erase->Click += gcnew EventHandler(this, &SettingsPage::OnErase);
        dt->Controls->Add(L::Row(exportCfg, backup, import, erase));
        dataDir_ = L::Text("", "muted");
        dt->Controls->Add(dataDir_);
        stack->Controls->Add(L::Group(Tr("Local data"), dt));

        TableLayoutPanel^ up = L::Form2();
        channel_ = L::Combo(140, gcnew array<String^>{Tr("Stable"), Tr("Beta")});
        L::AddField(up, Tr("Channel"), channel_);
        autoUpd_ = L::Check(Tr("Install signed parser and bridge fixes automatically"));
        L::Tip(autoUpd_, Tr("Fixes are checked against Pipkite's signature first. They never change your copying mode, risk, channels or account."));
        L::AddField(up, "", autoUpd_);
        Button^ saveUp = L::Btn(Tr("Save"), nullptr, Tr("Save the update channel and automatic-fix choice."));
        saveUp->Click += gcnew EventHandler(this, &SettingsPage::OnSaveUpdates);
        Button^ check = L::Btn(Tr("Check now"), nullptr, Tr("Look for new parser and bridge fixes now."));
        check->Click += gcnew EventHandler(this, &SettingsPage::OnCheckUpdates);
        Button^ history = L::Btn(Tr("Update history / What's changed..."), nullptr, Tr("See what each installed update changed."));
        history->Click += gcnew EventHandler(this, &SettingsPage::OnUpdateHistory);
        up->Controls->Add(gcnew Label());
        up->Controls->Add(L::Row(saveUp, check, history));
        updStatus_ = L::Wrap("", "muted", 640);
        up->Controls->Add(gcnew Label());
        up->Controls->Add(updStatus_);
        stack->Controls->Add(L::Group(Tr("Updates"), up));

        TableLayoutPanel^ ai = L::Form2();
        aiStore_ = L::Check(Tr("Keep returned AI assessments in the local database"));
        L::AddField(ai, "", aiStore_);
        licenseKey_ = L::Box(360);
        L::AddField(ai, Tr("License key"), licenseKey_);
        Button^ validate = L::Btn(Tr("Validate & save"), "accent", Tr("Check the key against the Pipkite backend. Only a key the backend accepts is saved."));
        validate->Click += gcnew EventHandler(this, &SettingsPage::OnValidateLicense);
        Button^ clearKey = L::Btn(Tr("Remove key"), nullptr, Tr("Clear the saved license key. The app keeps working; backend features (AI review, custom parsers, updates) stop until a valid key is entered."));
        clearKey->Click += gcnew EventHandler(this, &SettingsPage::OnClearLicense);
        ai->Controls->Add(gcnew Label());
        ai->Controls->Add(L::Row(validate, clearKey));
        licenseStatus_ = L::Wrap("", "muted", 600);
        ai->Controls->Add(gcnew Label());
        ai->Controls->Add(licenseStatus_);
        stack->Controls->Add(L::Group(Tr("AI and licensing"), ai));

        // signal formats: sharing between users of the same channel, and AI help for formats no one has yet
        TableLayoutPanel^ fm = L::Form2();
        lookup_ = L::Check(Tr("Show formats other Pipkite users made for the same channel"));
        L::Tip(lookup_, Tr("When Pipkite checks a channel (you tick it, select it in Signal rules or open Detect format), it sends the channel's ID to find "
                         "formats others made for it. You still check each one on your own messages."));
        L::AddField(fm, "", lookup_);
        share_ = L::Check(Tr("Offer formats I teach to other users of the same channel"));
        L::Tip(share_, Tr("Sends the format, the channel's title and examples with links, @names, phone numbers and emails removed. Others still check it before using it."));
        L::AddField(fm, "", share_);
        aiProvider_ = L::Combo(320, gcnew array<String^>{Tr("Pipkite's AI (free, uses your license key)"), Tr("My own AI key")});
        aiProvider_->DropDownStyle = ComboBoxStyle::DropDownList;
        aiProvider_->SelectedIndexChanged += gcnew EventHandler(this, &SettingsPage::OnAiChoice);
        L::AddField(fm, Tr("AI help for formats"), aiProvider_,
                    Tr("Who answers when you press Ask AI in Detect format. The AI only suggests words to add to a format; you test the result on the channel's "
                    "messages before using it, and trading never waits on an AI."));
        aiPreset_ = L::Combo(320, gcnew array<String^>{"OpenAI", "DeepSeek", Tr("Other (OpenAI-compatible)")});
        aiPreset_->DropDownStyle = ComboBoxStyle::DropDownList;
        aiPreset_->SelectedIndexChanged += gcnew EventHandler(this, &SettingsPage::OnAiPreset);
        aiPreset_->SelectedIndexChanged += gcnew EventHandler(this, &SettingsPage::OnAiChoice);
        L::AddField(fm, Tr("Your AI provider"), aiPreset_);
        aiUrl_ = L::Box(360);
        L::AddField(fm, Tr("AI address"), aiUrl_, Tr("The provider's API address, e.g. https://api.openai.com/v1 or https://api.deepseek.com. http:// works only for a model server on this PC."));
        aiModel_ = L::Box(220);
        L::AddField(fm, Tr("Model"), aiModel_, Tr("The model name your provider lists, e.g. deepseek-chat."));
        aiKey_ = L::Box(360);
        aiKey_->UseSystemPasswordChar = true;
        aiKey_->AccessibleName = Tr("Your AI key");
        L::AddField(fm, Tr("Your AI key"), aiKey_, Tr("Stored with Windows data protection on this PC. Sent only to the AI address above."));
        Button^ saveFm = L::Btn(Tr("Save"), "accent", Tr("Save these format and AI settings (and the key, if you typed one)."));
        saveFm->Click += gcnew EventHandler(this, &SettingsPage::OnSaveFormats);
        clearAiKey_ = L::Btn(Tr("Remove my AI key"), nullptr, Tr("Delete your AI key from this PC."));
        Button^ clearAiKey = clearAiKey_;
        clearAiKey->Click += gcnew EventHandler(this, &SettingsPage::OnClearAiKey);
        fm->Controls->Add(gcnew Label());
        fm->Controls->Add(L::Row(saveFm, clearAiKey));
        aiStatus_ = L::Wrap("", "muted", 600);
        fm->Controls->Add(gcnew Label());
        fm->Controls->Add(aiStatus_);
        stack->Controls->Add(L::Group(Tr("Signal formats and AI help"), fm));

        FlowLayoutPanel^ dg = gcnew FlowLayoutPanel();
        dg->FlowDirection = FlowDirection::TopDown;
        dg->AutoSize = true;
        verbose_ = L::Check(Tr("Keep a detailed log for troubleshooting"));
        L::Tip(verbose_, Tr("Writes what Pipkite receives and does to a file on this PC: the messages from your channels, what it read in them, its decisions, the orders "
                         "and MetaTrader's replies. Never passwords, login codes or keys. Files go after the message retention days, 100 MB at most."));
        verbose_->CheckedChanged += gcnew EventHandler(this, &SettingsPage::OnVerbose);
        dg->Controls->Add(verbose_);
        dg->Controls->Add(L::Wrap(Tr("The log includes the text of the messages Pipkite receives. It stays on this PC: send it to Pipkite support only when you want "
                                  "help with a problem."),
                                  "muted", 640));
        Button^ health = L::Btn(Tr("Run health check"), nullptr, Tr("Check disk space, journaling, terminal permission and connection status."));
        health->Click += gcnew EventHandler(this, &SettingsPage::OnHealth);
        Button^ folder = L::Btn(Tr("Open data folder"), nullptr, Tr("Open the folder holding your database, journals and settings in File Explorer."));
        folder->Click += gcnew EventHandler(this, &SettingsPage::OnOpenFolder);
        Button^ logs = L::Btn(Tr("Open log folder"), nullptr, Tr("Open the folder with the detailed log, one file per day, in File Explorer."));
        logs->Click += gcnew EventHandler(this, &SettingsPage::OnOpenLogs);
        Button^ restart = L::Btn(Tr("Restart engine (orderly)"), nullptr, Tr("Stop and restart the background engine after finishing in-flight work. Copying pauses briefly."));
        restart->Click += gcnew EventHandler(this, &SettingsPage::OnRestartEngine);
        Button^ exit = L::Btn(Tr("Exit Pipkite"), "danger", Tr("Stop the engine and close the app. New signals are not copied until you start it again."));
        exit->Click += gcnew EventHandler(this, &SettingsPage::OnExit);
        dg->Controls->Add(L::Row(health, folder, logs, restart, exit));
        healthText_ = L::Wrap("", nullptr, 900);
        healthText_->Font = Theme::Mono;
        dg->Controls->Add(healthText_);
        dg->Controls->Add(L::Text("Pipkite 1.1.4", "muted"));
        stack->Controls->Add(L::Group(Tr("Diagnostics and connection"), dg));
        Controls->Add(stack);
        Header(Tr("Settings"), Tr("Appearance, startup, local data, updates, signal formats and AI help."), this);
    }

    virtual void OnActivated() override {
        if (Client == nullptr || !Client->Connected) return;
        loading_ = true;
        Client->Call("settings.get", nullptr, gcnew ResponseHandler(this, &SettingsPage::OnSettings));
        Client->Call("updates.status", nullptr, gcnew ResponseHandler(this, &SettingsPage::OnUpdateStatus));
    }

    virtual void OnSnapshot(JObj^ s) override {
        PageBase::OnSnapshot(s);
        if (!Visible) return;
        JObj^ u = J::Obj(s, "updates");
        updStatus_->Text = I18n::F("Installed {0} - update check: {1}", J::Str(u, "installedVersion"), I18n::Engine(J::Str(u, "state"))) +
                           (J::Str(u, "detail") != "" ? " (" + I18n::Engine(J::Str(u, "detail")) + ")" : "");
    }

private:
    ComboBox ^ theme_, ^channel_, ^language_;
    // the values the engine stores, in the order of the dropdowns above
    static array<String^>^ kThemes = gcnew array<String^>{"dark", "light", "system"};
    static array<String^>^ kChannels = gcnew array<String^>{"stable", "beta"};
    CheckBox ^ tray_, ^startup_, ^notify_, ^autoUpd_, ^aiStore_, ^keepAwake_, ^setupList_, ^lookup_, ^share_, ^verbose_;
    ComboBox ^ aiProvider_, ^aiPreset_;
    Button^ clearAiKey_;

    // the provider, address, model and key fields only apply to "My own AI key"; the address only to "Other"
    void ShowAiFields() {
        const bool own = aiProvider_->SelectedIndex == 1;
        L::ShowField(aiPreset_, own);
        L::ShowField(aiUrl_, own && aiPreset_->SelectedIndex == 2);
        L::ShowField(aiModel_, own);
        L::ShowField(aiKey_, own);
        clearAiKey_->Visible = own;
    }
    void OnAiChoice(Object^, EventArgs^) { ShowAiFields(); }
    TextBox ^ aiUrl_, ^aiModel_, ^aiKey_;
    Label^ aiStatus_;
    NumericUpDown ^ rawDays_, ^metaDays_;
    TextBox^ licenseKey_;  // the update address and license link are maintainer settings: kept, not shown
    Label ^ dataDir_, ^updStatus_, ^healthText_, ^licenseStatus_;
    bool loading_;
    String ^ dataDirPath_, ^logDirPath_;

    void OnSettings(bool ok, Object^ result, String^ error) {
        if (!ok) return;
        JObj^ s = J::Obj(result);
        theme_->SelectedIndex = Math::Max(0, Array::IndexOf(kThemes, J::Str(s, "ui.theme", "dark")));
        String^ language = J::Str(s, "ui.language", "");
        if (I18n::IsSupported(language)) language_->SelectedIndex = Array::IndexOf(I18n::Codes(), language);
        tray_->Checked = J::Str(s, "ui.minimizeToTray", "true") == "true";
        startup_->Checked = J::Str(s, "ui.startWithWindows", "false") == "true";
        notify_->Checked = J::Str(s, "ui.notifications", "true") == "true";
        keepAwake_->Checked = J::Str(s, "engine.keepAwake", "true") == "true";
        setupList_->Checked = J::Str(s, "ui.setupHidden", "false") != "true";
        rawDays_->Value = Decimal(Math::Max(1.0, Double::Parse(J::Str(s, "retention.rawTextDays", "30"))));
        metaDays_->Value = Decimal(Math::Max(1.0, Double::Parse(J::Str(s, "retention.metadataDays", "180"))));
        channel_->SelectedIndex = Math::Max(0, Array::IndexOf(kChannels, J::Str(s, "updates.channel", "stable")));
        autoUpd_->Checked = J::Str(s, "updates.autoCompatible", "true") == "true";
        aiStore_->Checked = J::Str(s, "ai.storeLocally", "true") == "true";
        licenseKey_->Text = J::Str(s, "license.key");
        licenseStatus_->Text = licenseKey_->Text != "" ? Tr("A license key is saved. Use Validate & save to re-check it.") : Tr("No license key. Backend features are off until you enter a valid key.");
        lookup_->Checked = J::Str(s, "formats.lookup", "true") != "false";
        share_->Checked = J::Str(s, "formats.share", "false") == "true";
        aiProvider_->SelectedIndex = J::Str(s, "ai.formatProvider", "pipkite") == "own" ? 1 : 0;
        aiUrl_->Text = J::Str(s, "ai.ownBaseUrl");
        aiModel_->Text = J::Str(s, "ai.ownModel");
        aiPreset_->SelectedIndex = aiUrl_->Text->Contains("deepseek") ? 1 : aiUrl_->Text == "" || aiUrl_->Text->Contains("api.openai.com") ? 0 : 2;
        if (aiUrl_->Text == "") OnAiPreset(nullptr, nullptr);
        ShowAiFields();
        aiKey_->Text = "";
        aiStatus_->Text = J::Bool(s, "ai.ownKeySet") ? Tr("Your AI key is saved on this PC.") : Tr("No AI key of your own saved.");
        dataDirPath_ = J::Str(s, "dataDir");
        dataDir_->Text = Tr("Database folder: ") + dataDirPath_;
        verbose_->Checked = J::Str(s, "diagnostics.verbose", "false") == "true";
        logDirPath_ = J::Str(s, "logDir");
        loading_ = false;
    }

    void Save(JObj^ values) {
        JObj^ p = J::New();
        p["values"] = values;
        Client->Call("settings.save", p, SimpleHandler());
    }

    void OnTheme(Object^, EventArgs^) {
        if (loading_ || ThemeChangeRequested == nullptr) return;
        ThemeChangeRequested(ThemeValue());
    }
    String^ ThemeValue() { return kThemes[Math::Max(0, theme_->SelectedIndex)]; }

    void OnSaveGeneral(Object^, EventArgs^) {
        JObj^ v = J::New();
        v["ui.theme"] = ThemeValue();
        String^ language = I18n::Codes()[Math::Max(0, language_->SelectedIndex)];
        v["ui.language"] = language;
        I18n::SaveChoice(EngineClient::DataDir(), language);
        v["ui.minimizeToTray"] = tray_->Checked ? "true" : "false";
        v["ui.startWithWindows"] = startup_->Checked ? "true" : "false";
        v["ui.notifications"] = notify_->Checked ? "true" : "false";
        v["engine.keepAwake"] = keepAwake_->Checked ? "true" : "false";
        v["ui.setupHidden"] = setupList_->Checked ? "false" : "true";
        DashboardPage::SetupHidden = !setupList_->Checked;
        v["ai.storeLocally"] = aiStore_->Checked ? "true" : "false";
        if (language != I18n::Language) {
            // ask to rebuild the window only once the engine has the choice too
            JObj^ p = J::New();
            p["values"] = v;
            Client->Call("settings.save", p, gcnew ResponseHandler(this, &SettingsPage::OnLanguageSaved));
        } else {
            Save(v);
        }
        try {
            RegistryKey^ run = Registry::CurrentUser->OpenSubKey("Software\\Microsoft\\Windows\\CurrentVersion\\Run", true);
            String^ launcher = IO::Path::Combine(IO::Path::GetDirectoryName(Application::ExecutablePath), "Pipkite.Launcher.exe");
            if (!IO::File::Exists(launcher)) launcher = Application::ExecutablePath;
            if (startup_->Checked) run->SetValue("Pipkite", "\"" + launcher + "\" --minimized");
            else run->DeleteValue("Pipkite", false);
            run->Close();
        } catch (Exception^ ex) {
            ShowError(Tr("Could not update the startup entry: ") + ex->Message);
        }
        if (ThemeChangeRequested != nullptr) ThemeChangeRequested(ThemeValue());
    }
    void OnLanguageSaved(bool ok, Object^, String^ error) {
        if (!ok) return ShowError(error);
        if (MessageBox::Show(FindForm(), Tr("Restart Pipkite's window now to show it in the new language? Copying goes on while it restarts."), "Pipkite",
                             MessageBoxButtons::YesNo, MessageBoxIcon::Question) == Windows::Forms::DialogResult::Yes &&
            RestartRequested != nullptr)
            RestartRequested();
        else
            ShowInfo(Tr("Language"), Tr("The new language shows the next time Pipkite's window opens."));
    }

    void OnAiPreset(Object^, EventArgs^) {
        if (loading_ && aiUrl_->Text != "") return;  // keep what was saved
        if (aiPreset_->SelectedIndex == 0) {
            aiUrl_->Text = "https://api.openai.com/v1";
            if (aiModel_->Text == "" || aiModel_->Text == "deepseek-chat") aiModel_->Text = "gpt-4.1-mini";
        } else if (aiPreset_->SelectedIndex == 1) {
            aiUrl_->Text = "https://api.deepseek.com";
            if (aiModel_->Text == "" || aiModel_->Text == "gpt-4.1-mini") aiModel_->Text = "deepseek-chat";
        }
    }

    void OnSaveFormats(Object^, EventArgs^) {
        String^ url = aiUrl_->Text->Trim();
        if (aiProvider_->SelectedIndex == 1 && !(url->StartsWith("https://") || url->StartsWith("http://localhost") || url->StartsWith("http://127.0.0.1"))) {
            aiStatus_->Text = Tr("The AI address must start with https:// (http:// only for a model server on this PC).");
            return;
        }
        JObj^ v = J::New();
        v["formats.lookup"] = lookup_->Checked ? "true" : "false";
        v["formats.share"] = share_->Checked ? "true" : "false";
        v["ai.formatProvider"] = aiProvider_->SelectedIndex == 1 ? "own" : "pipkite";
        v["ai.ownBaseUrl"] = url;
        v["ai.ownModel"] = aiModel_->Text->Trim();
        JObj^ p = J::New();
        p["values"] = v;
        Client->Call("settings.save", p, gcnew ResponseHandler(this, &SettingsPage::OnFormatsSaved));
    }

    void OnFormatsSaved(bool ok, Object^, String^ error) {
        if (!ok) {
            aiStatus_->Text = Tr("Not saved: ") + I18n::Engine(error);
            return;
        }
        if (aiKey_->Text->Trim() == "") {
            aiStatus_->Text = Tr("Saved.");
            return;
        }
        // the address is saved first, so the engine can check the key against it
        JObj^ p = J::New();
        p["key"] = aiKey_->Text->Trim();
        aiKey_->Text = "";
        aiStatus_->Text = Tr("Saving and checking your key...");
        Client->Call("ai.setOwnKey", p, gcnew ResponseHandler(this, &SettingsPage::OnAiKeySaved));
    }

    void OnAiKeySaved(bool ok, Object^ result, String^ error) {
        aiStatus_->Text = ok ? I18n::Engine(J::Str(J::Obj(result), "message")) : Tr("Key not saved: ") + I18n::Engine(error);
        aiStatus_->ForeColor = ok && J::Bool(J::Obj(result), "checked") ? Theme::Success : ok ? Theme::Warning : Theme::Danger;
    }

    void OnClearAiKey(Object^, EventArgs^) {
        Client->Call("ai.clearOwnKey", nullptr, gcnew ResponseHandler(this, &SettingsPage::OnAiKeyCleared));
    }

    void OnAiKeyCleared(bool ok, Object^, String^ error) {
        aiStatus_->ForeColor = Theme::TextMuted;
        aiStatus_->Text = ok ? Tr("Your AI key was removed from this PC.") : Tr("Couldn't remove the key: ") + I18n::Engine(error);
    }

    void OnSaveRetention(Object^, EventArgs^) {
        JObj^ v = J::New();
        v["retention.rawTextDays"] = Decimal::ToInt32(rawDays_->Value).ToString();
        v["retention.metadataDays"] = Decimal::ToInt32(metaDays_->Value).ToString();
        Save(v);
    }

    void OnValidateLicense(Object^, EventArgs^) {
        String^ key = licenseKey_->Text->Trim();
        if (key == "") return ShowError(Tr("Enter a license key first."));
        licenseStatus_->ForeColor = Theme::TextMuted;
        licenseStatus_->Text = Tr("Validating with the backend...");
        JObj^ p = J::New();
        p["key"] = key;
        Client->Call("license.validate", p, gcnew ResponseHandler(this, &SettingsPage::OnLicenseValidated));
    }

    void OnLicenseValidated(bool ok, Object^ result, String^ error) {
        if (!ok) {
            licenseStatus_->Text = "";
            return ShowError(error);
        }
        JObj^ r = J::Obj(result);
        if (!J::Bool(r, "valid")) {
            licenseStatus_->ForeColor = Theme::Danger;
            licenseStatus_->Text = I18n::F("Key rejected: {0}. It was not saved.", I18n::Engine(J::Str(r, "error", Tr("not accepted by the backend"))));
            return;
        }
        // Only persist a key the backend accepted.
        JObj^ v = J::New();
        v["license.key"] = licenseKey_->Text->Trim();
        Save(v);
        JObj^ info = J::Obj(r, "info");
        String^ who = info != nullptr ? J::Str(info, "customerName") : "";
        String^ product = info != nullptr ? J::Str(info, "product") : "";
        String^ expires = info != nullptr ? J::Str(info, "expiresAt") : "";
        String^ detail = Tr("License valid and saved.");
        if (product != "") detail += " " + I18n::F("Product: {0}.", product);
        if (who != "") detail += " " + I18n::F("Licensed to: {0}.", who);
        if (expires != "") detail += " " + I18n::F("Expires: {0}.", expires);
        detail += " " + Tr("Backend features are now enabled.");
        licenseStatus_->ForeColor = Theme::Success;  // valid -> green
        licenseStatus_->Text = detail;
    }

    void OnClearLicense(Object^, EventArgs^) {
        licenseKey_->Text = "";
        JObj^ v = J::New();
        v["license.key"] = "";
        Save(v);
        licenseStatus_->ForeColor = Theme::TextMuted;
        licenseStatus_->Text = Tr("License key removed. Backend features are off until a valid key is entered.");
    }

    void OnPurge(Object^, EventArgs^) { Client->Call("data.purge", nullptr, gcnew ResponseHandler(this, &SettingsPage::OnPurged)); }
    void OnPurged(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        ShowInfo(Tr("Retention"), J::Stringify(result));
    }

    void Backup(String^ scope) {
        SaveFileDialog^ d = gcnew SaveFileDialog();
        d->Filter = Tr("Pipkite backup (*.srbackup)|*.srbackup");
        d->FileName = "Pipkite-" + DateTime::Now.ToString("yyyyMMdd-HHmm") + (scope == "configuration" ? "-config" : "") + ".srbackup";
        if (d->ShowDialog(FindForm()) != DialogResult::OK) return;
        String^ pwd = Prompt::Ask(FindForm(), Tr("Protect backup"), Tr("Optional password (8+ characters) for a portable encrypted backup. Leave empty for none:"), "", true);
        if (pwd == nullptr) return;
        if (pwd != "" && pwd->Length < 8) return ShowError(Tr("The password must be at least 8 characters"));
        JObj^ p = J::New();
        p["path"] = d->FileName;
        p["password"] = pwd;
        p["scope"] = scope;
        Client->Call("data.backup", p, gcnew ResponseHandler(this, &SettingsPage::OnBackedUp));
    }
    void OnExportConfig(Object^, EventArgs^) { Backup("configuration"); }
    void OnBackup(Object^, EventArgs^) { Backup("full"); }
    void OnBackedUp(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        ShowInfo(Tr("Backup"), I18n::F("Backup written ({0} KB).", (J::Num(J::Obj(result), "bytes") / 1024).ToString("N0")));
    }

    void OnImport(Object^, EventArgs^) {
        OpenFileDialog^ d = gcnew OpenFileDialog();
        d->Filter = Tr("Pipkite backup (*.srbackup)|*.srbackup");
        if (d->ShowDialog(FindForm()) != DialogResult::OK) return;
        String^ pwd = Prompt::Ask(FindForm(), Tr("Import"), Tr("Password (leave empty if the backup is not protected):"), "", true);
        if (pwd == nullptr) return;
        JObj^ p = J::New();
        p["path"] = d->FileName;
        p["password"] = pwd;
        Client->Call("data.importPreview", p, gcnew ResponseHandler(this, &SettingsPage::OnImportPreview));
    }

    void OnImportPreview(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(Tr("Import rejected: ") + I18n::Engine(error));
        JObj^ r = J::Obj(result);
        JObj^ m = J::Obj(r, "manifest");
        JObj^ c = J::Obj(r, "counts");
        String^ text = I18n::F("Backup from Pipkite {0} (schema {1}), created {2}\nScope: {3}   Integrity: {4}\nSignals: {5}   Deals: {6}   Parsers: {7}", J::Str(m, "appVersion"),
                               J::Str(m, "schemaVersion"), J::Time(J::Int(m, "createdAtMs")), J::Str(m, "scope"), J::Str(r, "integrity", "n/a"), J::Str(c, "signal_revisions", "-"),
                               J::Str(c, "broker_deals", "-"), J::Str(c, "parser_versions", "-")) +
                       Tr("\n\nYES = merge configuration and parsers (existing local versions are never overwritten)\nNO = replace the whole local profile on next start "
                       "(a rollback copy is kept; refused while unresolved commands exist)\nCANCEL = do nothing\n\nCopying is paused during import; imported history never places orders.");
        DialogResult d = MessageBox::Show(FindForm(), text, Tr("Import preview"), MessageBoxButtons::YesNoCancel, MessageBoxIcon::Question);
        if (d == DialogResult::Cancel) return;
        JObj^ p = J::New();
        p["mode"] = d == DialogResult::Yes ? "config" : "full";
        Client->Call("data.importApply", p, gcnew ResponseHandler(this, &SettingsPage::OnImported));
    }

    void OnImported(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        ShowInfo(Tr("Import"), J::Stringify(result));
    }

    void OnErase(Object^, EventArgs^) {
        String^ typed = Prompt::Ask(FindForm(), Tr("Erase local history"), Tr("This deletes signals, messages, orders, deals and profit snapshots from this PC. Type ERASE to confirm:"), "", false);
        if (typed != "ERASE") return;
        Client->Call("data.erase", nullptr, SimpleHandler());
    }

    void OnSaveUpdates(Object^, EventArgs^) {
        JObj^ v = J::New();
        v["updates.channel"] = kChannels[Math::Max(0, channel_->SelectedIndex)];
        v["updates.autoCompatible"] = autoUpd_->Checked ? "true" : "false";
        Save(v);
    }
    void OnCheckUpdates(Object^, EventArgs^) { Client->Call("updates.check", nullptr, SimpleHandler()); }
    void OnUpdateStatus(bool ok, Object^ result, String^) {}
    void OnUpdateHistory(Object^, EventArgs^) {
        JObj^ p = J::New();
        p["limit"] = 20;
        Client->Call("updates.history", p, gcnew ResponseHandler(this, &SettingsPage::OnHistory));
    }
    void OnHistory(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        WhatsChangedForm^ f = gcnew WhatsChangedForm(J::Arr(result), Client, true);
        f->ShowDialog(FindForm());
    }

    void OnHealth(Object^, EventArgs^) { Client->Call("diagnostics.health", nullptr, gcnew ResponseHandler(this, &SettingsPage::OnHealthResult)); }
    void OnHealthResult(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        JObj^ r = J::Obj(result);
        JObj^ h = J::Obj(r, "health");
        // one text per language: the labels are padded to line up in the fixed-width font
        healthText_->Text = I18n::F("Database integrity : {0}\nJournal healthy    : {1} {2}\nDisk free          : {3} MB\nTrusted keys       : {4}\nTelegram           : {5}\n"
                                    "Bridge             : {6}\nTerminal trading   : {7}\nDispatch blocked   : {8}\nData folder        : {9}",
                                    J::Str(r, "integrity"), J::Str(h, "journalHealthy"), I18n::Engine(J::Str(h, "journalError")), J::Str(h, "diskFreeMb"), J::Str(r, "trustedKeys"),
                                    J::Str(J::Obj(r, "telegram"), "state"), I18n::Engine(J::Str(J::Obj(r, "bridge"), "status")), J::Str(h, "terminalTradeAllowed"),
                                    I18n::Engine(J::Str(r, "dispatchBlockedReason", "no")), J::Str(r, "dataDir"));
    }

    void OnOpenFolder(Object^, EventArgs^) {
        if (!String::IsNullOrEmpty(dataDirPath_)) Diagnostics::Process::Start("explorer.exe", "\"" + dataDirPath_ + "\"");
    }

    // saved at once: the log starts or stops right away
    void OnVerbose(Object^, EventArgs^) {
        if (loading_) return;
        JObj^ v = J::New();
        v["diagnostics.verbose"] = verbose_->Checked ? "true" : "false";
        Save(v);
    }

    void OnOpenLogs(Object^, EventArgs^) {
        if (String::IsNullOrEmpty(logDirPath_)) return;
        if (!IO::Directory::Exists(logDirPath_))
            return ShowInfo(Tr("Detailed log"), Tr("There is no log yet. Tick Keep a detailed log for troubleshooting; Pipkite starts writing it right away."));
        Diagnostics::Process::Start("explorer.exe", "\"" + logDirPath_ + "\"");
    }

    void OnRestartEngine(Object^, EventArgs^) {
        if (MessageBox::Show(FindForm(), Tr("Restart the engine? It stops admissions, shuts down in order and starts again paused until reconciliation completes."), "Pipkite",
                             MessageBoxButtons::YesNo) == DialogResult::Yes)
            Client->Call("engine.shutdown", nullptr, SimpleHandler());  // the client relaunches it automatically
    }

    void OnExit(Object^, EventArgs^) {
        if (ExitRequested != nullptr) ExitRequested();
    }

    void OnResetTours(Object^, EventArgs^) {
        if (ToursResetRequested != nullptr) ToursResetRequested();
    }

    // our own page, not the host's: the host can change without an app update. The site has every app language.
    void OnVpsGuide(Object^, LinkLabelLinkClickedEventArgs^) {
        String^ url = "https://pipkite.com" + (I18n::Language == "en" ? String::Empty : "/" + I18n::Language) + "/vps";
        try { Diagnostics::Process::Start(url); }
        catch (Exception^) { MessageBox::Show(FindForm(), Tr("Open this link:\r\n") + url, "Pipkite"); }
    }
};

}  // namespace PipkiteUI
