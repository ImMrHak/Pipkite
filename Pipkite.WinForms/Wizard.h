#pragma once
// first-run wizard: license key, telegram, chats, MT5, parsers, sample test

#include "Controls.h"
#include "ChannelCheck.h"
#include "ChannelDialog.h"
#include "EngineClient.h"
#include "FormatDialog.h"

namespace PipkiteUI {

public delegate void NavigateRequest(int pageIndex);

public ref class FirstRunWizard : public Form {
public:
    static NavigateRequest^ Navigate;

    FirstRunWizard(EngineClient^ client) {
        client_ = client;
        requestedChats_ = gcnew System::Collections::Generic::HashSet<String^>();
        Text = Tr("Welcome to Pipkite");
        AutoScaleMode = Windows::Forms::AutoScaleMode::Dpi;
        StartPosition = FormStartPosition::CenterParent;
        FormBorderStyle = Windows::Forms::FormBorderStyle::FixedDialog;
        MaximizeBox = false;
        MinimizeBox = false;
        Size = Drawing::Size(760, 560);
        Font = Theme::Body;
        steps_ = gcnew array<String^, 2>{
            {Tr("Welcome to Pipkite"),
             Tr("Pipkite is free to use. A license key unlocks the backend features - AI review of every signal, custom parser requests and automatic "
             "updates.\r\n\r\nEnter your license key below. Don't have one yet? Generate one for free from our website - nothing is needed, it only takes a "
             "moment. Please enter it so you can get the most out of Pipkite.\r\n\r\nYou can also do this later anytime in Settings."),
             ""},
            {Tr("1. How it works"),
             Tr("Pipkite reads new messages from the Telegram chats you choose, turns them into trade instructions, checks them against your rules and "
             "sends the orders to your MetaTrader 5 terminal.\r\n\r\nCopying starts as soon as MetaTrader is paired and a channel has its parser, so "
             "pair a demo account first. Pause copying (top bar or tray) stops new trades at any time; it never closes open positions.\r\n\r\n"
             "No copier can guarantee fills or profits."),
             ""},
            {Tr("2. Sign in to Telegram"),
             Tr("Get your api_id / api_hash from my.telegram.org (link below), then sign in right here: save credentials, "
             "send the code to your phone, and enter it. Credentials are DPAPI-encrypted and never logged."),
             "1"},
            {Tr("3. Choose source chats"),
             Tr("Tick the channels/groups you want to copy - each is added as a source automatically; untick to remove. "
             "Chats are tracked by ID, so renaming a chat keeps its binding."),
             "1"},
            {Tr("4. Connect MetaTrader 5"),
             Tr("Tick auto-start if you want MetaTrader to open with Pipkite, then Detect & start MetaTrader. "
             "Log in to your account and Pipkite pairs it automatically (demo or real)."),
             "2"},
            {Tr("5. Each channel: what Pipkite reads"),
             Tr("Pick each channel: Pipkite reads its latest messages and shows its signals as it reads them. If they're right, press Start copying. "
             "Not right? Pick another format or show Pipkite one of its signals, or request a custom parser (it installs automatically, no restart). "
             "Set a symbol only for a channel that posts one instrument."),
             "1"},
            {Tr("6. Test a sample"),
             Tr("Pick a channel, paste a real message it posted, and Test to see exactly what Pipkite reads from it - nothing is sent. Better to check "
             "here before going live. You can also skip."),
             "1"},
            {Tr("7. You're set"),
             Tr("When everything above is green, Pipkite copies new signals from your channels. Watch the first ones on the Dashboard and in History, "
             "and use Pause copying in the top bar whenever you want to stop new trades."),
             ""}};
        // Layout note: everything lives in a single top-down FlowLayoutPanel so controls stack and never
        // overlap (invisible ones take no space). The buttons sit in a docked bottom bar. No absolute Points.
        title_ = L::Text("", "title");
        body_ = gcnew Label();
        body_->AutoSize = true;
        body_->MaximumSize = Drawing::Size(690, 0);  // wrap + grow vertically
        body_->Font = Theme::Body;

        // License controls (welcome step): key entry + validate on one row, a free-license link, status.
        licenseKey_ = L::Box(380);
        validate_ = L::Btn(Tr("Validate & save"), "accent");
        validate_->Click += gcnew EventHandler(this, &FirstRunWizard::OnValidateLicense);
        licRow_ = L::Row(licenseKey_, validate_);
        getKeyLink_ = gcnew LinkLabel();
        getKeyLink_->Text = Tr("Generate a free license key (free - nothing needed)");
        getKeyLink_->AutoSize = true;
        getKeyLink_->LinkColor = Theme::Accent;
        getKeyLink_->Click += gcnew EventHandler(this, &FirstRunWizard::OnGetKey);
        licenseStatus_ = L::Wrap("", "muted", 680);

        // Telegram API credentials link (step 2 only).
        tgLink_ = gcnew LinkLabel();
        tgLink_->Text = Tr("Open my.telegram.org to get your api_id / api_hash");
        tgLink_->AutoSize = true;
        tgLink_->LinkColor = Theme::Accent;
        tgLink_->Tag = "https://my.telegram.org/apps";
        tgLink_->Click += gcnew EventHandler(this, &FirstRunWizard::OnLink);

        // Inline Telegram sign-in (step 2): fill the inputs and log in without leaving the wizard.
        TableLayoutPanel^ tg = L::Form2();
        apiId_ = L::Box(160);
        L::AddField(tg, Tr("API ID"), apiId_);
        apiHash_ = L::Box(280);
        apiHash_->UseSystemPasswordChar = true;
        L::AddField(tg, Tr("API hash"), apiHash_);
        tgSaveCred_ = L::Btn(Tr("Save credentials"), "accent");
        tgSaveCred_->Click += gcnew EventHandler(this, &FirstRunWizard::OnSaveCred);
        L::AddField(tg, "", tgSaveCred_);
        phone_ = L::Box(180);
        Button^ sendPhone = L::Btn(Tr("Send code"));
        sendPhone->Click += gcnew EventHandler(this, &FirstRunWizard::OnPhone);
        tgPhoneRow_ = L::Row(phone_, sendPhone);
        L::AddField(tg, Tr("Phone (+...)"), tgPhoneRow_);
        code_ = L::Box(120);
        Button^ submitCode = L::Btn(Tr("Submit code"));
        submitCode->Click += gcnew EventHandler(this, &FirstRunWizard::OnCode);
        tgCodeRow_ = L::Row(code_, submitCode);
        L::AddField(tg, Tr("Login code"), tgCodeRow_);
        password_ = L::Box(180);
        password_->UseSystemPasswordChar = true;
        Button^ submitPwd = L::Btn(Tr("Submit password"));
        submitPwd->Click += gcnew EventHandler(this, &FirstRunWizard::OnPassword);
        tgPasswordRow_ = L::Row(password_, submitPwd);
        L::AddField(tg, Tr("Two-step password"), tgPasswordRow_);
        tgPanel_ = tg;

        // Step 3, choose source chats right here (checkbox list + actions).
        chatsList_ = gcnew CheckedListBox();
        chatsList_->Width = 660;
        chatsList_->Height = 190;
        chatsList_->CheckOnClick = true;
        chatsList_->IntegralHeight = false;
        chatsList_->ItemCheck += gcnew ItemCheckEventHandler(this, &FirstRunWizard::OnChatItemCheck);  // auto add/remove as a source
        Button^ refreshChats = L::Btn(Tr("Refresh chats"));
        refreshChats->Click += gcnew EventHandler(this, &FirstRunWizard::OnRefreshChats);
        chatsBtns_ = L::Row(refreshChats);

        // Step 4, MetaTrader: auto-launch + connect/pair, with step-by-step guidance.
        mtAuto_ = L::Check(Tr("Start MetaTrader automatically when Pipkite starts"));
        Button^ mtStart = L::Btn(Tr("Detect && start MetaTrader"), "accent");
        mtStart->Click += gcnew EventHandler(this, &FirstRunWizard::OnMtStart);
        mtBtns_ = L::Row(mtStart);
        mtSteps_ = L::Wrap(Tr("To connect: 1) Detect & start MetaTrader (installs the EA and opens it on a chart), "
                           "2) log in to your broker account inside MetaTrader and enable Algo Trading. "
                           "Pipkite then pairs the account automatically (demo or real, whichever you logged in to)."), "muted", 680);

        // Step 5, per channel: the symbol it should capture (loaded from MetaTrader) + an example message
        // + its parser: detect / teach one, or request a custom one.
        TableLayoutPanel^ ps = L::Form2();
        srcCombo_ = L::Combo(380, gcnew array<String^>{});
        srcCombo_->SelectedIndexChanged += gcnew EventHandler(this, &FirstRunWizard::OnSrcChanged);
        L::AddField(ps, Tr("Channel"), srcCombo_);
        symbolCombo_ = gcnew ComboBox();
        symbolCombo_->Width = 240;
        symbolCombo_->DropDownStyle = ComboBoxStyle::DropDownList;  // select only; symbols come from MetaTrader
        symbolCombo_->MaxDropDownItems = 18;
        symbolCombo_->SelectedIndexChanged += gcnew EventHandler(this, &FirstRunWizard::OnSymbolPicked);
        L::AddField(ps, Tr("Symbol to trade"), symbolCombo_,
                    Tr("Only for a channel that posts one instrument: its signals trade this broker symbol. Leave it on \"each message's own symbol\" "
                    "otherwise. You can change it later in Signal rules > Channel settings."));
        exampleBox_ = gcnew TextBox();
        exampleBox_->Multiline = true;
        exampleBox_->Width = 440;
        exampleBox_->Height = 70;
        exampleBox_->ScrollBars = ScrollBars::Vertical;
        L::AddField(ps, Tr("Example message"), exampleBox_);
        parserLabel_ = L::Wrap("", "muted", 440);
        L::AddField(ps, Tr("Current parser"), parserLabel_);
        Button^ detect = L::Btn(Tr("Detect format..."), nullptr, Tr("Try every installed format on this channel's recent messages and pick the one that reads it right."));
        detect->Click += gcnew EventHandler(this, &FirstRunWizard::OnDetectFormat);
        Button^ reqParser = L::Btn(Tr("Request a custom parser"));
        reqParser->Click += gcnew EventHandler(this, &FirstRunWizard::OnRequestParser);
        ps->Controls->Add(gcnew Label());
        ps->Controls->Add(L::Row(detect, reqParser));
        parserStep_ = ps;
        check_ = gcnew ChannelCheck(660);  // what Pipkite reads in the channel picked, with Start copying
        check_->Changed += gcnew EventHandler(this, &FirstRunWizard::OnCheckChanged);

        // Step 6, test a sample message against a channel's active parser (read-only, nothing is sent).
        FlowLayoutPanel^ tst = gcnew FlowLayoutPanel();
        tst->FlowDirection = FlowDirection::TopDown;
        tst->AutoSize = true;
        tst->WrapContents = false;
        testCombo_ = L::Combo(380, gcnew array<String^>{});
        tst->Controls->Add(testCombo_);
        testBox_ = gcnew TextBox();
        testBox_->Multiline = true;
        testBox_->Width = 660;
        testBox_->Height = 90;
        testBox_->ScrollBars = ScrollBars::Vertical;
        tst->Controls->Add(testBox_);
        Button^ testBtn = L::Btn(Tr("Test this message"), "accent");
        testBtn->Click += gcnew EventHandler(this, &FirstRunWizard::OnTest);
        tst->Controls->Add(testBtn);
        testResult_ = L::Wrap("", nullptr, 680);
        testResult_->Font = Theme::Mono;
        tst->Controls->Add(testResult_);
        testStep_ = tst;

        // Live status for the current step (Telegram / sources / MT5 / symbols), refreshed from each snapshot.
        stepStatus_ = L::Wrap("", nullptr, 680);

        content_ = gcnew FlowLayoutPanel();
        content_->Dock = DockStyle::Fill;
        content_->FlowDirection = FlowDirection::TopDown;
        content_->WrapContents = false;
        content_->AutoScroll = true;
        content_->Padding = System::Windows::Forms::Padding(24, 18, 24, 8);
        for each (Control ^ c in gcnew array<Control^>{title_, body_, licRow_, getKeyLink_, licenseStatus_, tgLink_, tgPanel_, chatsList_, chatsBtns_, mtAuto_, mtBtns_, mtSteps_, parserStep_, check_, testStep_, stepStatus_}) {
            c->Margin = System::Windows::Forms::Padding(0, 6, 0, 6);
            content_->Controls->Add(c);
        }

        // Bottom button bar (docked, never overlaps content).
        progress_ = L::Text("", "muted");
        progress_->Margin = System::Windows::Forms::Padding(16, 10, 0, 0);
        back_ = L::Btn(Tr("Back"));
        back_->Click += gcnew EventHandler(this, &FirstRunWizard::OnBack);
        next_ = L::Btn(Tr("Next"), "accent");
        next_->Click += gcnew EventHandler(this, &FirstRunWizard::OnNext);
        Button^ skip = L::Btn(Tr("Close"));
        skip->Click += gcnew EventHandler(this, &FirstRunWizard::OnClose);
        // One right-to-left flow bar holds all buttons so none can be clipped: Close (rightmost), Next, Back,
        // then the step counter on the left.
        bottomBar_ = gcnew FlowLayoutPanel();
        bottomBar_->Dock = DockStyle::Bottom;
        bottomBar_->FlowDirection = FlowDirection::RightToLeft;
        bottomBar_->WrapContents = false;
        bottomBar_->Height = 60;
        bottomBar_->Padding = System::Windows::Forms::Padding(12, 12, 12, 12);
        bottomBar_->Controls->Add(skip);
        bottomBar_->Controls->Add(next_);
        bottomBar_->Controls->Add(back_);
        bottomBar_->Controls->Add(progress_);

        Controls->Add(content_);    // Fill (added first so it takes the space above the bar)
        Controls->Add(bottomBar_);  // Bottom
        AcceptButton = next_;
        Theme::Apply(this);
        BackColor = Theme::Bg;
        HandleCreated += gcnew EventHandler(&Prompt::OnDialogHandle);
        ShowStep(0);
        // Load the current key and the portal URL so the link and entry box reflect saved state.
        if (client_ != nullptr && client_->Connected) client_->Call("settings.get", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSettings));
        // Keep the per-step connection status live while the wizard is open.
        if (client_ != nullptr) {
            snapHandler_ = gcnew SnapshotHandler(this, &FirstRunWizard::OnSnapshot);
            client_->SnapshotReceived += snapHandler_;
        }
        // On the per-channel step, keep asking the backend until requested parsers are built and installed.
        pollTimer_ = gcnew System::Windows::Forms::Timer();
        pollTimer_->Interval = 20000;  // 20s
        pollTimer_->Tick += gcnew EventHandler(this, &FirstRunWizard::OnPollTick);
    }

private:
    static String^ kDefaultPortal = "https://pipkite.com/license";  // license.portalUrl in Settings overrides it
    EngineClient^ client_;
    array<String^, 2>^ steps_;
    int step_;
    Label ^ title_, ^body_, ^progress_, ^licenseStatus_, ^stepStatus_;
    Button ^ back_, ^next_, ^validate_;
    TextBox ^ licenseKey_, ^apiId_, ^apiHash_, ^phone_, ^code_, ^password_;
    LinkLabel ^ getKeyLink_, ^tgLink_;
    TableLayoutPanel^ tgPanel_;
    Button^ tgSaveCred_;
    FlowLayoutPanel ^ tgPhoneRow_, ^tgCodeRow_, ^tgPasswordRow_;
    FlowLayoutPanel ^ content_, ^bottomBar_;
    Control ^ licRow_, ^chatsBtns_, ^mtBtns_;
    CheckedListBox^ chatsList_;
    CheckBox^ mtAuto_;
    Label ^ mtSteps_, ^parserLabel_;
    // Beta: a channel whose parser request reached the team counts as done; the parser installs itself later.
    System::Collections::Generic::HashSet<String^>^ requestedChats_;
    String^ requestingChat_;
    TableLayoutPanel^ parserStep_;
    ChannelCheck^ check_;
    ComboBox ^ srcCombo_, ^testCombo_, ^symbolCombo_;
    TextBox ^ testBox_, ^exampleBox_;
    Control^ testStep_;
    Label^ testResult_;
    String ^ portalUrl_, ^pendingSaveNote_;
    SnapshotHandler^ snapHandler_;
    JObj^ lastSnap_;
    array<Object^>^ chats_;
    System::Collections::Generic::List<JObj^> ^ chatRows_, ^sources_;
    String ^ mtDataPath_, ^mtExePath_, ^mtChartSymbol_;
    bool loadingChats_, pairingSent_, symbolLoading_;
    System::Windows::Forms::Timer^ pollTimer_;

    void ShowStep(int i) {
        step_ = i;
        title_->Text = steps_[i, 0];
        body_->Text = steps_[i, 1];
        progress_->Text = I18n::F("Step {0} of {1}", i + 1, steps_->GetLength(0));
        back_->Enabled = i > 0;
        next_->Text = i == steps_->GetLength(0) - 1 ? Tr("Finish") : Tr("Next");
        bool lic = i == 0;  // license entry lives on the welcome step
        licRow_->Visible = lic;
        getKeyLink_->Visible = lic;
        licenseStatus_->Visible = lic;
        tgLink_->Visible = i == 2;  // Telegram sign-in step
        tgPanel_->Visible = i == 2;
        chatsList_->Visible = i == 3;  // choose source chats
        chatsBtns_->Visible = i == 3;
        mtAuto_->Visible = i == 4;  // MetaTrader connect
        mtBtns_->Visible = i == 4;
        mtSteps_->Visible = i == 4;
        parserStep_->Visible = i == 5;  // per-channel symbol + parser
        if (i != 5) check_->Visible = false;  // shown for the channel picked on step 5
        testStep_->Visible = i == 6;    // test a sample
        stepStatus_->Visible = !lic;
        if (pollTimer_ != nullptr) { if (i == 5) pollTimer_->Start(); else pollTimer_->Stop(); }
        UpdateStepStatus();
        UpdateNav();
        if (i == 3 && client_ != nullptr && client_->Connected) {
            client_->Call("telegram.chats", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnChats));
            client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSources));
        }
        if (i == 4 && client_ != nullptr && client_->Connected) {
            client_->Call("mt5.detectTerminals", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnTerminals));
            client_->Call("settings.get", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnMtSettings));
        }
        if (i == 5 && client_ != nullptr && client_->Connected) {
            client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSourcesForParser));
            client_->Call("mt5.status", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSymbols));  // load broker symbols
        }
        if (i == 6 && client_ != nullptr && client_->Connected)
            client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSourcesForTest));
    }

    void OnSnapshot(JObj^ s) {
        lastSnap_ = s;
        AutoPair();
        UpdateStepStatus();
        UpdateNav();
    }

    // Pair the single MT5 account automatically: when the terminal requests pairing and nothing is bound yet,
    // approve it with the pending login (no manual step). Supports one account for now.
    void AutoPair() {
        if (lastSnap_ == nullptr || client_ == nullptr) return;
        JObj^ pending = J::Obj(J::Obj(lastSnap_, "bridge"), "pairingPending");
        if (pending != nullptr && J::Obj(lastSnap_, "account") == nullptr) {
            if (!pairingSent_) {
                pairingSent_ = true;
                JObj^ p = J::New();
                p["confirmLogin"] = J::Str(pending, "login");
                client_->Call("mt5.approvePairing", p);
            }
        } else {
            pairingSent_ = false;  // reset once bound or no request
        }
    }

    // Live "is the connection good?" line for the current step, so setup can be confirmed without leaving the wizard.
    void UpdateStepStatus() {
        if (stepStatus_ == nullptr || !stepStatus_->Visible) return;
        if (lastSnap_ == nullptr) {
            stepStatus_->Text = Tr("Live status will appear here once the engine is connected.");
            stepStatus_->ForeColor = Theme::TextMuted;
            return;
        }
        String^ text; Color color = Theme::TextMuted;
        if (step_ == 2) {  // Telegram
            String^ st = J::Str(J::Obj(lastSnap_, "telegram"), "state");
            String^ user = J::Str(J::Obj(lastSnap_, "telegram"), "user");
            // only the sign-in step Telegram is waiting for is shown
            const bool ready = st == "Ready";
            L::ShowField(apiId_, !ready);
            L::ShowField(apiHash_, !ready);
            L::ShowField(tgSaveCred_, !ready);
            L::ShowField(tgPhoneRow_, !ready && st != "WaitCode" && st != "WaitPassword" && st != "LibraryMissing");
            L::ShowField(tgCodeRow_, st == "WaitCode");
            L::ShowField(tgPasswordRow_, st == "WaitPassword");
            if (st == "Ready") { text = user != "" ? I18n::F("Telegram connected as {0}", user) : Tr("Telegram connected"); color = Theme::Success; }
            else if (st == "LibraryMissing") { text = Tr("Telegram library missing - reinstall the app"); color = Theme::Danger; }
            else if (st == "NotConfigured" || st == "") { text = Tr("Telegram not set up yet - enter your API ID/hash above and sign in"); color = Theme::Warning; }
            else { text = "Telegram: " + I18n::Engine(st) + "..."; color = Theme::Warning; }
        } else if (step_ == 3) {  // Sources
            int n = J::Int(J::Obj(lastSnap_, "telegram"), "sources");
            text = n > 0 ? I18n::F("{0} source chat(s) selected", n) : Tr("No source chats yet - tick the chats above that you want to copy.");
            color = n > 0 ? Theme::Success : Theme::Warning;
        } else if (step_ == 4) {  // MT5 connection
            JObj^ br = J::Obj(lastSnap_, "bridge");
            JObj^ acc = J::Obj(lastSnap_, "account");
            if (acc != nullptr && J::Bool(br, "healthy")) {
                text = I18n::F("MetaTrader connected - account #{0}", J::Str(J::Obj(acc, "account"), "login"));
                color = Theme::Success;
            } else {
                text = I18n::F("MetaTrader not connected ({0}) - use Detect & start MetaTrader below", I18n::Engine(J::Str(br, "status")));
                color = Theme::Warning;
            }
        } else if (step_ == 5) {  // Account + symbols imported from MT5
            JObj^ br = J::Obj(lastSnap_, "bridge");
            JObj^ acc = J::Obj(lastSnap_, "account");
            int syms = J::Int(br, "symbols");
            if (acc != nullptr && J::Bool(br, "healthy")) {
                text = I18n::F("{0} symbol(s) imported from MetaTrader. Map providers to broker symbols (e.g. GOLD -> XAUUSD) on this page.", syms);
                color = syms > 0 ? Theme::Success : Theme::Warning;
            } else {
                text = Tr("Connect MetaTrader first (previous step); symbols then import automatically.");
                color = Theme::Warning;
            }
        } else {
            text = "";
        }
        stepStatus_->Text = text;
        stepStatus_->ForeColor = color;
    }

    void OnLink(Object^ sender, EventArgs^) {
        LinkLabel^ l = safe_cast<LinkLabel^>(sender);
        String^ url = l->Tag->ToString();
        try { Diagnostics::Process::Start(url); }
        catch (Exception^) { MessageBox::Show(this, Tr("Open this link:\r\n") + url, "Pipkite"); }
    }

    // Inline Telegram sign-in: the same engine methods the Sources page uses; the status line reflects progress.
    void OnSaveCred(Object^, EventArgs^) {
        if (apiId_->Text->Trim() == "" || apiHash_->Text->Trim() == "") { stepStatus_->Text = Tr("Enter both API ID and API hash from my.telegram.org."); return; }
        JObj^ p = J::New();
        p["apiId"] = apiId_->Text->Trim();
        p["apiHash"] = apiHash_->Text->Trim();
        client_->Call("telegram.setCredentials", p);
        apiHash_->Clear();
        stepStatus_->Text = Tr("Credentials saved. Enter your phone number and press Send code.");
    }
    void OnPhone(Object^, EventArgs^) {
        if (phone_->Text->Trim() == "") { stepStatus_->Text = Tr("Enter your phone number in international format (+...)."); return; }
        JObj^ p = J::New();
        p["phone"] = phone_->Text->Trim();
        client_->Call("telegram.phone", p);
        stepStatus_->Text = Tr("Code requested. Check Telegram, then enter the login code.");
    }
    void OnCode(Object^, EventArgs^) {
        if (code_->Text->Trim() == "") { stepStatus_->Text = Tr("Enter the login code Telegram sent you."); return; }
        JObj^ p = J::New();
        p["code"] = code_->Text->Trim();
        client_->Call("telegram.code", p);
        code_->Clear();
    }
    void OnPassword(Object^, EventArgs^) {
        JObj^ p = J::New();
        p["password"] = password_->Text;
        client_->Call("telegram.password", p);
        password_->Clear();
    }

    // Step 3: source chats
    void OnRefreshChats(Object^, EventArgs^) {
        if (client_ != nullptr) client_->Call("telegram.chats", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnChats));
    }
    void OnChats(bool ok, Object^ result, String^ error) {
        if (!ok) return;
        chats_ = J::Arr(result);
        chatRows_ = gcnew System::Collections::Generic::List<JObj^>();
        loadingChats_ = true;  // suppress ItemCheck while we fill
        chatsList_->Items->Clear();
        for each (Object ^ o in chats_) {
            JObj^ c = J::Obj(o);
            String^ type = J::Str(c, "type");
            String^ label = J::Str(c, "title") + "   (" + (type == "channel" ? "channel" : "group") + ")";
            chatRows_->Add(c);
            chatsList_->Items->Add(label, HasSource(J::Str(c, "chatId")));  // tick ones already saved as sources
        }
        loadingChats_ = false;
        if (chatsList_->Items->Count == 0) stepStatus_->Text = Tr("No chats yet. Make sure you're signed in to Telegram (previous step), then Refresh.");
    }
    // Checking a chat adds it (a new one copies after Start copying on step 5); unchecking pauses it and keeps its settings. Only that chat is sent.
    void OnChatItemCheck(Object^, ItemCheckEventArgs^ e) {
        if (loadingChats_ || chatRows_ == nullptr || e->Index < 0 || e->Index >= chatRows_->Count) return;
        if (sources_ == nullptr) {  // channels not loaded yet: don't guess
            e->NewValue = e->CurrentValue;
            stepStatus_->ForeColor = Theme::Warning;
            stepStatus_->Text = Tr("Still loading your channels - tick it again in a moment.");
            return;
        }
        JObj^ c = chatRows_[e->Index];
        const bool willCheck = e->NewValue == System::Windows::Forms::CheckState::Checked;
        JObj^ p = J::New();
        p["chatId"] = J::Str(c, "chatId");
        if (willCheck) {
            p["title"] = J::Str(c, "title");
            p["chatType"] = J::Str(c, "type");
        } else {
            p["enabled"] = false;
        }
        pendingSaveNote_ = willCheck ? I18n::F("Added {0}", J::Str(c, "title")) : I18n::F("Paused {0} (its settings are kept)", J::Str(c, "title"));
        client_->Call(willCheck ? "sources.add" : "source.update", p, gcnew ResponseHandler(this, &FirstRunWizard::OnSourcesSaved));
    }
    // the channels being copied (paused ones keep their settings but aren't listed)
    static System::Collections::Generic::List<JObj^>^ CopiedChannels(Object^ result) {
        System::Collections::Generic::List<JObj^>^ list = gcnew System::Collections::Generic::List<JObj^>();
        for each (Object ^ o in J::Arr(result))
            if (J::Bool(J::Obj(o), "enabled", true)) list->Add(J::Obj(o));
        return list;
    }
    void OnSources(bool ok, Object^ result, String^ error) {
        if (!ok) return;
        sources_ = CopiedChannels(result);
        UpdateStepStatus();
        UpdateNav();
    }
    bool HasSource(String^ chatId) {  // sources_ holds only the copied channels
        if (sources_ == nullptr) return false;
        for each (JObj ^ b in sources_) if (J::Str(b, "chatId") == chatId) return true;
        return false;
    }
    void OnSourcesSaved(bool ok, Object^ result, String^ error) {
        if (!ok) {
            stepStatus_->ForeColor = Theme::Danger;
            stepStatus_->Text = Tr("Could not save: ") + I18n::Engine(error);
        } else {
            stepStatus_->ForeColor = Theme::Success;
            stepStatus_->Text = pendingSaveNote_;
        }
        client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnSources));  // what was really saved
    }

    // Step 4: MetaTrader
    void OnMtSettings(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ s = J::Obj(result);
        mtAuto_->Checked = J::Str(s, "mt5.autoLaunch", "false") == "true";
        mtChartSymbol_ = J::Str(s, "mt5.chartSymbol");  // the EA's chart symbol, from settings (not hardcoded)
    }
    void OnTerminals(bool ok, Object^ result, String^) {
        if (!ok) return;
        mtDataPath_ = ""; mtExePath_ = "";
        for each (Object ^ o in J::Arr(result)) {
            JObj^ t = J::Obj(o);
            if (J::Bool(t, "exeFound")) { mtDataPath_ = J::Str(t, "dataPath"); mtExePath_ = J::Str(t, "exePath"); break; }
        }
        if (mtExePath_ == "") stepStatus_->Text = Tr("No MetaTrader 5 terminal found for this Windows user. Install it from your broker and open it once.");
    }
    void OnAutoToggle(Object^, EventArgs^) {}
    void OnMtStart(Object^, EventArgs^) {
        if (String::IsNullOrEmpty(mtExePath_)) { stepStatus_->Text = Tr("No MetaTrader terminal detected. Install MetaTrader 5 and open it once, then Detect again."); return; }
        if (MessageBox::Show(this, Tr("Pipkite will install its EA into this terminal and open MetaTrader with the EA on a chart. "
                                   "Once the account is paired, new signals are copied to it (Pause copying stops them). Continue?"),
                             Tr("Start MetaTrader"), MessageBoxButtons::OKCancel, MessageBoxIcon::Information) != System::Windows::Forms::DialogResult::OK)
            return;
        String^ chart = mtChartSymbol_ != nullptr && mtChartSymbol_ != "" ? mtChartSymbol_ : "EURUSD";  // EA chart only; capture symbol is per-channel from the terminal
        JObj^ p = J::New();
        p["dataPath"] = mtDataPath_;
        p["exePath"] = mtExePath_;
        p["chartSymbol"] = chart;
        client_->Call("mt5.launch", p);
        if (mtAuto_->Checked) {
            JObj^ v = J::New();
            v["mt5.autoLaunch"] = "true";
            v["mt5.dataPath"] = mtDataPath_;
            v["mt5.exePath"] = mtExePath_;
            v["mt5.chartSymbol"] = chart;
            JObj^ sp = J::New();
            sp["values"] = v;
            client_->Call("settings.save", sp);
        }
        stepStatus_->ForeColor = Theme::TextMuted;
        stepStatus_->Text = Tr("Starting MetaTrader... log in to your broker and enable Algo Trading. Pipkite will pair the account automatically.");
    }
    // Step 5: per-channel symbol + parser + request
    void OnSourcesForParser(bool ok, Object^ result, String^) {
        if (!ok) return;
        sources_ = CopiedChannels(result);
        srcCombo_->Items->Clear();
        for each (JObj ^ b in sources_) srcCombo_->Items->Add(J::Str(b, "title"));
        if (srcCombo_->Items->Count > 0) srcCombo_->SelectedIndex = 0;
        else parserLabel_->Text = Tr("No source chats yet - add some on the previous step.");
        UpdateNav();
    }
    // Poll on the per-channel step: ask the backend to pull/install new parsers, then refresh status (without
    // rebuilding the dropdown, so the user's selection and typed symbol/example are preserved).
    void OnPollTick(Object^, EventArgs^) {
        if (step_ != 5 || client_ == nullptr || !client_->Connected) return;
        client_->Call("updates.check", nullptr);
        client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnParserPoll));
    }
    void OnParserPoll(bool ok, Object^ result, String^) {
        if (!ok) return;
        sources_ = CopiedChannels(result);
        OnSrcChanged(nullptr, nullptr);  // refresh the current channel's parser label
        UpdateNav();
    }
    bool AllParsersInstalledOrRequested() {
        if (sources_ == nullptr || sources_->Count == 0) return false;
        for each (JObj ^ b in sources_)
            if (J::Str(b, "activeParserVersion") == "" && J::Str(b, "template") == "" && !requestedChats_->Contains(J::Str(b, "chatId"))) return false;
        return true;
    }
    void OnSymbols(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ r = J::Obj(result);
        String^ keep = symbolCombo_->Text;
        symbolLoading_ = true;
        symbolCombo_->Items->Clear();
        symbolCombo_->Items->Add(SymbolPickerDialog::AnySymbol);
        array<Object^>^ catalog = J::Arr(r, "catalog");  // every broker symbol (names only)
        if (catalog != nullptr && catalog->Length > 0) {
            for each (Object ^ o in catalog) { String^ n = o->ToString(); if (n != "") symbolCombo_->Items->Add(n); }
        } else {
            for each (Object ^ o in J::Arr(r, "symbols")) { String^ n = J::Str(J::Obj(o), "name"); if (n != "") symbolCombo_->Items->Add(n); }
        }
        symbolCombo_->Text = keep;  // re-select previous choice if still present
        if (symbolCombo_->SelectedIndex < 0) symbolCombo_->SelectedIndex = 0;
        symbolLoading_ = false;
        if (symbolCombo_->Items->Count == 1)
            stepStatus_->Text = Tr("No symbols from MetaTrader yet - connect it on the previous step; symbols import automatically.");
    }
    void OnSrcChanged(Object^, EventArgs^) {
        int idx = srcCombo_->SelectedIndex;
        if (sources_ == nullptr || idx < 0 || idx >= sources_->Count) return;
        JObj^ b = sources_[idx];
        String^ active = J::Str(b, "activeParserVersion");
        String^ tmpl = J::Str(b, "template");
        if (active != "") { parserLabel_->ForeColor = Theme::Success; parserLabel_->Text = I18n::F("Parser installed and active ({0}).", active); }
        else if (tmpl != "") { parserLabel_->ForeColor = Theme::Warning; parserLabel_->Text = I18n::F("Parser '{0}' assigned but not installed yet - waiting for the backend...", tmpl); }
        else if (requestedChats_->Contains(J::Str(b, "chatId"))) { parserLabel_->ForeColor = Theme::Success; parserLabel_->Text = Tr("Parser requested - it installs automatically when it's ready. You can continue."); }
        else { parserLabel_->ForeColor = Theme::TextMuted; parserLabel_->Text = Tr("No format yet: below is what Pipkite reads in it. Or request a custom parser (the team builds it, and it installs automatically, no restart)."); }
        if (step_ == 5) check_->ShowChannel(client_, b);
        symbolLoading_ = true;  // show this channel's symbol without saving it again
        String^ sym = J::Str(b, "tradeSymbol");
        symbolCombo_->Text = sym == "" ? SymbolPickerDialog::AnySymbol : sym;
        if (symbolCombo_->SelectedIndex < 0 && symbolCombo_->Items->Count > 0) symbolCombo_->SelectedIndex = 0;
        symbolLoading_ = false;
    }
    void OnSymbolPicked(Object^, EventArgs^) {
        int idx = srcCombo_->SelectedIndex;
        if (symbolLoading_ || sources_ == nullptr || idx < 0 || idx >= sources_->Count || symbolCombo_->SelectedIndex < 0) return;
        String^ sym = symbolCombo_->SelectedIndex == 0 ? "" : symbolCombo_->Text;
        JObj^ b = sources_[idx];
        if (sym == J::Str(b, "tradeSymbol")) return;
        b["tradeSymbol"] = sym;
        JObj^ p = J::New();
        p["chatId"] = J::Str(b, "chatId");
        p["tradeSymbol"] = sym;
        pendingSaveNote_ = sym == "" ? I18n::F("{0} trades each message's own symbol.", J::Str(b, "title")) : I18n::F("{0} trades {1} only.", J::Str(b, "title"), sym);
        client_->Call("source.update", p, gcnew ResponseHandler(this, &FirstRunWizard::OnSymbolSaved));
    }
    void OnSymbolSaved(bool ok, Object^, String^ error) {
        stepStatus_->ForeColor = ok ? Theme::Success : Theme::Danger;
        stepStatus_->Text = ok ? pendingSaveNote_ : Tr("Could not save the symbol: ") + I18n::Engine(error);
    }
    void OnCheckChanged(Object^, EventArgs^) { client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnParserPoll)); }
    void OnDetectFormat(Object^, EventArgs^) {
        int idx = srcCombo_->SelectedIndex;
        if (sources_ == nullptr || idx < 0 || idx >= sources_->Count) { stepStatus_->ForeColor = Theme::Warning; stepStatus_->Text = Tr("Add and pick a channel first."); return; }
        JObj^ b = sources_[idx];
        FormatDialog^ d = gcnew FormatDialog(client_, J::Str(b, "chatId"), J::Str(b, "title"), exampleBox_->Text);
        if (d->ShowDialog(this) != System::Windows::Forms::DialogResult::OK) return;
        stepStatus_->ForeColor = Theme::Success;
        stepStatus_->Text = I18n::F("{0} now uses the format you picked. Its signals are not copied until you press Start copying.", J::Str(b, "title"));
        check_->Recheck();
        client_->Call("sources.list", nullptr, gcnew ResponseHandler(this, &FirstRunWizard::OnParserPoll));
    }
    void OnRequestParser(Object^, EventArgs^) {
        int idx = srcCombo_->SelectedIndex;
        if (sources_ == nullptr || idx < 0 || idx >= sources_->Count) { stepStatus_->ForeColor = Theme::Warning; stepStatus_->Text = Tr("Add and pick a channel first."); return; }
        JObj^ b = sources_[idx];
        String^ sym = symbolCombo_->SelectedIndex > 0 ? symbolCombo_->Text->Trim() : "";
        String^ example = exampleBox_->Text->Trim();
        JObj^ p = J::New();
        p["chatId"] = J::Str(b, "chatId");
        p["title"] = J::Str(b, "title");
        String^ note = sym != "" ? Tr("Capture symbol: ") + sym : Tr("Capture: (any symbol this channel posts)");
        if (example != "") note += Tr("\r\nExample message:\r\n") + example;
        p["note"] = note;
        requestingChat_ = J::Str(b, "chatId");
        client_->Call("parser.requestCustom", p, gcnew ResponseHandler(this, &FirstRunWizard::OnParserRequested));
        stepStatus_->ForeColor = Theme::TextMuted;
        stepStatus_->Text = I18n::F("Sending parser request for {0}...", J::Str(b, "title"));
    }
    void OnParserRequested(bool ok, Object^ result, String^ error) {
        if (!ok) { stepStatus_->ForeColor = Theme::Danger; stepStatus_->Text = Tr("Request failed: ") + I18n::Engine(error); return; }
        JObj^ r = J::Obj(result);
        if (J::Bool(r, "submitted")) {
            if (requestingChat_ != nullptr) requestedChats_->Add(requestingChat_);
            stepStatus_->ForeColor = Theme::Success;
            stepStatus_->Text = AllParsersInstalledOrRequested()
                                    ? Tr("Parser requested. You can continue: we build it and it installs automatically (no restart) - "
                                      "until then signals from this channel aren't copied.")
                                    : Tr("Parser requested. Request one for each of your other channels too, then continue.");
            OnSrcChanged(nullptr, nullptr);
            UpdateNav();
        } else {
            stepStatus_->ForeColor = Theme::Danger;
            stepStatus_->Text = I18n::F("Couldn't reach the backend (HTTP {0}). Check your license key (step 1) and that the backend is running, then try again.", J::Str(r, "status", "?"));
        }
    }

    // Step 6: test a sample
    void OnSourcesForTest(bool ok, Object^ result, String^) {
        if (!ok) return;
        sources_ = CopiedChannels(result);
        testCombo_->Items->Clear();
        for each (JObj ^ b in sources_) testCombo_->Items->Add(J::Str(b, "title"));
        if (testCombo_->Items->Count > 0) testCombo_->SelectedIndex = 0;
    }
    void OnTest(Object^, EventArgs^) {
        int idx = testCombo_->SelectedIndex;
        if (sources_ == nullptr || idx < 0 || idx >= sources_->Count) { testResult_->ForeColor = Theme::Warning; testResult_->Text = Tr("Pick a channel first (add sources on step 3)."); return; }
        if (testBox_->Text->Trim() == "") { testResult_->ForeColor = Theme::Warning; testResult_->Text = Tr("Paste a sample message to test."); return; }
        JObj^ p = J::New();
        p["chatId"] = J::Str(sources_[idx], "chatId");
        p["text"] = testBox_->Text;
        testResult_->ForeColor = Theme::TextMuted;
        testResult_->Text = Tr("Testing...");
        client_->Call("source.testParse", p, gcnew ResponseHandler(this, &FirstRunWizard::OnTested));
    }
    void OnTested(bool ok, Object^ result, String^ error) {
        if (!ok) { testResult_->ForeColor = Theme::Danger; testResult_->Text = Tr("Test failed: ") + I18n::Engine(error); return; }
        JObj^ r = J::Obj(result);
        if (!J::Bool(r, "parsed")) { testResult_->ForeColor = Theme::Warning; testResult_->Text = I18n::Engine(J::Str(r, "message")); return; }
        JObj^ sig = J::Obj(r, "signal");
        String^ status = J::Str(sig, "status");
        bool good = status == "Valid" || status == "Complete";
        String^ txt = Tr("Parser: ") + J::Str(r, "parser") + "\r\n" + Tr("Status: ") + I18n::Engine(status);
        if (J::Str(sig, "symbol") != "") txt += "\r\n" + Tr("Symbol: ") + J::Str(sig, "symbol");
        if (J::Str(sig, "side") != "") txt += Tr("   Side: ") + J::Str(sig, "side");
        array<Object^>^ diags = J::Arr(sig, "diagnostics");
        if (diags != nullptr && diags->Length > 0) {
            txt += "\r\n" + Tr("Notes:");
            for each (Object ^ d in diags) txt += "\r\n  - " + I18n::Engine(d->ToString());
        }
        testResult_->ForeColor = good ? Theme::Success : Theme::Warning;
        testResult_->Text = txt;
    }

    void OnMtPair(Object^, EventArgs^) {
        JObj^ pending = lastSnap_ != nullptr ? J::Obj(J::Obj(lastSnap_, "bridge"), "pairingPending") : nullptr;
        if (pending == nullptr) {
            stepStatus_->ForeColor = Theme::Warning;
            stepStatus_->Text = Tr("No pairing request yet. Start MetaTrader and log in to your broker account first.");
            return;
        }
        String^ typed = Prompt::Ask(this, Tr("Approve pairing"),
                                    I18n::F("Destination account #{0} on {1}. Type the account number to bind Pipkite to this terminal:", J::Str(pending, "login"),
                                            J::Str(pending, "server")),
                                    "", false);
        if (typed == nullptr) return;
        JObj^ p = J::New();
        p["confirmLogin"] = typed->Trim();
        client_->Call("mt5.approvePairing", p);
        stepStatus_->Text = Tr("Approving pairing... watch for 'MetaTrader connected' below.");
    }

    void OnSettings(bool ok, Object^ result, String^ error) {
        if (!ok) return;
        JObj^ s = J::Obj(result);
        portalUrl_ = J::Str(s, "license.portalUrl");
        if (String::IsNullOrEmpty(portalUrl_)) portalUrl_ = kDefaultPortal;
        String^ key = J::Str(s, "license.key");
        if (key != "") {
            licenseKey_->Text = key;
            licenseStatus_->Text = Tr("A license key is already saved. You can re-check it with Validate & save.");
        }
        // Prefill everything the user entered before, so they can see it again (login code is never saved).
        String^ apiId = J::Str(s, "telegram.apiId");
        if (apiId != "" && apiId != "0") apiId_->Text = apiId;
        apiHash_->Text = J::Str(s, "telegram.apiHash");
        phone_->Text = J::Str(s, "telegram.phone");
    }

    void OnGetKey(Object^, EventArgs^) {
        String^ url = String::IsNullOrEmpty(portalUrl_) ? kDefaultPortal : portalUrl_;
        try {
            Diagnostics::Process::Start(url);
        } catch (Exception^) {
            MessageBox::Show(this, Tr("Open this link to generate a free license key:\r\n") + url, Tr("Get a license key"));
        }
    }

    void OnValidateLicense(Object^, EventArgs^) {
        String^ key = licenseKey_->Text->Trim();
        if (key == "") {
            licenseStatus_->ForeColor = Theme::Warning;
            licenseStatus_->Text = Tr("Enter a license key, or use the link above to generate one for free.");
            return;
        }
        licenseStatus_->ForeColor = Theme::TextMuted;
        licenseStatus_->Text = Tr("Validating with the backend...");
        JObj^ p = J::New();
        p["key"] = key;
        client_->Call("license.validate", p, gcnew ResponseHandler(this, &FirstRunWizard::OnValidated));
    }

    void OnValidated(bool ok, Object^ result, String^ error) {
        if (!ok) {
            licenseStatus_->ForeColor = Theme::Danger;
            licenseStatus_->Text = Tr("Could not reach the backend: ") + I18n::Engine(error);
            return;
        }
        JObj^ r = J::Obj(result);
        if (!J::Bool(r, "valid")) {
            licenseStatus_->ForeColor = Theme::Danger;
            licenseStatus_->Text = I18n::F("That key was not accepted ({0}). It was not saved.", I18n::Engine(J::Str(r, "error", "invalid")));
            return;
        }
        JObj^ v = J::New();
        v["license.key"] = licenseKey_->Text->Trim();
        JObj^ p = J::New();
        p["values"] = v;
        client_->Call("settings.save", p);
        JObj^ info = J::Obj(r, "info");
        String^ who = info != nullptr ? J::Str(info, "customerName") : "";
        licenseStatus_->ForeColor = Theme::Success;  // valid -> green
        licenseStatus_->Text = Tr("License valid and saved. Backend features are now enabled.") + (who != "" ? " " + I18n::F("Licensed to: {0}.", who) : "");
    }
    void OnNext(Object^, EventArgs^) {
        if (step_ + 1 < steps_->GetLength(0)) ShowStep(step_ + 1);
        else Finish();
    }
    void OnBack(Object^, EventArgs^) {
        if (step_ > 0) ShowStep(step_ - 1);
    }
    void OnClose(Object^, EventArgs^) { Finish(); }

    // Each step requires the previous one: Next is disabled until the current step's prerequisite is met.
    bool StepComplete(int i) {
        if (i == 2) return lastSnap_ != nullptr && J::Str(J::Obj(lastSnap_, "telegram"), "state") == "Ready";  // signed in
        if (i == 3) return sources_ != nullptr && sources_->Count > 0;                                         // at least one source
        if (i == 4) return lastSnap_ != nullptr && J::Bool(J::Obj(lastSnap_, "bridge"), "healthy") && J::Obj(lastSnap_, "account") != nullptr;  // MT5 paired
        if (i == 5) return AllParsersInstalledOrRequested();  // every channel has a parser, or its request reached the team
        return true;  // license / intro / test are not hard gates
    }
    void UpdateNav() {
        bool last = step_ == steps_->GetLength(0) - 1;
        next_->Enabled = last || StepComplete(step_);
        next_->Text = last ? Tr("Finish") : StepComplete(step_) ? Tr("Next") : Tr("Next (finish this step)");
    }
    void Finish() {
        if (pollTimer_ != nullptr) pollTimer_->Stop();
        if (client_ != nullptr && snapHandler_ != nullptr) {
            client_->SnapshotReceived -= snapHandler_;
            snapHandler_ = nullptr;
        }
        JObj^ v = J::New();
        v["ui.firstRunComplete"] = "true";
        JObj^ p = J::New();
        p["values"] = v;
        if (client_ != nullptr) client_->Call("settings.save", p);
        Close();
    }
};

}  // namespace PipkiteUI
