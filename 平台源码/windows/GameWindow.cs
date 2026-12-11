using System;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyVersion("1.0.3.0")]
[assembly: AssemblyFileVersion("1.0.3.0")]
[assembly: AssemblyInformationalVersion("1.0.3")]

internal static class Launcher
{
    [STAThread]
    private static void Main()
    {
        AppDomain.CurrentDomain.AssemblyResolve += delegate(object sender, ResolveEventArgs args)
        {
            string name = new AssemblyName(args.Name).Name;
            if (!name.StartsWith("Microsoft.Web.WebView2.", StringComparison.Ordinal)) return null;
            string path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "lib", name + ".dll");
            return File.Exists(path) ? Assembly.LoadFrom(path) : null;
        };
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new GameWindow());
    }
}

internal sealed class GameWindow : Form
{
    private const string GameHost = "vn-game.local";

    public GameWindow()
    {
        Text = "概率论不挂科才能谈恋爱";
        StartPosition = FormStartPosition.CenterScreen;
        AutoScaleMode = AutoScaleMode.Dpi;
        ClientSize = new Size(1200, 675);
        MinimumSize = new Size(520, 400);
        Shown += OpenGame;
    }

    private async void OpenGame(object sender, EventArgs args)
    {
        try
        {
            string root = AppDomain.CurrentDomain.BaseDirectory;
            if (!File.Exists(Path.Combine(root, "index.html")))
                throw new FileNotFoundException("找不到 index.html。请保留游戏的完整目录。");
            string storage = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "ProbabilityRomance");
            var environment = await Microsoft.Web.WebView2.Core.CoreWebView2Environment.CreateAsync(null, storage);
            var web = new Microsoft.Web.WebView2.WinForms.WebView2 { Dock = DockStyle.Fill };
            Controls.Add(web);
            await web.EnsureCoreWebView2Async(environment);
            var core = web.CoreWebView2;
            core.SetVirtualHostNameToFolderMapping(GameHost, root, Microsoft.Web.WebView2.Core.CoreWebView2HostResourceAccessKind.Deny);
            core.AddWebResourceRequestedFilter("http://*", Microsoft.Web.WebView2.Core.CoreWebView2WebResourceContext.All);
            core.AddWebResourceRequestedFilter("https://*", Microsoft.Web.WebView2.Core.CoreWebView2WebResourceContext.All);
            core.WebResourceRequested += delegate(object source, Microsoft.Web.WebView2.Core.CoreWebView2WebResourceRequestedEventArgs request)
            {
                if (!IsGameOrigin(request.Request.Uri))
                    request.Response = environment.CreateWebResourceResponse(null, 403, "Forbidden", "");
            };
            core.DocumentTitleChanged += delegate { if (!String.IsNullOrWhiteSpace(core.DocumentTitle)) Text = core.DocumentTitle; };
            core.NavigationStarting += delegate(object source, Microsoft.Web.WebView2.Core.CoreWebView2NavigationStartingEventArgs navigation)
            {
                navigation.Cancel = !IsGameOrigin(navigation.Uri);
            };
            core.NewWindowRequested += delegate(object source, Microsoft.Web.WebView2.Core.CoreWebView2NewWindowRequestedEventArgs request)
            {
                request.Handled = true;
            };
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.AreDevToolsEnabled = false;
            core.Navigate("https://" + GameHost + "/index.html");
        }
        catch (Exception error)
        {
            if (IsDisposed) return;
            MessageBox.Show(this, error.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }

    private static bool IsGameOrigin(string address)
    {
        Uri uri;
        return Uri.TryCreate(address, UriKind.Absolute, out uri)
            && uri.Scheme == Uri.UriSchemeHttps && uri.Host == GameHost && uri.IsDefaultPort;
    }
}
