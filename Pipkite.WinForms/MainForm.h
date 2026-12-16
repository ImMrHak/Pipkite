#pragma once
// Main window: persistent top bar (Live/Paused badge, account suffix and server, connection
// status, Pause copying), keyboard-navigable sidebar, pages, tray icon. Closing minimizes to the tray;
// Exit stops the engine after an orderly shutdown.

#include "DashboardPage.h"
#include "Dialogs.h"
#include "HistoryPage.h"
#include "MetaTraderPage.h"
#include "PolicyPage.h"
#include "RulesPage.h"
#include "SettingsPage.h"
#include "SourcesPage.h"
#include "Tour.h"
#include "Wizard.h"

using namespace Microsoft::Win32;

namespace PipkiteUI {

// Flat status bar in theme colors (no gradients), with a hairline top border.
public ref class FlatStripRenderer : public ToolStripProfessionalRenderer {
protected:
    virtual void OnRenderToolStripBackground(ToolStripRenderEventArgs^ e) override { e->Graphics->FillRectangle(Theme::SurfaceBrush, e->AffectedBounds); }
    virtual void OnRenderToolStripBorder(ToolStripRenderEventArgs^ e) override { e->Graphics->DrawLine(Theme::BorderPen, 0, 0, e->ToolStrip->Width, 0); }
    virtual void OnRenderItemText(ToolStripItemTextRenderEventArgs^ e) override {
        e->TextColor = Theme::TextMuted;
        e->TextFont = Theme::Small;
        ToolStripProfessionalRenderer::OnRenderItemText(e);
    }
};

public ref class MainForm : public Form {
public:
    MainForm(bool startMinimized) {
        startMinimized_ = startMinimized;
        minimizeToTray_ = true;
        frameWatch_ = gcnew Diagnostics::Stopwatch();
        notifications_ = true;
        Text = "Pipkite";
        AutoScaleMode = Windows::Forms::AutoScaleMode::Dpi;
        AutoScaleDimensions = SizeF(96, 96);
        Size = Drawing::Size(1280, 800);
        MinimumSize = Drawing::Size(1024, 640);
        StartPosition = FormStartPosition::CenterScreen;
        Font = Theme::Body;
        KeyPreview = true;
        try {
            Icon = System::Drawing::Icon::ExtractAssociatedIcon(Application::ExecutablePath);
        } catch (Exception^) {
        }

        client_ = gcnew EngineClient(this);
        client_->SnapshotReceived += gcnew SnapshotHandler(this, &MainForm::OnSnapshot);
        client_->NotificationReceived += gcnew NotificationHandler(this, &MainForm::OnNotification);
        client_->ConnectionChanged += gcnew ConnectionHandler(this, &MainForm::OnConnection);

        // top bar
        top_ = gcnew Panel();
        top_->Dock = DockStyle::Top;
        top_->Height = 64;
        top_->Tag = "surface";
        top_->Padding = Windows::Forms::Padding(18, 0, 18, 0);
        // Full-width, responsive top bar: brand on the left, status badges stretch in the middle, action
        // buttons pinned right. A TableLayoutPanel (auto | 100% | auto) absorbs the window width dynamically.
        TableLayoutPanel^ bar = gcnew TableLayoutPanel();
        bar->Dock = DockStyle::Fill;
        bar->ColumnCount = 3;
        bar->RowCount = 1;
        bar->Tag = "surface";
        bar->ColumnStyles->Add(gcnew ColumnStyle(SizeType::AutoSize));
        bar->ColumnStyles->Add(gcnew ColumnStyle(SizeType::Percent, 100));
        bar->ColumnStyles->Add(gcnew ColumnStyle(SizeType::AutoSize));
        bar->RowStyles->Add(gcnew RowStyle(SizeType::Percent, 100));  // single full-height row so children vertically centre

        BrandMark^ mark = gcnew BrandMark();
        mark->Margin = Windows::Forms::Padding(0, 0, 10, 0);
        Label^ brand = L::Text("Pipkite", "h2");
        brand->AutoSize = true;
        brand->Margin = Windows::Forms::Padding(0);
        FlowLayoutPanel^ leftGroup = gcnew FlowLayoutPanel();
        leftGroup->AutoSize = true;
        leftGroup->WrapContents = false;
        leftGroup->Margin = Windows::Forms::Padding(0);
        leftGroup->Anchor = AnchorStyles::Left;  // vertically centred, left-aligned
        leftGroup->Tag = "surface";
        leftGroup->Controls->Add(mark);
        leftGroup->Controls->Add(brand);

        modeBadge_ = gcnew Badge();
        accountBadge_ = gcnew Badge();
        connBadge_ = gcnew Badge();
        for each (Badge ^ b in gcnew array<Badge^>{modeBadge_, accountBadge_, connBadge_}) b->Margin = Windows::Forms::Padding(0, 0, 10, 0);
        FlowLayoutPanel^ midGroup = gcnew FlowLayoutPanel();
        midGroup->AutoSize = true;
        midGroup->WrapContents = false;
        midGroup->Margin = Windows::Forms::Padding(16, 0, 16, 0);
        midGroup->Anchor = AnchorStyles::None;  // centred in the stretchy middle column -> balanced, full-width
        midGroup->Tag = "surface";
        midGroup->Controls->Add(modeBadge_);
        midGroup->Controls->Add(accountBadge_);
        midGroup->Controls->Add(connBadge_);

        pauseBtn_ = L::Btn(Tr("Pause copying"), "danger", Tr("Stop copying new signals. Orders already sent can still fill; this never closes open trades."));
        pauseBtn_->Margin = Windows::Forms::Padding(0);
        pauseBtn_->Click += gcnew EventHandler(this, &MainForm::OnPause);
        FlowLayoutPanel^ rightGroup = gcnew FlowLayoutPanel();
        rightGroup->FlowDirection = FlowDirection::RightToLeft;  // first added sits rightmost
        rightGroup->AutoSize = true;
        rightGroup->WrapContents = false;
        rightGroup->Margin = Windows::Forms::Padding(0);
        rightGroup->Anchor = AnchorStyles::Right;
        rightGroup->Tag = "surface";
        rightGroup->Controls->Add(pauseBtn_);

        L::Tip(modeBadge_, Tr("Live: copying is active. Not ready: something still needs setting up (see the Dashboard). Paused: you paused copying."));
        L::Tip(accountBadge_, Tr("The MetaTrader account orders are sent to."));
        L::Tip(connBadge_, Tr("Connection status: your Telegram sign-in and the MetaTrader bridge."));

        bar->Controls->Add(leftGroup, 0, 0);
        bar->Controls->Add(midGroup, 1, 0);
        bar->Controls->Add(rightGroup, 2, 0);
        top_->Controls->Add(bar);
        Divider^ topLine = gcnew Divider();  // hairline under the top bar

        // navigation
        nav_ = gcnew Panel();
        nav_->Dock = DockStyle::Left;
        nav_->Width = 220;
        nav_->Tag = "surface";
        nav_->Padding = Windows::Forms::Padding(0, 12, 0, 0);
        Label^ navFooter = L::Text(I18n::F("Version {0}", "1.1.2"), "muted");
        navFooter->Dock = DockStyle::Bottom;
        navFooter->AutoSize = false;
        navFooter->Height = 34;
        navFooter->Padding = Windows::Forms::Padding(24, 0, 0, 12);
        navFooter->Font = Theme::Small;
        nav_->Controls->Add(navFooter);
        Divider^ navLine = gcnew Divider();  // hairline between sidebar and content
        navLine->Dock = DockStyle::Left;
        content_ = gcnew Panel();
        content_->Dock = DockStyle::Fill;

        pages_ = gcnew array<PageBase^>{gcnew DashboardPage(), gcnew SourcesPage(), gcnew MetaTraderPage(), gcnew RulesPage(), gcnew PolicyPage(), gcnew HistoryPage(),
                                        gcnew SettingsPage()};
        array<String^>^ names = {Tr("Dashboard"), Tr("Telegram sources"), "MetaTrader", Tr("Signal rules"), Tr("Execution policy"), Tr("History"), Tr("Settings")};
        pageNames_ = names;
        toursSeen_ = "";
        tourTimer_ = gcnew Windows::Forms::Timer();
        tourTimer_->Interval = 700;  // let the page load its data and settle its layout first
        tourTimer_->Tick += gcnew EventHandler(this, &MainForm::OnTourTick);
        array<String^>^ glyphs = {L"\xE80F", L"\xE8BD", L"\xE7F4", L"\xE943", L"\xE72E", L"\xE81C", L"\xE713"};
        navButtons_ = gcnew array<NavButton^>(pages_->Length);
        for (int i = pages_->Length - 1; i >= 0; --i) {
            NavButton^ b = gcnew NavButton(glyphs[i], names[i]);
            b->TabIndex = i;
            b->AccessibleDescription = "Ctrl+" + (i + 1);
            b->Click += gcnew EventHandler(this, &MainForm::OnNav);
            navButtons_[i] = b;
            nav_->Controls->Add(b);
            pages_[i]->Client = client_;
            pages_[i]->Visible = false;
            content_->Controls->Add(pages_[i]);
        }
        status_ = gcnew StatusStrip();
        status_->SizingGrip = true;
        statusText_ = gcnew ToolStripStatusLabel(Tr("Starting..."));
        statusText_->Spring = true;
        statusText_->TextAlign = ContentAlignment::MiddleLeft;
        statusRight_ = gcnew ToolStripStatusLabel("Pipkite 1.1.2");
        status_->Items->Add(statusText_);
        status_->Items->Add(statusRight_);
        status_->Renderer = gcnew FlatStripRenderer();
        status_->Font = Theme::Small;
        status_->Padding = Windows::Forms::Padding(12, 2, 8, 2);

        // shown when a newer Pipkite is on GitHub
        updateText_ = L::Text("");
        updateText_->Margin = Windows::Forms::Padding(0, 8, 16, 0);
        updateNow_ = L::Btn(Tr("Update now"), "accent", Tr("Download the new version, close Pipkite, install it and open it again. Open trades are not touched."));
        updateNow_->Click += gcnew EventHandler(this, &MainForm::OnUpdateNow);
        Button^ updateNotes = L::Btn(Tr("What's new"), nullptr, Tr("Open the release notes in your browser."));
        updateNotes->Click += gcnew EventHandler(this, &MainForm::OnUpdateNotes);
        Button^ updateLater = L::Btn(Tr("Later"), nullptr, Tr("Hide this until Pipkite starts again."));
        updateLater->Click += gcnew EventHandler(this, &MainForm::OnUpdateLater);
        FlowLayoutPanel^ updateRow = gcnew FlowLayoutPanel();
        updateRow_ = updateRow;
        updateRow->WrapContents = false;
        updateRow->Padding = Windows::Forms::Padding(18, 6, 18, 4);
        updateRow->Tag = "surface";
        updateRow->Controls->Add(updateText_);
        updateRow->Controls->Add(updateNow_);
        updateRow->Controls->Add(updateNotes);
        updateRow->Controls->Add(updateLater);
        updateBar_ = gcnew Panel();
        updateBar_->Dock = DockStyle::Top;
        updateBar_->Height = 48;
        updateBar_->Tag = "surface";
        updateBar_->Visible = false;
        updateSweep_ = gcnew SweepLine();
        updateBar_->Controls->Add(updateSweep_);
        updateBar_->Controls->Add(updateRow);  // not docked: it slides down inside the bar
        updateBar_->Resize += gcnew EventHandler(this, &MainForm::OnUpdateBarResize);
        barClock_ = gcnew Diagnostics::Stopwatch();
        barTimer_ = gcnew Windows::Forms::Timer();
        barTimer_->Interval = 16;
        barTimer_->Tick += gcnew EventHandler(this, &MainForm::OnBarTick);

        Controls->Add(content_);
        Controls->Add(navLine);
        Controls->Add(nav_);
        Controls->Add(updateBar_);
        Controls->Add(topLine);
        Controls->Add(top_);
        Controls->Add(status_);

        // tray
        tray_ = gcnew NotifyIcon();
        tray_->Icon = Icon;
        tray_->Text = "Pipkite";
        tray_->Visible = true;
        tray_->DoubleClick += gcnew EventHandler(this, &MainForm::OnTrayOpen);
        Windows::Forms::ContextMenuStrip^ menu = gcnew Windows::Forms::ContextMenuStrip();
        menu->Items->Add(Tr("Open Pipkite"), nullptr, gcnew EventHandler(this, &MainForm::OnTrayOpen));
        trayPause_ = gcnew ToolStripMenuItem(Tr("Pause copying"), nullptr, gcnew EventHandler(this, &MainForm::OnPause));
        menu->Items->Add(trayPause_);
        menu->Items->Add(gcnew ToolStripSeparator());
        menu->Items->Add(Tr("Exit (stop engine)"), nullptr, gcnew EventHandler(this, &MainForm::OnExitMenu));
        menu->Renderer = gcnew ThemedMenuRenderer();
        menu->Font = Theme::Body;
        tray_->ContextMenuStrip = menu;

        DashboardPage::OpenDetail = gcnew DetailRequest(this, &MainForm::OpenDetail);
        DashboardPage::Navigate = gcnew GoToPage(this, &MainForm::ShowPage);
        SettingsPage::ThemeChangeRequested = gcnew ThemeRequest(this, &MainForm::ApplyThemeName);
        SettingsPage::ExitRequested = gcnew MethodInvoker(this, &MainForm::ExitApplication);
        SettingsPage::RestartRequested = gcnew MethodInvoker(this, &MainForm::RestartWindow);
        SettingsPage::ToursResetRequested = gcnew MethodInvoker(this, &MainForm::ResetTours);
        FirstRunWizard::Navigate = gcnew NavigateRequest(this, &MainForm::ShowPage);
        SourcesPage::EditRuleRequested = gcnew EditRuleRequest(this, &MainForm::OpenRuleForSource);

        Theme::Apply(this);
        BackColor = Theme::Bg;
        ShowPage(StartPage());
    }

    // test-only: with PIPKITE_TEST_HOOKS=1, PIPKITE_TEST_PAGE=0..6 opens that page at start (screenshots without the mouse)
    static int StartPage() {
        int page = 0;
        if (Environment::GetEnvironmentVariable("PIPKITE_TEST_HOOKS") == "1") Int32::TryParse(Environment::GetEnvironmentVariable("PIPKITE_TEST_PAGE"), page);
        return page;
    }

protected:
    virtual void OnHandleCreated(EventArgs^ e) override {
        Form::OnHandleCreated(e);
        Theme::TitleBar(this);  // dark native title bar matching the theme
    }

    virtual void OnLoad(EventArgs^ e) override {
        Form::OnLoad(e);
        client_->Start();
        if (startMinimized_) {
            WindowState = FormWindowState::Minimized;
            BeginInvoke(gcnew MethodInvoker(this, &MainForm::Hide));
        }
    }

    virtual void OnFormClosing(FormClosingEventArgs^ e) override {
        if (!exiting_ && e->CloseReason == CloseReason::UserClosing && minimizeToTray_) {
            e->Cancel = true;
            Hide();
            if (!trayHintShown_) {
                trayHintShown_ = true;
                tray_->ShowBalloonTip(4000, Tr("Pipkite is still running"), Tr("Copying continues in the background. Use Exit in the tray menu to stop the engine."), ToolTipIcon::Info);
            }
            return;
        }
        tray_->Visible = false;
        client_->Stop();
        Form::OnFormClosing(e);
    }

    virtual void OnKeyDown(KeyEventArgs^ e) override {
        if (e->Control && e->KeyCode >= Keys::D1 && e->KeyCode <= Keys::D7) {
            ShowPage((int)(e->KeyCode - Keys::D1));
            e->Handled = true;
        }
        Form::OnKeyDown(e);
    }

private:
    EngineClient^ client_;
    Panel ^ top_, ^nav_, ^content_;
    Badge ^ modeBadge_, ^accountBadge_, ^connBadge_;
    Button^ pauseBtn_;
    Label^ pauseNote_;
    array<PageBase^>^ pages_;
    array<NavButton^>^ navButtons_;
    StatusStrip^ status_;
    ToolStripStatusLabel ^ statusText_, ^statusRight_;
    NotifyIcon^ tray_;
    ToolStripMenuItem^ trayPause_;
    int current_;
    bool exiting_, trayHintShown_, startMinimized_;
    bool minimizeToTray_;
    bool notifications_;
    bool settingsLoaded_;
    Panel^ updateBar_;
    SweepLine^ updateSweep_;
    Windows::Forms::Timer^ barTimer_;
    Diagnostics::Stopwatch^ barClock_;
    FlowLayoutPanel^ updateRow_;
    int barFrom_;
    bool barShown_, startupChecked_;
    Label^ updateText_;
    Button^ updateNow_;
    String^ updateVersion_;
    String^ updatePage_;
    bool updateInstallable_, updateHidden_, updating_;
    bool paused_;
    String^ mode_;
    JObj^ snapshot_;
    array<String^>^ pageNames_;
    Tour^ tour_;
    int tourPage_;
    String^ toursSeen_;  // comma list of page keys whose tour was finished or skipped
    Windows::Forms::Timer^ tourTimer_;
    bool wizardOpen_;
    Diagnostics::Stopwatch^ frameWatch_;
    double frameMs_;

    void ShowPage(int index) {
        if (index < 0 || index >= pages_->Length) return;
        if (tour_ != nullptr && index != current_) tour_->Cancel();  // its controls are on the page being left
        current_ = index;
        content_->SuspendLayout();
        for (int i = 0; i < pages_->Length; ++i) {
            pages_[i]->Visible = i == index;
            navButtons_[i]->Selected = i == index;
            navButtons_[i]->Invalidate();
        }
        content_->ResumeLayout();
        if (dynamic_cast<NavButton^>(ActiveControl) != nullptr) navButtons_[index]->Focus();  // keyboard focus follows the selection
        if (snapshot_ != nullptr) pages_[index]->OnSnapshot(snapshot_);
        pages_[index]->OnActivated();
        MaybeTour();
    }

    // Page tours: one per page, shown once, after the setup wizard.
    String^ TourKey(int page) { return pageNames_[page]; }

    void MaybeTour() {
        if (!settingsLoaded_ || wizardOpen_ || tour_ != nullptr) return;
        tourTimer_->Stop();
        tourTimer_->Start();
    }

    void OnTourTick(Object^, EventArgs^) {
        tourTimer_->Stop();
        if (tour_ != nullptr || wizardOpen_ || ("," + toursSeen_ + ",")->Contains("," + TourKey(current_) + ",")) return;
        if (!Visible || WindowState == FormWindowState::Minimized) return;
        if (Form::ActiveForm != this) return tourTimer_->Start();  // a dialog is open or another app is in front: wait
        List<TourStep^>^ steps = gcnew List<TourStep^>();
        if (current_ == 0) {  // the first tour also covers the window around the pages
            steps->AddRange(Tour::StepsFrom(top_));
            steps->Add(gcnew TourStep(nav_, Tr("Pages"), Tr("Move between Pipkite's pages here, or press Ctrl+1 to Ctrl+7. Each page shows a short tour like this the first time you open it.")));
        }
        steps->AddRange(Tour::StepsFrom(pages_[current_]));
        if (steps->Count == 0) return MarkTourSeen(current_);
        tourPage_ = current_;
        tour_ = Tour::Start(this, pageNames_[current_], steps, gcnew TourFinished(this, &MainForm::OnTourFinished));
    }

    void OnTourFinished(bool completed) {
        tour_ = nullptr;
        if (completed) MarkTourSeen(tourPage_);
    }

    void MarkTourSeen(int page) {
        toursSeen_ = toursSeen_ == "" ? TourKey(page) : toursSeen_ + "," + TourKey(page);
        SaveToursSeen();
    }

    void SaveToursSeen() {
        JObj^ v = J::New();
        v["ui.toursSeen"] = toursSeen_;
        JObj^ p = J::New();
        p["values"] = v;
        client_->Call("settings.save", p);
    }

    void ResetTours() {
        toursSeen_ = "";
        SaveToursSeen();
        MaybeTour();
    }

    void OpenRuleForSource(String^ chatId) {
        safe_cast<RulesPage^>(pages_[3])->FocusSource(chatId);
        ShowPage(3);
    }

    void OnNav(Object^ sender, EventArgs^) { ShowPage(safe_cast<NavButton^>(sender)->TabIndex); }

    void OnConnection(bool connected, String^ detail) {
        connBadge_->Set(connected ? Tr("Engine connected") : Tr("Engine offline"), connected ? Theme::Success : Theme::Warning);
        statusText_->Text = I18n::Engine(detail);  // the client's own messages are in the engine table too
        if (connected) {
            if (!startupChecked_) {
                startupChecked_ = true;
                client_->Call("updates.checkApp", nullptr);  // each start; the bar shows when the answer arrives
            }
            client_->Call("settings.get", nullptr, gcnew ResponseHandler(this, &MainForm::OnSettings));
            pages_[current_]->OnActivated();
        }
    }

    void OnSettings(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ s = J::Obj(result);
        minimizeToTray_ = J::Str(s, "ui.minimizeToTray", "true") == "true";
        notifications_ = J::Str(s, "ui.notifications", "true") == "true";
        ApplyThemeName(J::Str(s, "ui.theme", "dark"));
        DashboardPage::SetupHidden = J::Str(s, "ui.setupHidden", "false") == "true";
        // a language saved with the engine (e.g. from a restored backup) is used from the next start
        String^ language = J::Str(s, "ui.language", "");
        if (I18n::IsSupported(language) && language != I18n::SavedChoice(EngineClient::DataDir())) I18n::SaveChoice(EngineClient::DataDir(), language);
        if (!settingsLoaded_) {
            settingsLoaded_ = true;
            toursSeen_ = J::Str(s, "ui.toursSeen", "");
            if (J::Str(s, "ui.firstRunComplete", "false") != "true") {
                wizardOpen_ = true;  // tours wait until the wizard is closed
                BeginInvoke(gcnew MethodInvoker(this, &MainForm::ShowWizard));
            } else
                MaybeTour();
            JObj^ p = J::New();
            p["limit"] = 20;
            client_->Call("updates.history", p, gcnew ResponseHandler(this, &MainForm::OnUpdateHistory));
        }
    }

    void ShowWizard() {
        wizardOpen_ = Visible;
        if (!Visible) return;
        FirstRunWizard^ w = gcnew FirstRunWizard(client_);
        w->ShowDialog(this);
        wizardOpen_ = false;
        MaybeTour();
    }

    void OnUpdateHistory(bool ok, Object^ result, String^) {
        if (!ok) return;
        // Show "What's changed" once per successful release/activation; later available from Settings.
        List<Object^>^ fresh = gcnew List<Object^>();
        for each (Object^ o in J::Arr(result)) {
            JObj^ e = J::Obj(o);
            if (J::Str(e, "state") == "activated" && !J::Bool(e, "notesShown") && J::Str(J::Obj(e, "notes"), "releaseId") != "local") fresh->Add(o);
        }
        if (fresh->Count > 0) {
            WhatsChangedForm^ f = gcnew WhatsChangedForm(fresh->ToArray(), client_, false);
            f->Show(this);
        }
    }

    void OnSnapshot(JObj^ s) {
        frameWatch_->Restart();
        snapshot_ = s;
        // A newer Pipkite on GitHub: show the update bar (parser and format updates install by themselves).
        JObj^ app = J::Obj(J::Obj(s, "updates"), "appUpdate");
        if (app != nullptr && !updateHidden_ && !updating_ && J::Str(app, "version") != updateVersion_) {
            updateVersion_ = J::Str(app, "version");
            updatePage_ = J::Str(app, "page");
            updateInstallable_ = J::Bool(app, "installable");
            updateText_->Text = I18n::F("Pipkite {0} is available.", updateVersion_);
            updateNow_->Text = updateInstallable_ ? Tr("Update now") : Tr("Download");
            if (!updateInstallable_) L::Tip(updateNow_, Tr("Open the release page to download the new version (portable copies update by hand)."));
            ShowUpdateBar(true);
        }
        mode_ = J::Str(s, "mode");
        paused_ = J::Bool(s, "paused");
        bool userPaused = J::Bool(s, "userPaused");
        const bool ready = J::Str(s, "dispatchBlockedReason") == "";
        modeBadge_->Set(userPaused ? Tr("Paused") : ready ? Tr("Live") : Tr("Not ready"), userPaused || !ready ? Theme::Warning : Theme::Success);
        JObj^ acc = J::Obj(s, "account");
        JObj^ bound = J::Obj(s, "boundAccount");
        JObj^ key = acc != nullptr ? J::Obj(acc, "account") : bound;
        if (key != nullptr) {
            String^ login = J::Str(key, "login");
            String^ suffix = login->Length > 4 ? "..." + login->Substring(login->Length - 4) : login;
            accountBadge_->Set("#" + suffix + "  ·  " + J::Str(key, "server"), J::Bool(J::Obj(s, "bridge"), "healthy") ? Theme::Success : Theme::Danger);
        } else {
            accountBadge_->Set(Tr("No MT5 account"), Theme::TextMuted);
        }
        String^ tg = J::Str(J::Obj(s, "telegram"), "state");
        bool bridgeOk = J::Bool(J::Obj(s, "bridge"), "healthy");
        connBadge_->Set(String::Format(Tr("Telegram {0}  ·  MT5 {1}"), tg == "Ready" ? Tr("online") : tg == "LibraryMissing" ? Tr("not installed") : tg == "NotConfigured" ? Tr("not set up") : Tr("signing in"), bridgeOk ? Tr("online") : Tr("offline")), tg == "Ready" && bridgeOk ? Theme::Success : Theme::Warning);
        String^ pauseText = J::Bool(s, "userPaused") ? Tr("Resume copying") : Tr("Pause copying");
        if (pauseBtn_->Text != pauseText) {
            pauseBtn_->Text = pauseText;
            pauseBtn_->Tag = J::Bool(s, "userPaused") ? "accent" : "danger";
            L::Tip(pauseBtn_, J::Bool(s, "userPaused") ? Tr("Resume copying new signals.") : Tr("Stop copying new signals. Orders already sent can still fill; this never closes open trades."));
            Theme::Apply(pauseBtn_);
        }
        if (trayPause_->Text != pauseText) trayPause_->Text = pauseText;
        String^ blocked = J::Str(s, "dispatchBlockedReason");
        String^ statusLine = (userPaused ? Tr("Paused") + "  ·  " : "") + (blocked == "" ? Tr("Ready to send orders") : I18n::Engine(blocked)) + "  ·  " +
                             I18n::F("Configuration v{0}", J::Str(s, "configVersion"));
        if (statusText_->Text != statusLine) statusText_->Text = statusLine;
        String^ trayText = userPaused ? Tr("Pipkite - paused") : Tr("Pipkite - live");
        if (tray_->Text != trayText) tray_->Text = trayText;  // Shell_NotifyIcon only on change
        pages_[current_]->OnSnapshot(s);
        // UI frame cost (snapshot handling incl. layout of changed controls), smoothed; shown so the cost stays visible.
        const double ms = frameWatch_->Elapsed.TotalMilliseconds;
        frameMs_ = frameMs_ <= 0 ? ms : frameMs_ * 0.9 + ms * 0.1;
        statusRight_->Text = I18n::F("Updated {0}  ·  UI {1} ms  ·  {2}", DateTime::Now.ToString("HH:mm:ss"), frameMs_.ToString("0.0"), J::Str(s, "version"));
    }

    void OnNotification(String^ level, String^ message) {
        message = I18n::Engine(message);
        statusText_->Text = message;
        if (notifications_ && (level == "error" || level == "warning") && !Visible)
            tray_->ShowBalloonTip(5000, "Pipkite", message, level == "error" ? ToolTipIcon::Error : ToolTipIcon::Warning);
    }

    void OnPause(Object^, EventArgs^) {
        if (snapshot_ != nullptr && J::Bool(snapshot_, "userPaused")) client_->Call("engine.resume", nullptr, gcnew ResponseHandler(this, &MainForm::OnPauseResult));
        else client_->Call("engine.pause", nullptr, gcnew ResponseHandler(this, &MainForm::OnPauseResult));
    }

    void OnPauseResult(bool ok, Object^ result, String^ error) {
        if (!ok) return Prompt::Error(this, error);
        statusText_->Text = J::Str(J::Obj(result), "note");
    }

    void OpenDetail(String^ chatId, String^ messageId, int revision) {
        SignalDetailForm^ f = gcnew SignalDetailForm(client_, chatId, messageId, revision);
        f->Show(this);
    }

    void ApplyThemeName(String^ name) {
        bool dark = name != "light";
        if (name == "system") {
            try {
                Object^ v = Registry::GetValue("HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize", "AppsUseLightTheme", gcnew Int32(0));
                dark = v == nullptr || Convert::ToInt32(v) == 0;
            } catch (Exception^) {
                dark = true;
            }
        }
        if (dark == Theme::Dark && BackColor == Theme::Bg) return;
        Theme::Set(dark);
        SuspendLayout();
        Theme::Apply(this);
        BackColor = Theme::Bg;
        for each (PageBase^ p in pages_) p->OnThemeChanged();
        ResumeLayout();
        Theme::TitleBar(this);
        Invalidate(true);
    }

    void OnTrayOpen(Object^, EventArgs^) {
        Show();
        WindowState = FormWindowState::Normal;
        Activate();
    }

    void OnExitMenu(Object^, EventArgs^) { ExitApplication(); }

    void OnUpdateNotes(Object^, EventArgs^) {
        if (updatePage_ != nullptr && updatePage_->StartsWith("https://")) Diagnostics::Process::Start(updatePage_);
    }

    void OnUpdateLater(Object^, EventArgs^) {
        updateHidden_ = true;
        ShowUpdateBar(false);
    }

    // The bar's space opens in one step (one page layout); its contents then slide down inside it (ease-out,
    // 280 ms), so only the bar repaints. Instant when Windows animation effects are off.
    void ShowUpdateBar(bool show) {
        barShown_ = show;
        if (!SystemInformation::UIEffectsEnabled) {
            updateRow_->Top = 0;
            updateBar_->Visible = show;
            return;
        }
        if (show && !updateBar_->Visible) {
            updateBar_->Visible = true;  // lays the bar out, which sizes the row; both happen before any paint
            OnUpdateBarResize(nullptr, nullptr);
            updateRow_->Top = -updateRow_->Height;
        }
        barFrom_ = updateRow_->Top;
        barClock_->Restart();
        barTimer_->Start();
    }

    void OnUpdateBarResize(Object^, EventArgs^) {
        updateRow_->SetBounds(0, updateRow_->Top, updateBar_->ClientSize.Width, updateBar_->ClientSize.Height - updateSweep_->Height);
    }

    void OnBarTick(Object^, EventArgs^) {
        const double p = Math::Min(1.0, barClock_->Elapsed.TotalMilliseconds / 280.0);
        const double eased = 1 - Math::Pow(1 - p, 3);
        const int target = barShown_ ? 0 : -updateRow_->Height;
        updateRow_->Top = static_cast<int>(Math::Round(barFrom_ + (target - barFrom_) * eased));
        if (p < 1) return;
        barTimer_->Stop();
        if (barShown_) updateSweep_->Sweep();  // a light runs across once it's open
        else {
            updateBar_->Visible = false;
            updateRow_->Top = 0;
        }
    }

    void OnUpdateNow(Object^, EventArgs^) {
        if (!updateInstallable_) return OnUpdateNotes(nullptr, nullptr);  // portable copy: download by hand
        if (MessageBox::Show(this, I18n::F("Pipkite will download version {0}, close, install it and open again.\n\n"
                                           "Copying stops for about a minute. Open trades stay at your broker and are not touched.\n\nUpdate now?",
                                           updateVersion_),
                             Tr("Update Pipkite"), MessageBoxButtons::YesNo, MessageBoxIcon::Question) != Windows::Forms::DialogResult::Yes)
            return;
        updating_ = true;
        updateNow_->Enabled = false;
        updateText_->Text = I18n::F("Downloading Pipkite {0}...", updateVersion_);
        updateSweep_->Busy = true;
        client_->Call("app.downloadUpdate", nullptr, gcnew ResponseHandler(this, &MainForm::OnUpdateDownloaded));
    }

    void OnUpdateDownloaded(bool ok, Object^ result, String^ error) {
        if (!ok) {
            updating_ = false;
            updateNow_->Enabled = true;
            updateSweep_->Busy = false;
            updateText_->Text = I18n::F("Pipkite {0} is available.", updateVersion_);
            return Prompt::Error(this, error);
        }
        // The engine checked the installer is signed like this copy. It closes Pipkite, installs and opens it again.
        String^ installer = J::Str(J::Obj(result), "path");
        exiting_ = true;
        client_->Call("engine.shutdown", nullptr);  // orderly engine shutdown
        Threading::Thread::Sleep(300);
        Diagnostics::ProcessStartInfo^ start = gcnew Diagnostics::ProcessStartInfo(installer, "/SILENT /SUPPRESSMSGBOXES /NORESTART /CLOSEAPPLICATIONS");
        start->UseShellExecute = false;
        Diagnostics::Process::Start(start);
        Close();
    }

    // A new language needs the window built again. Only the window restarts: the engine is not told to stop, so
    // copying goes on. The new window waits for this one to close (see --restart in Main.cpp).
    void RestartWindow() {
        try {
            Diagnostics::ProcessStartInfo^ start = gcnew Diagnostics::ProcessStartInfo(Application::ExecutablePath, "--restart");
            start->WorkingDirectory = Application::StartupPath;  // like Pipkite.Launcher
            start->UseShellExecute = false;
            Diagnostics::Process::Start(start);
        } catch (Exception^ ex) {
            return Prompt::Error(this, ex->Message);
        }
        exiting_ = true;
        Close();
    }

    void ExitApplication() {
        if (MessageBox::Show(this->Visible ? this : nullptr, Tr("Exit Pipkite and stop the engine? New signals will not be copied until you start it again. Existing positions stay at the broker."),
                             Tr("Exit Pipkite"), MessageBoxButtons::YesNo, MessageBoxIcon::Question) != Windows::Forms::DialogResult::Yes)
            return;
        exiting_ = true;
        client_->Call("engine.shutdown", nullptr);  // orderly engine shutdown
        Threading::Thread::Sleep(300);
        Close();
    }
};

}  // namespace PipkiteUI
