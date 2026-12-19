// Pipkite Windows Forms UI entry point (C++/CLI, .NET Framework 4.8).

#include "MainForm.h"

using namespace System;
using namespace System::Threading;
using namespace System::Windows::Forms;

namespace {

void ReportCrash(Exception^ ex) {
    try {
        String^ dir = PipkiteUI::EngineClient::DataDir();
        IO::Directory::CreateDirectory(dir);
        IO::File::AppendAllText(IO::Path::Combine(dir, "ui-errors.log"), DateTime::Now.ToString("s") + " " + ex->ToString() + Environment::NewLine);
    } catch (Exception^) {
    }
    MessageBox::Show(PipkiteUI::I18n::F("Pipkite hit an unexpected UI error and logged it to ui-errors.log in the data folder.\n\n{0}\n\n"
                                        "The engine keeps running independently; reopen the window from the tray or start Pipkite again.",
                                        ex->Message),
                     "Pipkite", MessageBoxButtons::OK, MessageBoxIcon::Error);
}

ref class CrashHandlers {
public:
    static void OnThread(Object^, ThreadExceptionEventArgs^ e) { ReportCrash(e->Exception); }
    static void OnDomain(Object^, UnhandledExceptionEventArgs^ e) {
        Exception^ ex = dynamic_cast<Exception^>(e->ExceptionObject);
        if (ex != nullptr) ReportCrash(ex);
    }
};

}  // namespace

[STAThread]
int main(array<String^>^ args) {
    Application::SetUnhandledExceptionMode(UnhandledExceptionMode::CatchException);
    Application::ThreadException += gcnew ThreadExceptionEventHandler(&CrashHandlers::OnThread);
    AppDomain::CurrentDomain->UnhandledException += gcnew UnhandledExceptionEventHandler(&CrashHandlers::OnDomain);
    bool minimized = false, restart = false;
    for each (String^ a in args) {
        if (a == "--minimized") minimized = true;
        if (a == "--restart") restart = true;  // started by the window it replaces (new language)
    }
    // One UI per Windows session; a second launch just exits (the first window stays in the tray).
    bool created = false;
    Mutex^ single = gcnew Mutex(true, "Local\\Pipkite.UI." + Security::Principal::WindowsIdentity::GetCurrent()->User->Value +
                                          Environment::GetEnvironmentVariable("PIPKITE_INSTANCE"),
                                created);
    if (!created) {
        if (!restart) return 0;
        try {
            if (!single->WaitOne(15000)) return 0;  // the old window is still open: leave it
        } catch (AbandonedMutexException^) {
            // the old window ended without releasing it; the mutex is ours now
        }
    }
    // the chosen language (or the Windows one) before any window is built
    String^ language = PipkiteUI::I18n::SavedChoice(PipkiteUI::EngineClient::DataDir());
    PipkiteUI::I18n::Load(String::IsNullOrEmpty(language) ? PipkiteUI::I18n::WindowsDefault() : language);
    Application::EnableVisualStyles();
    Application::SetCompatibleTextRenderingDefault(false);
    Application::Run(gcnew PipkiteUI::MainForm(minimized));
    GC::KeepAlive(single);
    return 0;
}
