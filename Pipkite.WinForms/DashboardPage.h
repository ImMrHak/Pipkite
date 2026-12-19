#pragma once
// Dashboard: connections, bound account, execution mode, live feed, reviews, exposure, errors,
// latency percentiles, profit cards and charts. Entirely local; useful without the backend.

#include "Pages.h"

namespace PipkiteUI {

public delegate void DetailRequest(String^ chatId, String^ messageId, int revision);
public delegate void GoToPage(int pageIndex);

public ref class DashboardPage : public PageBase {
public:
    static DetailRequest^ OpenDetail;
    static GoToPage^ Navigate;  // jump to a page from the setup checklist
    static bool SetupHidden;    // ui.setupHidden: the user hid the checklist

    DashboardPage() {
        // status cards (row 1) and account/profit cards (row 2); widths fill the row evenly
        cards_ = gcnew FlowLayoutPanel();
        cards_->Dock = DockStyle::Top;
        cards_->AutoSize = true;
        cards_->Padding = Windows::Forms::Padding(Theme::Gutter, 4, Theme::Gutter - 12, 0);
        telegram_ = gcnew StatCard("Telegram", L"\xE8BD");
        account_ = gcnew StatCard(Tr("MT5 account"), L"\xE7F4");
        mode_ = gcnew StatCard(Tr("Execution"), L"\xE768");
        health_ = gcnew StatCard(Tr("Journal"), L"\xE9D9");
        latency_ = gcnew StatCard(Tr("Latency p95"), L"\xE945");
        statusCards_ = gcnew array<StatCard^>{telegram_, account_, mode_, health_, latency_};
        for each (StatCard^ c in statusCards_) cards_->Controls->Add(c);
        cards_->Resize += gcnew EventHandler(this, &DashboardPage::OnCardsResize);

        profit_ = gcnew FlowLayoutPanel();
        profit_->Dock = DockStyle::Top;
        profit_->AutoSize = true;
        profit_->Padding = Windows::Forms::Padding(Theme::Gutter, 0, Theme::Gutter - 12, 0);
        balance_ = gcnew StatCard(Tr("Balance"));
        equity_ = gcnew StatCard(Tr("Equity"));
        free_ = gcnew StatCard(Tr("Free margin"));
        floating_ = gcnew StatCard(Tr("Floating P/L"));
        today_ = gcnew StatCard(Tr("Copier today"));
        week_ = gcnew StatCard(Tr("Copier 7 days"));
        exposure_ = gcnew StatCard(Tr("Open exposure"));
        profitCards_ = gcnew array<StatCard^>{balance_, equity_, free_, floating_, today_, week_, exposure_};
        for each (StatCard^ c in profitCards_) profit_->Controls->Add(c);
        L::Tip(telegram_, Tr("Your Telegram sign-in. Pipkite reads signals from the channels you picked."));
        L::Tip(account_, Tr("The MetaTrader account orders are sent to, and whether it is connected."));
        L::Tip(mode_, Tr("Whether Pipkite is copying right now: Live, Not ready or Paused."));
        L::Tip(health_, Tr("Every order is written to the journal before it is sent, so a crash never sends it twice. Also shows free disk space."));
        L::Tip(latency_, Tr("How fast signals reach MetaTrader: 95% of them took less than this."));
        L::Tip(balance_, Tr("Your account balance in MetaTrader."));
        L::Tip(equity_, Tr("Balance plus the profit or loss of trades that are still open."));
        L::Tip(free_, Tr("Margin still available for new trades."));
        L::Tip(floating_, Tr("Profit or loss of all open trades right now."));
        L::Tip(today_, Tr("Profit or loss of Pipkite's trades today, after fees."));
        L::Tip(week_, Tr("Profit or loss of Pipkite's trades over the last 7 days, after fees."));
        L::Tip(exposure_, Tr("Lots and positions Pipkite has open right now."));
        profit_->Resize += gcnew EventHandler(this, &DashboardPage::OnCardsResize);
        freshness_ = gcnew Badge();
        freshness_->Margin = Windows::Forms::Padding(0, 13, 12, 6);
        Label^ profitTitle = L::Text(Tr("Account and profit"), "h2");
        L::Tip(profitTitle, Tr("Copier P/L is net of commission, swap and fees; deposits are excluded."));
        FlowLayoutPanel^ profitHeader = L::Row(profitTitle, freshness_);
        profitHeader->WrapContents = false;
        profitHeader->Padding = Windows::Forms::Padding(Theme::Gutter, 0, 8, 0);

        SplitContainer^ split = gcnew SplitContainer();
        split->Dock = DockStyle::Fill;
        split->Orientation = Orientation::Vertical;
        split->FixedPanel = FixedPanel::Panel2;
        split->SplitterWidth = 12;
        split->Panel1->Padding = Windows::Forms::Padding(Theme::Gutter, 8, 0, 16);
        split->Panel2->Padding = Windows::Forms::Padding(0, 8, Theme::Gutter, 16);
        split_ = split;

        // live feed
        Label^ feedTitle = L::Text(Tr("Live feed"), "h2");
        L::Tip(feedTitle, Tr("Signals that were accepted or are still running. Rejected, ignored and held ones are in History. Double-click a row for details."));
        FlowLayoutPanel^ feedHeader = L::Row(feedTitle);
        feedHeader->WrapContents = false;
        feed_ = gcnew BufferedGrid();
        feed_->Dock = DockStyle::Fill;
        feed_->AccessibleName = Tr("Live signal feed");
        feed_->ColumnChooser = true;
        feed_->EmptyText = Tr("No signals yet. Add a Telegram source and keep Pipkite running; new messages from your chats appear here. "
                           "Use Signal rules to test a sample without sending anything.");
        feed_->AddCol("time", Tr("Time"), 76);
        feed_->AddCol("source", Tr("Source"), 140);
        feed_->AddCol("symbol", Tr("Symbol"), 110);
        feed_->AddCol("side", Tr("Side"), 64);
        feed_->AddCol("lots", Tr("Lots"), 60);
        feed_->AddCol("entry", Tr("Entry"), 130);
        feed_->AddCol("sl", "SL", 80);
        feed_->AddCol("tp", "TP", 120);
        feed_->AddCol("state", Tr("State"), 100);
        feed_->AddCol("command", Tr("Command"), 100)->Visible = false;
        feed_->AddCol("fill", Tr("Requested / filled"), 120)->Visible = false;
        feed_->AddCol("tickets", Tr("Tickets"), 100)->Visible = false;
        feed_->AddCol("spread", Tr("Spread"), 70)->Visible = false;
        feed_->AddCol("latency", Tr("Latency"), 80);
        feed_->AddCol("ai", Tr("AI verdict"), 130);  // backend opinion, shown by default
        feed_->AddCol("parser", Tr("Parser"), 140)->Visible = false;
        DataGridViewTextBoxColumn^ reason = feed_->AddCol("reason", Tr("Reason"), 320);
        reason->AutoSizeMode = DataGridViewAutoSizeColumnMode::Fill;
        reason->MinimumWidth = 200;
        // the AI verdict right after Side, so it's visible without scrolling the table (display order only:
        // rows are filled by position)
        feed_->Columns["ai"]->DisplayIndex = feed_->Columns["side"]->DisplayIndex + 1;
        feed_->CellDoubleClick += gcnew DataGridViewCellEventHandler(this, &DashboardPage::OnFeedDoubleClick);
        feed_->KeyDown += gcnew KeyEventHandler(this, &DashboardPage::OnFeedKey);
        feed_->CellFormatting += gcnew DataGridViewCellFormattingEventHandler(this, &DashboardPage::OnCellFormatting);
        split->Panel1->Controls->Add(feed_);
        split->Panel1->Controls->Add(feedHeader);

        // right column: activity, latency, errors, charts
        FlowLayoutPanel^ right = L::Stack();
        right->Padding = Windows::Forms::Padding(0);
        TableLayoutPanel^ activity = L::Form2();
        pendingVal_ = AddStat(activity, Tr("Pending reviews"));
        waitingVal_ = AddStat(activity, Tr("Waiting for entry range"));
        inflightVal_ = AddStat(activity, Tr("In flight"));
        unresolvedVal_ = AddStat(activity, Tr("Unresolved commands"));
        signalsVal_ = AddStat(activity, Tr("Signals stored"));
        dealsVal_ = AddStat(activity, Tr("Deals"));
        right->Controls->Add(L::Group(Tr("Activity"), activity));

        TableLayoutPanel^ lat = gcnew TableLayoutPanel();
        lat->ColumnCount = 4;
        lat->AutoSize = true;
        lat->AutoSizeMode = Windows::Forms::AutoSizeMode::GrowAndShrink;
        for (int i = 0; i < 4; ++i) lat->ColumnStyles->Add(gcnew ColumnStyle(SizeType::AutoSize));
        for each (String^ h in gcnew array<String^>{"", "p50", "p95", "p99"}) lat->Controls->Add(LatCell(h, true, h == ""));
        array<String^>^ latNames = {Tr("Parse (us)"), Tr("Decision (ms)"), Tr("Journal (ms)"), Tr("Telegram to EA (ms)"), Tr("Broker (ms)")};
        latCells_ = gcnew array<Label^, 2>(5, 3);
        for (int r = 0; r < 5; ++r) {
            lat->Controls->Add(LatCell(latNames[r], true, true));
            for (int c = 0; c < 3; ++c) {
                latCells_[r, c] = LatCell("-", false, false);
                lat->Controls->Add(latCells_[r, c]);
            }
        }
        FlowLayoutPanel^ latBox = gcnew FlowLayoutPanel();
        latBox->FlowDirection = FlowDirection::TopDown;
        latBox->AutoSize = true;
        latBox->Controls->Add(lat);
        right->Controls->Add(L::Group(Tr("Latency"), latBox));

        errors_ = gcnew NeoListBox();
        errors_->Width = 300;
        errors_->Height = 116;
        errors_->AccessibleName = Tr("Recent errors");
        right->Controls->Add(L::Group(Tr("Recent errors"), errors_));

        equityChart_ = gcnew LineChart();
        equityChart_->Title = Tr("Equity and balance (includes deposits)");
        equityChart_->NameA = Tr("Equity");
        equityChart_->NameB = Tr("Balance");
        equityChart_->Size = Drawing::Size(330, 190);
        equityChart_->Margin = Windows::Forms::Padding(0, 0, 0, 16);
        right->Controls->Add(equityChart_);
        realizedChart_ = gcnew LineChart();
        realizedChart_->Title = Tr("Realized copier P/L (net of fees)");
        realizedChart_->NameA = Tr("Realized net");
        realizedChart_->Size = Drawing::Size(330, 190);
        right->Controls->Add(realizedChart_);
        split->Panel2->Controls->Add(right);

        // setup checklist, only while something is missing: one compact line (progress and the next step to do),
        // the full list of steps on demand, so it never takes over the dashboard
        TableLayoutPanel^ steps = gcnew TableLayoutPanel();
        steps->ColumnCount = 3;
        steps->AutoSize = true;
        steps->AutoSizeMode = Windows::Forms::AutoSizeMode::GrowAndShrink;
        for (int i = 0; i < 3; ++i) steps->ColumnStyles->Add(gcnew ColumnStyle(SizeType::AutoSize));
        stepBadges_ = gcnew array<Badge^>(6);
        stepTexts_ = gcnew array<Label^>(6);
        stepButtons_ = gcnew array<Button^>(6);
        stepLabels_ = gcnew array<String^>(6);
        stepPages_ = gcnew array<int>(6);
        AddStep(steps, 0, Tr("Add your free license key. It unlocks AI review, shared formats and updates."), Tr("Open Settings"), 6);
        AddStep(steps, 1, Tr("Sign in to Telegram with your own account."), Tr("Open Telegram sources"), 1);
        AddStep(steps, 2, Tr("Tick the channels or groups you want to copy."), Tr("Choose channels"), 1);
        AddStep(steps, 3, Tr("Start MetaTrader 5, log in to your broker and approve the pairing."), Tr("Open MetaTrader"), 2);
        AddStep(steps, 4, Tr("Check what Pipkite reads in each channel, then press Start copying."), Tr("Open Signal rules"), 3);
        AddStep(steps, 5, Tr("Set the max spread and slippage for each symbol you trade."), Tr("Open Execution policy"), 4);
        steps->Visible = false;
        steps_ = steps;
        setupProgress_ = L::Text("");
        setupProgress_->Font = Theme::BodyBold;
        setupNext_ = L::Text("");
        setupGo_ = L::Btn(Tr("Open"), "accent", Tr("Go to the page for the next setup step."));
        setupGo_->Click += gcnew EventHandler(this, &DashboardPage::OnSetupGo);
        setupToggle_ = L::Btn(Tr("Show all steps"), nullptr, Tr("Show or hide every setup step."));
        setupToggle_->Click += gcnew EventHandler(this, &DashboardPage::OnSetupToggle);
        Button^ hide = L::Btn(Tr("Hide"), nullptr, Tr("Hide the Get started list. You can show it again in Settings."));
        hide->Click += gcnew EventHandler(this, &DashboardPage::OnHideSetup);
        FlowLayoutPanel^ line = gcnew FlowLayoutPanel();
        line->AutoSize = true;
        line->WrapContents = true;
        line->Controls->AddRange(gcnew array<Control^>{setupProgress_, setupNext_, setupGo_, setupToggle_, hide});
        setupLine_ = line;
        FlowLayoutPanel^ body = gcnew FlowLayoutPanel();
        body->FlowDirection = FlowDirection::TopDown;
        body->WrapContents = false;
        body->AutoSize = true;
        body->Controls->Add(line);
        body->Controls->Add(steps);
        setup_ = L::Group(Tr("Get started"), body);
        setup_->Dock = DockStyle::Top;
        setup_->Visible = false;
        setupWrap_ = gcnew Panel();
        setupWrap_->Dock = DockStyle::Top;
        setupWrap_->AutoSize = true;
        setupWrap_->Padding = Windows::Forms::Padding(Theme::Gutter, 4, Theme::Gutter, 0);
        setupWrap_->Visible = false;
        setupWrap_->Controls->Add(setup_);
        setupWrap_->SizeChanged += gcnew EventHandler(this, &DashboardPage::OnSetupResized);

        Controls->Add(split);
        Controls->Add(profit_);
        Controls->Add(profitHeader);
        Controls->Add(cards_);
        Controls->Add(setupWrap_);
        Header(Tr("Dashboard"), Tr("Live status of copying, your account and every signal."), this);
        // small screens: the page scrolls rather than squeezing the feed and charts (see UpdateScrollArea)
        AutoScroll = true;

        chartTimer_ = gcnew Windows::Forms::Timer();
        chartTimer_->Interval = 10000;
        chartTimer_->Tick += gcnew EventHandler(this, &DashboardPage::OnChartTimer);
        chartTimer_->Start();
    }

    virtual void OnActivated() override {
        AutoScrollPosition = Drawing::Point(0, 0);  // open at the top: status, Get started and cards first
        OnChartTimer(nullptr, nullptr);
        try {
            if (split_->Width > 700) split_->SplitterDistance = Math::Max(300, split_->Width - 396);
        } catch (InvalidOperationException^) {
        }
    }

    virtual void OnSnapshot(JObj^ s) override {
        PageBase::OnSnapshot(s);
        if (!Visible) return;
        UpdateSetup(J::Obj(s, "setup"));
        JObj^ tg = J::Obj(s, "telegram");
        String^ tgs = J::Str(tg, "state");
        telegram_->Set(TelegramText(tgs), J::Str(tg, "user") != "" ? J::Str(tg, "user") : I18n::Engine(J::Str(tg, "error")),
                       tgs == "Ready" ? Theme::Success : (tgs == "LibraryMissing" || tgs == "Error" || tgs == "Closed") ? Theme::Danger : Theme::Warning);
        JObj^ br = J::Obj(s, "bridge");
        JObj^ acc = J::Obj(s, "account");
        JObj^ bound = J::Obj(s, "boundAccount");
        if (acc != nullptr) {
            JObj^ key = J::Obj(acc, "account");
            account_->Set("#" + J::Str(key, "login"), J::Str(key, "server") + (J::Bool(br, "healthy") ? Tr(" - connected") : Tr(" - heartbeat missing")),
                          J::Bool(br, "healthy") ? Theme::Success : Theme::Danger);
        } else if (bound != nullptr) {
            account_->Set("#" + J::Str(bound, "login"), J::Str(bound, "server") + Tr(" - terminal not connected"), Theme::Warning);
        } else {
            account_->Set(Tr("Not paired"), I18n::Engine(J::Str(br, "status")), Theme::TextMuted);
        }
        String^ mode = J::Str(s, "mode");
        String^ blocked = J::Str(s, "dispatchBlockedReason");
        const bool userPaused = J::Bool(s, "userPaused");
        mode_->Set(userPaused ? Tr("Paused") : blocked == "" ? Tr("Live") : Tr("Not ready"), blocked == "" ? Tr("Ready to copy") : I18n::Engine(blocked),
                   blocked == "" && !userPaused ? Theme::Success : Theme::Warning);
        JObj^ h = J::Obj(s, "health");
        bool journalOk = J::Bool(h, "journalHealthy", true);
        health_->Set(journalOk ? Tr("Journal OK") : Tr("Journal FAILED"), I18n::F("{0} MB free", J::Int(h, "diskFreeMb").ToString("N0")) + (J::Arr(h, "staleQuotes")->Length > 0 ? Tr(" - stale quotes") : ""),
                     journalOk ? Theme::Success : Theme::Danger);
        JObj^ m = J::Obj(s, "metrics");
        JObj^ e2e = J::Obj(m, "e2eMs");
        if (J::Int(e2e, "n") > 0) latency_->AddSpark(J::Num(e2e, "p50"));
        latency_->Set(J::Int(e2e, "n") > 0 ? I18n::F("{0} ms", J::Fmt(J::Num(e2e, "p95"), 1)) : "-",
                      J::Int(e2e, "n") > 0 ? I18n::F("p50 {0} ms, n={1}", J::Fmt(J::Num(e2e, "p50"), 1), J::Str(e2e, "n")) : Tr("no executions measured yet"),
                      Theme::Text);
        array<JObj^>^ lm = {J::Obj(m, "parseUs"), J::Obj(m, "decisionMs"), J::Obj(m, "journalMs"), e2e, J::Obj(m, "brokerMs")};
        for (int r = 0; r < 5; ++r) {
            const bool has = J::Int(lm[r], "n") > 0;
            SetText(latCells_[r, 0], has ? J::Fmt(J::Num(lm[r], "p50"), 2) : "-");
            SetText(latCells_[r, 1], has ? J::Fmt(J::Num(lm[r], "p95"), 2) : "-");
            SetText(latCells_[r, 2], has ? J::Fmt(J::Num(lm[r], "p99"), 2) : "-");
        }

        JObj^ p = J::Obj(s, "profit");
        String^ cur = J::Str(p, "currency");
        bool fresh = J::Bool(p, "fresh");
        balance_->Set(Money(J::Num(p, "balance"), cur), "", Theme::Text);
        if (acc != nullptr) equity_->AddSpark(J::Num(p, "equity"));
        equity_->Set(Money(J::Num(p, "equity"), cur), "", Theme::Text);
        free_->Set(Money(J::Num(p, "freeMargin"), cur), "", Theme::Text);
        double fl = J::Num(p, "floating");
        if (acc != nullptr) floating_->AddSpark(fl);
        floating_->Set(Money(fl, cur), "", fl >= 0 ? Theme::Success : Theme::Danger);
        JObj^ t = J::Obj(p, "copierToday");
        JObj^ w = J::Obj(p, "copierWeek");
        today_->AddSpark(J::Num(t, "net"));
        today_->Set(Money(J::Num(t, "net"), cur),
                    I18n::F("fees {0}", J::Fmt(J::Num(t, "commission") + J::Num(t, "fee") + J::Num(t, "swap"), 2)) +
                        (J::Int(t, "unresolved") > 0 ? I18n::F(", unresolved {0}", J::Str(t, "unresolved")) : ""),
                    J::Num(t, "net") >= 0 ? Theme::Success : Theme::Danger);
        week_->Set(Money(J::Num(w, "net"), cur), I18n::F("{0} deals", J::Str(w, "deals")), J::Num(w, "net") >= 0 ? Theme::Success : Theme::Danger);
        exposure_->Set(I18n::F("{0} lots", J::Fmt(J::Num(p, "copierOpenLots"), 2)), I18n::F("{0} positions", J::Str(p, "copierOpenPositions")), Theme::Text);
        freshness_->Set(fresh ? Tr("Live") : (acc == nullptr ? Tr("Offline") : Tr("Stale - not live")), fresh ? Theme::Success : Theme::Warning);

        JObj^ c = J::Obj(s, "counts");
        SetText(pendingVal_, J::Str(c, "pendingReview", "0"));
        Color pendingColor = J::Str(c, "pendingReview", "0") != "0" ? Theme::Warning : Theme::Text;
        if (pendingVal_->ForeColor != pendingColor) pendingVal_->ForeColor = pendingColor;
        SetText(waitingVal_, J::Str(c, "waiting", "0"));
        SetText(inflightVal_, J::Str(c, "inflight", "0"));
        SetText(unresolvedVal_, J::Str(c, "unresolvedCommands", "0"));
        SetText(signalsVal_, J::Str(c, "signals", "0"));
        SetText(dealsVal_, J::Str(c, "deals", "0"));

        String^ errKey = J::Stringify(J::Get(s, "errors"));
        if (errKey != lastErrors_) {
            lastErrors_ = errKey;
            errors_->BeginUpdate();
            errors_->Items->Clear();
            for each (Object^ o in J::Arr(s, "errors")) {
                JObj^ e = J::Obj(o);
                errors_->Items->Add(J::ShortTime(J::Int(e, "at")) + "  " + I18n::Engine(J::Str(e, "message")));
            }
            if (errors_->Items->Count == 0) errors_->Items->Add(Tr("No recent errors"));
            errors_->EndUpdate();
        }
        UpdateFeed(J::Arr(s, "feed"));
    }

protected:
    // keep the scroll position when a child (the feed) takes focus: WinForms would jump to it and hide the top
    virtual Drawing::Point ScrollToControl(Control^) override { return DisplayRectangle.Location; }

private:
    StatCard ^ telegram_, ^account_, ^mode_, ^health_, ^latency_, ^balance_, ^equity_, ^free_, ^floating_, ^today_, ^week_, ^exposure_;
    array<StatCard^> ^ statusCards_, ^profitCards_;
    FlowLayoutPanel ^ cards_, ^profit_;
    Badge^ freshness_;
    BufferedGrid^ feed_;
    Label ^ pendingVal_, ^waitingVal_, ^inflightVal_, ^unresolvedVal_, ^signalsVal_, ^dealsVal_;
    array<Label^, 2>^ latCells_;
    ListBox^ errors_;
    LineChart ^ equityChart_, ^realizedChart_;
    Windows::Forms::Timer^ chartTimer_;
    SplitContainer^ split_;
    String^ lastFeed_;
    String^ lastErrors_;
    bool hasSources_;  // a channel is ticked: an empty feed then means no new signal since Pipkite started
    array<Object^>^ feedItems_;
    GroupBox^ setup_;
    Panel^ setupWrap_;
    array<Badge^>^ stepBadges_;
    array<Label^>^ stepTexts_;
    array<Button^>^ stepButtons_;
    array<String^>^ stepLabels_;
    array<int>^ stepPages_;
    Control ^ steps_, ^setupLine_;
    Label ^ setupProgress_, ^setupNext_;
    Button ^ setupGo_, ^setupToggle_;
    int nextPage_;

    void AddStep(TableLayoutPanel^ t, int i, String^ text, String^ button, int page) {
        stepBadges_[i] = gcnew Badge();
        stepBadges_[i]->Width = 86;
        stepBadges_[i]->Margin = Windows::Forms::Padding(0, 6, 12, 2);
        stepTexts_[i] = L::Text((i + 1).ToString() + ".  " + text);
        stepTexts_[i]->Margin = Windows::Forms::Padding(0, 9, 16, 2);
        stepButtons_[i] = L::Btn(button, Convert::ToString(page));
        stepButtons_[i]->Click += gcnew EventHandler(this, &DashboardPage::OnStepClick);
        stepLabels_[i] = button;
        stepPages_[i] = page;
        t->Controls->Add(stepBadges_[i], 0, i);
        t->Controls->Add(stepTexts_[i], 1, i);
        t->Controls->Add(stepButtons_[i], 2, i);
    }
    void OnHideSetup(Object^, EventArgs^) {
        SetupHidden = true;
        setupWrap_->Visible = false;
        UpdateScrollArea();
        JObj^ v = J::New();
        v["ui.setupHidden"] = "true";
        JObj^ p = J::New();
        p["values"] = v;
        if (Client != nullptr) Client->Call("settings.save", p, nullptr);
    }
    void OnStepClick(Object^ sender, EventArgs^) {
        if (Navigate != nullptr) Navigate(Convert::ToInt32(safe_cast<Control^>(sender)->Tag));
    }
    void UpdateSetup(JObj^ st) {
        if (st == nullptr) return;
        array<Object^>^ missing = J::Arr(st, "parsersMissing");
        array<Object^>^ pending = J::Arr(st, "formatsPending");
        const bool hasSources = J::Int(st, "sources") > 0;
        hasSources_ = hasSources;
        array<Object^>^ noLimits = J::Arr(st, "symbolsMissingLimits");  // a channel's own symbol without limits isn't traded
        array<bool>^ done = {J::Bool(st, "license"), J::Bool(st, "telegram"), hasSources, J::Bool(st, "metatrader"),
                             hasSources && missing->Length == 0 && pending->Length == 0, J::Int(st, "symbolLimits") > 0 && noLimits->Length == 0};
        bool all = true;
        int doneCount = 0, next = -1;
        for (int i = 0; i < done->Length; ++i) {
            all = all && done[i];
            if (done[i]) ++doneCount;
            else if (next < 0) next = i;
            stepBadges_[i]->Set(done[i] ? Tr("Done") : Tr("To do"), done[i] ? Theme::Success : Theme::Warning);
            if (stepButtons_[i]->Visible == done[i]) stepButtons_[i]->Visible = !done[i];
        }
        String^ parsers = "5.  " + Tr("Check what Pipkite reads in each channel, then press Start copying.");
        for (int i = 0; i < missing->Length; ++i) parsers += (i == 0 ? Tr(" No format yet: ") : ", ") + Convert::ToString(missing[i]);
        for (int i = 0; i < pending->Length; ++i) {
            String^ sep = i > 0 ? ", " : missing->Length > 0 ? Tr(". Not copying yet: ") : Tr(" Not copying yet: ");
            parsers += sep + Convert::ToString(pending[i]);
        }
        SetText(stepTexts_[4], parsers);
        String^ limits = "6.  " + Tr("Set the max spread and slippage for each symbol you trade.");
        for (int i = 0; i < noLimits->Length; ++i) limits += (i == 0 ? Tr(" No limits yet for: ") : ", ") + Convert::ToString(noLimits[i]);
        SetText(stepTexts_[5], limits);
        SetText(setupProgress_, I18n::F("{0} of {1} done", doneCount, done->Length));
        if (next >= 0) {
            SetText(setupNext_, Tr("Next: ") + stepTexts_[next]->Text->Substring(4));  // without the "N.  " prefix
            if (setupGo_->Text != stepLabels_[next]) setupGo_->Text = stepLabels_[next];
            nextPage_ = stepPages_[next];
        }
        const bool show = !all && !SetupHidden;
        if (setupWrap_->Visible != show) {
            setupWrap_->Visible = show;
            setup_->Visible = show;
        }
        UpdateScrollArea();
    }
    // Scroll instead of squeezing: the page is never shorter than its top rows plus room for the feed and charts.
    void UpdateScrollArea() {
        int tops = 0;
        for each (Control^ c in Controls)
            if (c->Visible && c->Dock == DockStyle::Top) tops += c->Height;
        Drawing::Size want(0, tops + 460);
        if (AutoScrollMinSize != want) AutoScrollMinSize = want;
    }
    // an auto-sized FlowLayoutPanel only wraps within a maximum width: give it the box's, so narrow windows wrap
    // the buttons onto a second row instead of cutting them off
    void OnSetupResized(Object^, EventArgs^) {
        Drawing::Size max(Math::Max(320, setupWrap_->ClientSize.Width - setupWrap_->Padding.Horizontal - 40), 0);
        if (setupLine_->MaximumSize != max) setupLine_->MaximumSize = max;
        UpdateScrollArea();
    }
    void OnSetupGo(Object^, EventArgs^) {
        if (Navigate != nullptr) Navigate(nextPage_);
    }
    void OnSetupToggle(Object^, EventArgs^) {
        steps_->Visible = !steps_->Visible;
        setupToggle_->Text = steps_->Visible ? Tr("Hide steps") : Tr("Show all steps");
        UpdateScrollArea();
    }

    static String^ TelegramText(String^ s) {
        if (s == "Ready") return Tr("Connected");
        if (s == "LibraryMissing") return Tr("TDLib missing");
        if (s == "NotConfigured") return Tr("Not configured");
        if (s == "WaitPhone" || s == "WaitCode" || s == "WaitPassword") return Tr("Sign-in needed");
        return I18n::Engine(s);
    }
    static String^ Money(double v, String^ cur) { return v.ToString("N2") + (String::IsNullOrEmpty(cur) ? "" : " " + cur); }
    static void SetText(Label^ l, String^ t) {
        if (l->Text != t) l->Text = t;  // avoid relayout when nothing changed
    }

    static Label^ AddStat(TableLayoutPanel^ t, String^ name) {
        Label^ k = L::Text(name, "muted");
        k->Margin = Windows::Forms::Padding(0, 4, 24, 4);
        Label^ v = L::Text("-");
        v->Font = Theme::BodyBold;
        v->Margin = Windows::Forms::Padding(0, 4, 0, 4);
        t->Controls->Add(k);
        t->Controls->Add(v);
        return v;
    }
    static Label^ LatCell(String^ text, bool muted, bool name) {
        Label^ l = muted ? L::Text(text, "muted") : L::Text(text);
        l->AutoSize = false;
        l->Size = Drawing::Size(name ? 132 : 50, 24);
        l->TextAlign = name ? ContentAlignment::MiddleLeft : ContentAlignment::MiddleRight;
        l->Margin = Windows::Forms::Padding(0, 0, 2, 0);
        return l;
    }
    // Cards share the row width evenly (min 120 px), so both rows line up at any window size.
    void OnCardsResize(Object^ sender, EventArgs^) {
        FlowLayoutPanel^ row = safe_cast<FlowLayoutPanel^>(sender);
        array<StatCard^>^ cards = row == cards_ ? statusCards_ : profitCards_;
        const int gap = 12;
        const int avail = row->ClientSize.Width - row->Padding.Horizontal;
        const int w = Math::Max(Theme::Scale(row, 120), (avail - gap * cards->Length) / cards->Length);  // every card has a 12 px right margin
        row->SuspendLayout();
        for each (StatCard^ c in cards)
            if (c->Width != w) c->Width = w;
        row->ResumeLayout();
    }

    void UpdateFeed(array<Object^>^ items) {
        String^ key = (hasSources_ ? "1" : "0") + J::Stringify(items);  // the empty text depends on hasSources_
        if (key == lastFeed_) return;  // repaint only when data changed
        lastFeed_ = key;
        // Only signals that were accepted or are still running; rejected, ignored and held ones stay in History.
        List<Object^>^ shown = gcnew List<Object^>();
        for each (Object^ o in items) {
            String^ st = J::Str(J::Obj(o), "state");
            if (st != "Rejected" && st != "Ignored" && st != "Expired" && st != "Historical" && st != "Review" && st != "Previewed") shown->Add(o);
        }
        feedItems_ = shown->ToArray();  // row index = position here (double-click opens it)
        feed_->EmptyText = items->Length > shown->Count
                               ? Tr("No accepted signals right now. Rejected, ignored and held signals are in History.")
                               : hasSources_ ? Tr("No new signals since Pipkite started. New ones from your channels appear here; earlier ones are in History.")
                               : Tr("No signals yet. Add a Telegram source and keep Pipkite running; new messages from your chats appear here. "
                                 "Use Signal rules to test a sample without sending anything.");
        String^ selected = feed_->SelectedRows->Count > 0 ? dynamic_cast<String^>(feed_->SelectedRows[0]->Tag) : nullptr;
        feed_->SuspendLayout();
        feed_->Rows->Clear();
        for each (Object^ o in feedItems_) {
            JObj^ f = J::Obj(o);
            String^ entry = "";
            array<Object^>^ en = J::Arr(f, "entry");
            if (en->Length == 2) {
                double lo = Convert::ToDouble(en[0]), hi = Convert::ToDouble(en[1]);
                entry = lo == hi ? J::Fmt(lo) : J::Fmt(lo) + " - " + J::Fmt(hi);
            }
            String^ tps = "";
            for each (Object^ tp in J::Arr(f, "tps")) tps += (tps == "" ? "" : ", ") + J::Fmt(Convert::ToDouble(tp));
            String^ tickets = "";
            for each (Object^ tk in J::Arr(f, "tickets")) tickets += (tickets == "" ? "" : ",") + Convert::ToString(tk);
            String^ fill = J::Has(f, "requested") ? J::Fmt(J::Num(f, "requested"), 2) + " / " + J::Fmt(J::Num(f, "filled"), 2) : "";
            String^ symbol = J::Str(f, "symbol") == "" ? "-" : J::Str(f, "symbol");
            int idx = feed_->Rows->Add(gcnew array<Object^>{J::ShortTime(J::Int(f, "at")), J::Str(f, "source"), symbol, J::Str(f, "side"), J::Has(f, "lots") ? J::Fmt(J::Num(f, "lots"), 2) : "",
                                                              entry, J::Has(f, "sl") ? J::Fmt(J::Num(f, "sl")) : "", tps, J::Str(f, "state"), J::Str(f, "commandState"), fill, tickets,
                                                              J::Has(f, "spread") ? J::Fmt(J::Num(f, "spread")) : "", J::Has(f, "latencyMs") ? I18n::F("{0} ms", J::Fmt(J::Num(f, "latencyMs"), 1)) : "",
                                                              AiText(f), J::Str(f, "parser"), I18n::Engine(J::Str(f, "reason"))});
            feed_->Rows[idx]->Tag = J::Str(f, "key");
            feed_->Rows[idx]->Cells["ai"]->ToolTipText = AiTooltip(f);  // full verdict + reasons on hover
            if (selected != nullptr && selected == J::Str(f, "key")) feed_->Rows[idx]->Selected = true;
        }
        feed_->ResumeLayout();
    }

    void OnCellFormatting(Object^, DataGridViewCellFormattingEventArgs^ e) {
        String^ col = feed_->Columns[e->ColumnIndex]->Name;
        // the cells hold the engine's words: colour from them, then show them translated
        String^ raw = dynamic_cast<String^>(e->Value);
        if (col == "state" || col == "command") {
            e->CellStyle->ForeColor = Theme::StateColor(raw);
            e->Value = I18n::Engine(raw);
            e->FormattingApplied = true;
        } else if (col == "ai") {
            e->CellStyle->ForeColor = AiColor(raw);
            e->Value = AiShown(raw);
            e->FormattingApplied = true;
        }
    }
    // "Good 0.82" -> the verdict word translated, the score kept
    static String^ AiShown(String^ raw) {
        if (String::IsNullOrEmpty(raw)) return raw;
        const int space = raw->IndexOf(' ');
        return space < 0 ? I18n::Engine(raw) : I18n::Engine(raw->Substring(0, space)) + raw->Substring(space);
    }

    // AI verdict as shown in the feed: "Good 0.82", "Uncertain", "Checking...", "-".
    static String^ AiText(JObj^ f) {
        String^ v = J::Str(f, "ai");
        if (v == "" || v == "Off") return "-";
        if (v == "Pending") return "Checking...";  // shown translated by AiShown
        JObj^ d = J::Obj(f, "aiDetail");
        if (d != nullptr && J::Has(d, "score")) return v + " " + J::Fmt(J::Num(d, "score"), 2);
        return v;
    }
    static Color AiColor(String^ text) {
        if (text == nullptr) return Theme::TextMuted;
        if (text->StartsWith("Good")) return Theme::Success;
        if (text->StartsWith("Bad")) return Theme::Danger;
        if (text->StartsWith("Uncertain")) return Theme::Warning;
        if (text->StartsWith("Checking")) return Theme::Accent;
        return Theme::TextMuted;
    }
    static String^ AiTooltip(JObj^ f) {
        JObj^ d = J::Obj(f, "aiDetail");
        if (d == nullptr) {
            String^ v = J::Str(f, "ai");
            return v == "Pending" ? Tr("Waiting for the backend's assessment...") : v == "Off" || v == "" ? Tr("No AI assessment for this signal.") : I18n::Engine(v);
        }
        String^ t = Tr("Verdict: ") + I18n::Engine(J::Str(d, "verdict"));
        if (J::Has(d, "score")) t += Tr("   Score: ") + J::Fmt(J::Num(d, "score"), 2) + (J::Bool(d, "scoreCalibrated") ? Tr(" (calibrated)") : "");
        if (J::Str(d, "provider") != "") t += "   (" + J::Str(d, "provider") + ")";
        for each (Object^ r in J::Arr(d, "reasons")) t += "\n- " + Convert::ToString(r);
        if (J::Str(d, "unavailableReason") != "") t += "\n" + I18n::Engine(J::Str(d, "unavailableReason"));
        return t;
    }

    void OpenSelected(int row) {
        if (row < 0 || feedItems_ == nullptr || row >= feedItems_->Length) return;
        JObj^ f = J::Obj(feedItems_[row]);
        if (OpenDetail != nullptr) OpenDetail(J::Str(f, "chatId"), J::Str(f, "messageId"), (int)J::Int(f, "revision"));
    }
    void OnFeedDoubleClick(Object^, DataGridViewCellEventArgs^ e) { OpenSelected(e->RowIndex); }
    void OnFeedKey(Object^, KeyEventArgs^ e) {
        if (e->KeyCode == Keys::Enter && feed_->CurrentRow != nullptr) {
            OpenSelected(feed_->CurrentRow->Index);
            e->Handled = true;
        }
    }

    void OnChartTimer(Object^, EventArgs^) {
        if (Client == nullptr || !Client->Connected || !Visible) return;
        JObj^ p = J::New();
        p["fromMs"] = DateTimeOffset::UtcNow.AddDays(-7).ToUnixTimeMilliseconds();
        Client->Call("profit.curve", p, gcnew ResponseHandler(this, &DashboardPage::OnCurve));
    }

    // X is minutes relative to baseMs: raw epoch minutes (~3e7) exceed float precision and collapse nearby points.
    static void Fill(List<PointF>^ dst, array<Object^>^ src, double baseMs) {
        dst->Clear();
        for each (Object^ o in src) {
            array<Object^>^ pt = J::Arr(o);
            if (pt->Length != 2) continue;
            double x = (Convert::ToDouble(pt[0]) - baseMs) / 60000.0, y = Convert::ToDouble(pt[1]);
            if (Double::IsNaN(x) || Double::IsInfinity(x) || Double::IsNaN(y) || Double::IsInfinity(y)) continue;
            dst->Add(PointF((float)x, (float)y));
        }
    }

    void OnCurve(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ r = J::Obj(result);
        const double baseMs = (double)DateTimeOffset::UtcNow.AddDays(-8).ToUnixTimeMilliseconds();
        Fill(equityChart_->SeriesA, J::Arr(r, "equity"), baseMs);
        Fill(equityChart_->SeriesB, J::Arr(r, "balance"), baseMs);
        Fill(realizedChart_->SeriesA, J::Arr(r, "realized"), baseMs);
        equityChart_->Invalidate();
        realizedChart_->Invalidate();
    }
};

}  // namespace PipkiteUI
