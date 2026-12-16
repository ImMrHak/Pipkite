#pragma once
// MetaTrader: terminal selection, one-click start with the EA attached (optionally automatic), pairing, account identity,
// broker connection, symbol specifications and symbol mapping, and explicit copier-owned actions.

#include "ChannelDialog.h"
#include "Pages.h"

namespace PipkiteUI {

public ref class MetaTraderPage : public PageBase {
public:
    MetaTraderPage() {
        FlowLayoutPanel^ stack = L::Stack();

        // terminal: pick, start with the EA attached, optionally at every Pipkite start
        FlowLayoutPanel^ term = gcnew FlowLayoutPanel();
        term->FlowDirection = FlowDirection::TopDown;
        term->AutoSize = true;
        terminals_ = gcnew BufferedGrid();
        terminals_->Width = 960;
        terminals_->Height = 110;
        terminals_->AddCol("origin", Tr("Your MetaTrader terminal"), 420)->AutoSizeMode = DataGridViewAutoSizeColumnMode::Fill;
        terminals_->AddCol("state", Tr("Status"), 240);
        terminals_->EmptyText = Tr("Open MetaTrader 5 and it will appear here.");
        terminals_->AccessibleName = Tr("Your MetaTrader 5 terminals");
        term->Controls->Add(terminals_);
        Button^ start = L::Btn(Tr("Start MetaTrader"), "accent", Tr("Open MetaTrader with the Pipkite EA attached. Log in to your broker and Pipkite connects and pairs your account automatically. Nothing is traded until you turn on Automatic."));
        start->Click += gcnew EventHandler(this, &MetaTraderPage::OnStart);
        Button^ detect = L::Btn(Tr("Refresh"), nullptr, Tr("Look again for open MetaTrader 5 terminals."));
        detect->Click += gcnew EventHandler(this, &MetaTraderPage::OnDetect);
        Button^ browse = L::Btn(Tr("Choose folder..."), nullptr, Tr("MetaTrader not listed? Choose the folder it is installed in (the one with terminal64.exe). Pipkite checks it can work with it."));
        browse->Click += gcnew EventHandler(this, &MetaTraderPage::OnBrowse);
        symbol_ = L::Box(110);  // EA chart symbol: internal only, not shown to the user
        symbol_->Text = "EURUSD";
        term->Controls->Add(L::Row(start, detect, browse));
        autoLaunch_ = L::Check(Tr("Start MetaTrader automatically when Pipkite starts"));
        autoLaunch_->CheckedChanged += gcnew EventHandler(this, &MetaTraderPage::OnAutoLaunchChanged);
        term->Controls->Add(autoLaunch_);
        terminalStatus_ = L::Wrap("", nullptr, 960);
        term->Controls->Add(terminalStatus_);
        stack->Controls->Add(L::Group(Tr("MetaTrader 5 terminal"), term));

        // connection & pairing
        TableLayoutPanel^ conn = L::Form2();
        bridge_ = gcnew Badge();
        L::AddField(conn, Tr("Bridge"), bridge_);
        bound_ = L::Text("-");
        L::AddField(conn, Tr("Bound account"), bound_);
        pending_ = L::Text("-");
        L::AddField(conn, Tr("Pairing request"), pending_);
        Button^ approve = L::Btn(Tr("Approve pairing..."), "accent", Tr("Confirm the account MetaTrader connected with, by typing its number, to bind Pipkite to it."));
        approve->Click += gcnew EventHandler(this, &MetaTraderPage::OnApprove);
        Button^ unbind = L::Btn(Tr("Unbind account"), "danger", Tr("Disconnect the bound account. Copying pauses until you pair again. Open trades stay at the broker."));
        unbind->Click += gcnew EventHandler(this, &MetaTraderPage::OnUnbind);
        conn->Controls->Add(gcnew Label());
        conn->Controls->Add(L::Row(approve, unbind));
        Button^ closeAll = L::Btn(Tr("Close Pipkite positions..."), "danger",
                                  Tr("Close every open position Pipkite placed on the bound account, at market. Positions you opened yourself are not touched. "
                                  "You confirm by typing the account number."));
        closeAll->Click += gcnew EventHandler(this, &MetaTraderPage::OnClosePositions);
        Button^ cancelAll = L::Btn(Tr("Cancel Pipkite pending orders..."), nullptr,
                                   Tr("Cancel every pending order Pipkite placed on the bound account. Your own orders are not touched. You confirm by typing the "
                                   "account number."));
        cancelAll->Click += gcnew EventHandler(this, &MetaTraderPage::OnCancelPending);
        conn->Controls->Add(gcnew Label());
        conn->Controls->Add(L::Row(closeAll, cancelAll));
        impl_ = L::Text("", "muted");
        conn->Controls->Add(gcnew Label());
        conn->Controls->Add(impl_);
        stack->Controls->Add(L::Group(Tr("Connection and account"), conn));

        // per-channel symbols: one row per Telegram channel, pick the broker symbol it trades
        FlowLayoutPanel^ sym = gcnew FlowLayoutPanel();
        sym->FlowDirection = FlowDirection::TopDown;
        sym->AutoSize = true;
        sym->Controls->Add(L::Wrap(Tr("Only for a channel that posts one instrument: click its Symbol cell and pick the broker symbol it trades. Other channels "
                                   "trade each message's own symbol, found in Execution policy > Symbol limits."),
                                   nullptr, 720));
        catalog_ = gcnew System::Collections::Generic::List<String^>();
        sources_ = gcnew System::Collections::Generic::List<JObj^>();
        chanSym_ = gcnew BufferedGrid();  // read-only cells; clicking the Symbol cell opens a searchable picker
        chanSym_->AllowUserToAddRows = false;
        chanSym_->Width = 720;
        chanSym_->Height = 300;
        chanSym_->AddCol("channel", Tr("Telegram channel"), 400);
        chanSym_->AddCol("symbol", Tr("Symbol to trade (click to choose)"), 300);
        chanSym_->AccessibleName = Tr("Per-channel trade symbols");
        chanSym_->CellClick += gcnew DataGridViewCellEventHandler(this, &MetaTraderPage::OnChanSymClick);
        sym->Controls->Add(chanSym_);
        Button^ saveSym = L::Btn(Tr("Save"), "accent", Tr("Save the symbols you changed. Other channel settings are kept."));
        saveSym->Click += gcnew EventHandler(this, &MetaTraderPage::OnSaveChannelSymbols);
        Button^ refreshSym = L::Btn(Tr("Refresh"), nullptr, Tr("Reload channels and symbols."));
        refreshSym->Click += gcnew EventHandler(this, &MetaTraderPage::OnRefreshChannels);
        sym->Controls->Add(L::Row(saveSym, refreshSym));
        chanStatus_ = L::Wrap("", "muted", 720);
        sym->Controls->Add(chanStatus_);
        stack->Controls->Add(L::Group(Tr("Channel symbols"), sym));

        Controls->Add(stack);
        Header("MetaTrader", Tr("Connect one MetaTrader 5 terminal and account through the Pipkite EA."), this);
    }

    virtual void OnActivated() override {
        if (Client == nullptr || !Client->Connected) return;
        Client->Call("settings.get", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnSettings));
        Client->Call("mt5.status", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnStatus));
        Client->Call("sources.list", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnSources));  // channels -> rows
    }

    virtual void OnSnapshot(JObj^ s) override {
        PageBase::OnSnapshot(s);
        if (!Visible) return;
        JObj^ br = J::Obj(s, "bridge");
        bool connected = J::Bool(br, "connected");
        bool paired = J::Bool(br, "paired");
        bool healthy = J::Bool(br, "healthy");
        String^ text = !connected ? Tr("Not connected") : !paired ? Tr("Connected - pairing required") : healthy ? Tr("Paired and healthy") : Tr("Paired - heartbeat missing");
        bridge_->Set(text, !connected ? Theme::TextMuted : (paired && healthy) ? Theme::Success : Theme::Warning);
        JObj^ b = J::Obj(s, "boundAccount");
        bound_->Text = b == nullptr ? Tr("None") : I18n::F("#{0} @ {1}  (terminal {2})", J::Str(b, "login"), J::Str(b, "server"), J::Str(b, "terminalId"));
        pendingKey_ = J::Obj(br, "pairingPending");
        pending_->Text = pendingKey_ == nullptr ? Tr("None") : I18n::F("#{0} @ {1} is waiting for approval", J::Str(pendingKey_, "login"), J::Str(pendingKey_, "server"));
        impl_->Text = Tr("Bridge implementation: ") + J::Str(br, "implVersion", "-") + Tr("   Heartbeat: ") + (J::Int(br, "heartbeatAgoMs") >= 0 ? I18n::F("{0} ms ago", J::Str(br, "heartbeatAgoMs")) : "-") +
                      "   " + I18n::Engine(J::Str(br, "status"));
        // the last start's message ("MetaTrader is starting...") is over once the EA is connected and paired
        String^ ts = connected && paired ? "" : I18n::Engine(J::Str(J::Obj(s, "terminal"), "status"));
        if (terminalStatus_->Text != ts) terminalStatus_->Text = ts;
        if (verifyUntil_ != DateTime::MinValue && (connected || DateTime::Now > verifyUntil_)) {
            verifyUntil_ = DateTime::MinValue;
            if (connected) ShowInfo(Tr("MetaTrader connected"), Tr("Connection verified: MetaTrader and the Pipkite EA are talking to Pipkite."));
            else ShowError(Tr("MetaTrader did not connect to Pipkite within 2 minutes. In MetaTrader check that:\n\n"
                           "  -  you are logged in to your broker account\n"
                           "  -  the Pipkite EA is on a chart (smiley face at the top right)\n"
                           "  -  Algo Trading is on and \"Allow DLL imports\" is ticked (Tools > Options > Expert Advisors)\n"
                           "  -  MetaTrader runs under the same Windows user as Pipkite"));
        }
        if ((DateTime::Now - lastStatus_).TotalSeconds > 2) {
            lastStatus_ = DateTime::Now;
            Client->Call("mt5.status", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnStatus));
        }
    }

private:
    BufferedGrid^ terminals_;
    TextBox^ symbol_;
    CheckBox^ autoLaunch_;
    Label ^ terminalStatus_, ^pairSteps_;
    String^ savedDataPath_;
    String^ chosenExe_;     // terminal picked with Choose folder: selected after the next refresh
    DateTime verifyUntil_;  // after Start: wait for the bridge to connect until then (MinValue = not waiting)
    bool loading_;
    Badge^ bridge_;
    Label ^ bound_, ^pending_, ^impl_, ^chanStatus_;
    BufferedGrid^ chanSym_;
    System::Collections::Generic::List<String^>^ catalog_;
    System::Collections::Generic::List<JObj^>^ sources_;
    JObj^ pendingKey_;
    DateTime lastStatus_;
    int pendingSaves_;
    String^ saveError_;

    void OnDetect(Object^, EventArgs^) { Client->Call("mt5.detectTerminals", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnTerminals)); }

    void OnSettings(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ st = J::Obj(result);
        loading_ = true;
        symbol_->Text = J::Str(st, "mt5.chartSymbol", "EURUSD");
        autoLaunch_->Checked = J::Str(st, "mt5.autoLaunch", "false") == "true";
        loading_ = false;
        savedDataPath_ = J::Str(st, "mt5.dataPath");
        OnDetect(nullptr, nullptr);
    }

    void OnTerminals(bool ok, Object^ result, String^ error) {
        if (!ok) return;
        terminals_->Rows->Clear();
        for each (Object^ o in J::Arr(result)) {
            JObj^ t = J::Obj(o);
            String^ state = !J::Bool(t, "exeFound")       ? Tr("terminal64.exe not found")
                            : J::Bool(t, "needsFirstRun") ? Tr("Installed, never opened: Start opens it once to finish setup")
                            : J::Bool(t, "running")       ? Tr("Running")
                                                          : Tr("Not running");
            if (J::Bool(t, "hasEA") && J::Bool(t, "hasDll")) state += Tr("  ·  EA installed");
            int idx = terminals_->Rows->Add(gcnew array<Object^>{J::Str(t, "origin") == "" ? Tr("(unknown installation)") : J::Str(t, "origin"), state});
            terminals_->Rows[idx]->Tag = t;
            if (chosenExe_ != nullptr ? J::Str(t, "exePath") == chosenExe_ : J::Str(t, "dataPath") == savedDataPath_) terminals_->Rows[idx]->Selected = true;
        }
        if (terminals_->Rows->Count == 1) terminals_->Rows[0]->Selected = true;
        terminals_->EmptyText = Tr("No MetaTrader 5 terminal found for this Windows user. Install MetaTrader 5 from your broker and open it once.");
        terminals_->Invalidate();
    }

    JObj^ SelectedTerminal() {
        if (terminals_->SelectedRows->Count == 0) return nullptr;
        return dynamic_cast<JObj^>(terminals_->SelectedRows[0]->Tag);
    }

    bool ConfirmStart(String^ when) {
        return MessageBox::Show(FindForm(),
                                when + "\n\n" +
                                    I18n::F("  -  install the Pipkite EA and bridge DLL into this terminal\n"
                                            "  -  open MetaTrader with the EA on a {0} chart\n"
                                            "  -  turn on Algo Trading and DLL imports in that terminal\n\n"
                                            "Once the account is paired, new signals are copied to it. Pause copying stops new trades.",
                                            symbol_->Text->Trim()),
                                Tr("Start MetaTrader"), MessageBoxButtons::OKCancel, MessageBoxIcon::Information) == DialogResult::OK;
    }

    void OnStart(Object^, EventArgs^) {
        JObj^ t = SelectedTerminal();
        if (t == nullptr) return ShowError(Tr("Select a MetaTrader 5 terminal first."));
        if (!ConfirmStart(Tr("Pipkite will:"))) return;
        JObj^ p = J::New();
        p["dataPath"] = J::Str(t, "dataPath");
        p["exePath"] = J::Str(t, "exePath");
        p["chartSymbol"] = symbol_->Text->Trim();
        terminalStatus_->Text = Tr("Starting MetaTrader...");
        Client->Call("mt5.launch", p, gcnew ResponseHandler(this, &MetaTraderPage::OnLaunched));
    }

    void OnLaunched(bool ok, Object^ result, String^ error) {
        if (!ok) {
            terminalStatus_->Text = I18n::Engine(error);
            return ShowError(error);
        }
        JObj^ r = J::Obj(result);
        terminalStatus_->Text = I18n::Engine(J::Str(r, "message"));
        // first start only creates the data folder; otherwise prove the EA really reaches Pipkite
        if (J::Str(r, "state") != "firstRun") verifyUntil_ = DateTime::Now.AddMinutes(2);
        OnDetect(nullptr, nullptr);
    }

    void OnAutoLaunchChanged(Object^, EventArgs^) {
        if (loading_) return;
        JObj^ values = J::New();
        if (autoLaunch_->Checked) {
            JObj^ t = SelectedTerminal();
            if (t == nullptr || !ConfirmStart(Tr("Each time Pipkite starts and MetaTrader is not already open, Pipkite will:"))) {
                loading_ = true;
                autoLaunch_->Checked = false;
                loading_ = false;
                if (t == nullptr) ShowError(Tr("Select a MetaTrader 5 terminal first."));
                return;
            }
            values["mt5.dataPath"] = J::Str(t, "dataPath");
            values["mt5.exePath"] = J::Str(t, "exePath");
            values["mt5.chartSymbol"] = symbol_->Text->Trim();
        }
        values["mt5.autoLaunch"] = autoLaunch_->Checked ? "true" : "false";
        JObj^ p = J::New();
        p["values"] = values;
        Client->Call("settings.save", p, SimpleHandler());
    }

    void OnBrowse(Object^, EventArgs^) {
        FolderBrowserDialog^ d = gcnew FolderBrowserDialog();
        d->Description = Tr("Choose the folder MetaTrader 5 is installed in (it contains terminal64.exe)");
        if (d->ShowDialog(FindForm()) != DialogResult::OK) return;
        JObj^ p = J::New();
        p["folder"] = d->SelectedPath;
        terminalStatus_->Text = I18n::F("Checking {0}...", d->SelectedPath);
        Client->Call("mt5.checkFolder", p, gcnew ResponseHandler(this, &MetaTraderPage::OnFolderChecked));
    }

    void OnFolderChecked(bool ok, Object^ result, String^ error) {
        if (!ok) return ShowError(error);
        JObj^ r = J::Obj(result);
        String^ report = "";
        for each (Object^ o in J::Arr(r, "checks")) {
            JObj^ c = J::Obj(o);
            report += (J::Bool(c, "ok") ? "OK      " : "FAILED  ") + I18n::Engine(J::Str(c, "name")) + "\n          " + I18n::Engine(J::Str(c, "detail")) + "\n";
        }
        if (!J::Bool(r, "ok")) return ShowError(Tr("Pipkite can't use this folder:\n\n") + report);
        chosenExe_ = J::Str(J::Obj(r, "terminal"), "exePath");
        String^ next = J::Bool(r, "bridgeConnected") ? Tr("MetaTrader is already connected to Pipkite.")
                                                      : Tr("Click Start MetaTrader: Pipkite installs its EA, opens MetaTrader and confirms the connection.");
        ShowInfo(Tr("MetaTrader 5 found"), report + "\n" + next);
        OnDetect(nullptr, nullptr);
    }

    void OnApprove(Object^, EventArgs^) {
        if (pendingKey_ == nullptr) return ShowError(Tr("No pairing request is pending. Start MetaTrader above and log in to your broker account first."));
        String^ typed = Prompt::Ask(FindForm(), Tr("Approve pairing"),
                                    I18n::F("Destination account #{0} on {1}. Type the account number to bind Pipkite to this terminal and account:",
                                            J::Str(pendingKey_, "login"), J::Str(pendingKey_, "server")),
                                    "", false);
        if (typed == nullptr) return;
        JObj^ p = J::New();
        p["confirmLogin"] = typed->Trim();
        Client->Call("mt5.approvePairing", p, SimpleHandler());
    }

    void OnUnbind(Object^, EventArgs^) {
        if (MessageBox::Show(FindForm(), Tr("Unbind the account? Copying pauses until a terminal is paired again. Existing positions stay at the broker."), "Pipkite",
                             MessageBoxButtons::YesNo, MessageBoxIcon::Warning) == DialogResult::Yes)
            Client->Call("mt5.unbind", nullptr, SimpleHandler());
    }

    // Polled (~2s): refresh the catalog of all broker symbols for the picker. Rows are not rebuilt here.
    void OnStatus(bool ok, Object^ result, String^) {
        if (!ok) return;
        JObj^ r = J::Obj(result);
        catalog_->Clear();
        array<Object^>^ catalog = J::Arr(r, "catalog");
        if (catalog != nullptr && catalog->Length > 0) {
            for each (Object ^ o in catalog) { String^ n = o->ToString(); if (n != "") catalog_->Add(n); }
        } else {
            for each (Object ^ o in J::Arr(r, "symbols")) { String^ n = J::Str(J::Obj(o), "name"); if (n != "") catalog_->Add(n); }
        }
        chanStatus_->Text = catalog_->Count == 0
            ? Tr("No symbols yet - Start MetaTrader above and connect; the full broker list then appears when you click a Symbol cell.")
            : String::Format(Tr("{0} broker symbols available - click a channel's Symbol cell to search and pick, then Save."), catalog_->Count);
    }

    // Rows are built once per activate/refresh (not on the poll), one per Telegram channel.
    void OnSources(bool ok, Object^ result, String^) {
        if (!ok) return;
        sources_->Clear();
        for each (Object ^ o in J::Arr(result)) sources_->Add(J::Obj(o));
        chanSym_->Rows->Clear();
        for each (JObj ^ b in sources_) {
            int idx = chanSym_->Rows->Add(gcnew array<Object^>{J::Str(b, "title") + (J::Bool(b, "enabled", true) ? "" : Tr("  (paused)")), SymbolText(J::Str(b, "tradeSymbol"))});
            chanSym_->Rows[idx]->Tag = J::Str(b, "tradeSymbol");
        }
        chanSym_->EmptyText = sources_->Count == 0 ? Tr("No channels yet - add Telegram source channels first (Telegram sources page or the wizard).") : "";
    }

    // Click a Symbol cell -> searchable picker of every broker symbol from the terminal.
    void OnChanSymClick(Object^, DataGridViewCellEventArgs^ e) {
        if (e->RowIndex < 0 || chanSym_->Columns[e->ColumnIndex]->Name != "symbol") return;
        if (catalog_ == nullptr || catalog_->Count == 0) { ShowError(Tr("No symbols yet - connect MetaTrader first (Start above), then click again.")); return; }
        String^ current = Convert::ToString(chanSym_->Rows[e->RowIndex]->Tag);
        SymbolPickerDialog^ d = gcnew SymbolPickerDialog(catalog_, current, true);
        if (d->ShowDialog(FindForm()) == System::Windows::Forms::DialogResult::OK && d->Selected != nullptr) {
            chanSym_->Rows[e->RowIndex]->Tag = d->Selected;
            chanSym_->Rows[e->RowIndex]->Cells["symbol"]->Value = SymbolText(d->Selected);
        }
    }

    static String^ SymbolText(String^ sym) { return String::IsNullOrEmpty(sym) ? Tr("Each message's own symbol") : sym; }

    void OnRefreshChannels(Object^, EventArgs^) {
        Client->Call("mt5.status", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnStatus));
        Client->Call("sources.list", nullptr, gcnew ResponseHandler(this, &MetaTraderPage::OnSources));
    }

    // only the changed rows, one field each: the channels' other settings (and channels added meanwhile) are kept
    void OnSaveChannelSymbols(Object^, EventArgs^) {
        if (sources_->Count == 0) return ShowError(Tr("No channels to save. Add Telegram source channels first."));
        pendingSaves_ = 0;
        saveError_ = nullptr;
        for (int i = 0; i < sources_->Count && i < chanSym_->Rows->Count; i++) {
            String^ sym = Convert::ToString(chanSym_->Rows[i]->Tag);
            if (sym == J::Str(sources_[i], "tradeSymbol")) continue;
            JObj^ p = J::New();
            p["chatId"] = J::Str(sources_[i], "chatId");
            p["tradeSymbol"] = sym;
            ++pendingSaves_;
            Client->Call("source.update", p, gcnew ResponseHandler(this, &MetaTraderPage::OnChannelSaved));
        }
        if (pendingSaves_ == 0) ShowInfo(Tr("Channel symbols"), Tr("Nothing changed."));
    }
    void OnChannelSaved(bool ok, Object^, String^ error) {
        if (!ok) saveError_ = error;
        if (--pendingSaves_ > 0) return;
        if (saveError_ != nullptr) ShowError(Tr("Not saved: ") + I18n::Engine(saveError_));
        else ShowInfo(Tr("Channel symbols"), Tr("Saved. Channels with a symbol trade only it; the others trade each message's own symbol."));
        OnRefreshChannels(nullptr, nullptr);
    }

    void Manage(String^ action, String^ what) {
        JObj^ snap = LastSnapshot;
        JObj^ b = J::Obj(snap, "boundAccount");
        if (b == nullptr) return ShowError(Tr("No account is bound."));
        JObj^ acc = J::Obj(snap, "account");
        const Int64 count = J::Int(acc, action == "close_positions" ? "copierOpenPositions" : "copierPendingOrders");
        String^ typed = Prompt::Ask(FindForm(), what, I18n::F("{0}: {1} placed by Pipkite on account #{2} ({3}). Your own trades are not touched. Type the account number to confirm:",
                                                             what, count, J::Str(b, "login"), J::Str(b, "server")), "", false);
        if (typed == nullptr) return;
        JObj^ p = J::New();
        p["action"] = action;
        p["confirmLogin"] = typed->Trim();
        p["expectedCount"] = count;
        Client->Call("mt5.manage", p, SimpleHandler());
    }
    void OnCancelPending(Object^, EventArgs^) { Manage("cancel_pending", Tr("Cancel copier pending orders")); }
    void OnClosePositions(Object^, EventArgs^) { Manage("close_positions", Tr("Close copier positions")); }
};

}  // namespace PipkiteUI
