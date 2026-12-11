package com.probabilityromance.game;

import android.app.Activity;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.MimeTypeMap;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

public final class GameActivity extends Activity {
    private static final String HOST = "vn-game.local";
    private WebView game;

    @Override
    public void onCreate(Bundle savedState) {
        super.onCreate(savedState);
        game = new WebView(this);
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setAllowFileAccess(false);
        game.getSettings().setAllowContentAccess(false);
        game.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isGameOrigin(request.getUrl());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String path = url.getPath();
                if (isGameOrigin(url) && isPackagedAsset(path)) {
                    try {
                        String extension = MimeTypeMap.getFileExtensionFromUrl(path);
                        String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(extension);
                        if ("js".equals(extension) || "mjs".equals(extension)) mime = "text/javascript";
                        if (mime == null) mime = "application/octet-stream";
                        return new WebResourceResponse(mime, null, getAssets().open(path.substring(1)));
                    } catch (IOException ignored) {
                        // Fall through to the same missing-resource response as an unknown path.
                    }
                }
                WebResourceResponse missing = new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
                missing.setStatusCodeAndReasonPhrase(404, "Not Found");
                return missing;
            }
        });
        setContentView(game);
        game.loadUrl("https://" + HOST + "/index.html");
    }

    private static boolean isGameOrigin(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getHost()) && url.getPort() == -1;
    }

    private static boolean isPackagedAsset(String path) {
        return path != null && !path.contains("..") && !path.contains("\\")
            && ("/index.html".equals(path) || path.startsWith("/game/") || path.startsWith("/assets/"));
    }

    @Override
    public void onBackPressed() {
        game.evaluateJavascript("window.gameBack && window.gameBack()", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }
}
