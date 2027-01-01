#!/usr/bin/env python3
"""
Builds GrammarSimulator.apk — Standalone Signed Offline Android APK
Upgraded with:
  - Branded Splash Screen (GrammarSimulator • Dev: RAJ KUMAR)
  - Native Android TextToSpeech Bridge (AndroidBridge.speak / stopSpeak)
  - Native Android File Save Bridge (AndroidBridge.saveBase64File -> Downloads/GrammarSimulator)
  - Daily Study Reminder Alarm & NotificationChannel (ReminderReceiver)
  - Android Launcher Long-Press App Shortcuts (Tenses, Vocab Swipe, Interactive Lab, Mock Exam)
Using Android SDK Build-Tools 36.1.0 + Platform 36 + JDK.
"""
import os
import re
import shutil
import subprocess
import zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
SDK_DIR = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT") or os.path.join(
    os.path.expanduser("~"), "AppData", "Local", "Android", "Sdk"
)
BUILD_TOOLS = os.path.join(SDK_DIR, "build-tools", "36.1.0")
PLATFORM_JAR = os.path.join(SDK_DIR, "platforms", "android-36", "android.jar")

AAPT2 = os.path.join(BUILD_TOOLS, "aapt2.exe")
D8 = os.path.join(BUILD_TOOLS, "d8.bat")
ZIPALIGN = os.path.join(BUILD_TOOLS, "zipalign.exe")
APKSIGNER = os.path.join(BUILD_TOOLS, "apksigner.bat")

WORK_DIR = os.path.join(ROOT, "android-build")
KEYSTORE_PATH = os.path.join(ROOT, "grammarsimulator-release.keystore")
OUT_APK = os.path.join(ROOT, "app", "GrammarSimulator.apk")

MANIFEST_XML = """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.rajkumar.grammarsimulator"
    android:versionCode="36"
    android:versionName="3.6.0">

    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="35" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />

    <queries>
        <intent>
            <action android:name="android.intent.action.TTS_SERVICE" />
        </intent>
    </queries>

    <application
        android:label="GrammarSimulator"
        android:icon="@mipmap/ic_launcher"
        android:hardwareAccelerated="true"
        android:allowBackup="false"
        android:fullBackupContent="false"
        android:theme="@android:style/Theme.Material.Light.NoActionBar">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:configChanges="orientation|screenSize|screenLayout|keyboardHidden|uiMode">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
            <meta-data
                android:name="android.app.shortcuts"
                android:resource="@xml/shortcuts" />
        </activity>

        <receiver
            android:name=".ReminderReceiver"
            android:exported="false" />

        <receiver
            android:name=".DailyWordWidgetProvider"
            android:exported="true"
            android:label="GrammarSimulator Daily Word">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/daily_word_widget_info" />
        </receiver>

        <provider
            android:name=".ApkFileProvider"
            android:authorities="com.rajkumar.grammarsimulator.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true" />
    </application>
</manifest>
"""

STRINGS_XML = """<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">GrammarSimulator</string>
    <string name="sc_tenses">12 Tenses Hub</string>
    <string name="sc_swipe">Vocab Card Swipe</string>
    <string name="sc_lab">Interactive Lab</string>
    <string name="sc_mock">Mock Exam Arena</string>
</resources>
"""

SHORTCUTS_XML = """<?xml version="1.0" encoding="utf-8"?>
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
    <shortcut
        android:shortcutId="sc_tenses"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher"
        android:shortcutShortLabel="@string/sc_tenses">
        <intent
            android:action="android.intent.action.VIEW"
            android:targetPackage="com.rajkumar.grammarsimulator"
            android:targetClass="com.rajkumar.grammarsimulator.MainActivity">
            <extra android:name="route" android:value="tenses" />
        </intent>
    </shortcut>
    <shortcut
        android:shortcutId="sc_swipe"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher"
        android:shortcutShortLabel="@string/sc_swipe">
        <intent
            android:action="android.intent.action.VIEW"
            android:targetPackage="com.rajkumar.grammarsimulator"
            android:targetClass="com.rajkumar.grammarsimulator.MainActivity">
            <extra android:name="route" android:value="vocab?tab=swipe" />
        </intent>
    </shortcut>
    <shortcut
        android:shortcutId="sc_lab"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher"
        android:shortcutShortLabel="@string/sc_lab">
        <intent
            android:action="android.intent.action.VIEW"
            android:targetPackage="com.rajkumar.grammarsimulator"
            android:targetClass="com.rajkumar.grammarsimulator.MainActivity">
            <extra android:name="route" android:value="lab" />
        </intent>
    </shortcut>
    <shortcut
        android:shortcutId="sc_mock"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher"
        android:shortcutShortLabel="@string/sc_mock">
        <intent
            android:action="android.intent.action.VIEW"
            android:targetPackage="com.rajkumar.grammarsimulator"
            android:targetClass="com.rajkumar.grammarsimulator.MainActivity">
            <extra android:name="route" android:value="mock-exam" />
        </intent>
    </shortcut>
</shortcuts>
"""

REMINDER_RECEIVER_JAVA = """package com.rajkumar.grammarsimulator;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.Calendar;

public class ReminderReceiver extends BroadcastReceiver {
    public static final String CHANNEL_ID = "grammarsimulator_study_reminder";
    public static final String[] DAILY_WORDS_EN = {
        "Resilient", "Diligent", "Concise", "Abundant", "Candid", "Eloquence",
        "Pragmatic", "Ambitious", "Curious", "Versatile", "Integrity", "Empathy",
        "Grateful", "Patience", "Precision", "Courage", "Clarity", "Harmony",
        "Persistent", "Eloquent", "Benevolent", "Innovate", "Lucid", "Steadfast",
        "Mindful", "Vibrant", "Serene", "Astute", "Thrive", "Excellence"
    };
    public static final String[] DAILY_WORDS_HI = {
        "लचीला / संघर्षशील (रिज़िलिएंट)", "मेहनती (डिलिजेंट)", "संक्षिप्त व स्पष्ट (कंसाइज़)", "प्रचुर (अबंडेंट)", "स्पष्टवादी (कैंडिड)", "वाक्पटुता (एलोकेंस)",
        "व्यावहारिक (प्रैग्मैटिक)", "महत्वाकांक्षी (एम्बिशियस)", "जिज्ञासु (क्यूरियस)", "बहुमुखी (वर्सटाइल)", "ईमानदारी / निष्ठा (इंटीग्रिटी)", "सहानुभूति (एम्पैथी)",
        "आभारी (ग्रेटफ़ुल)", "धैर्य (पेशेंस)", "सटीकता (प्रिसिज़न)", "साहस (करेज)", "स्पष्टता (क्लैरिटी)", "सामंजस्य (हार्मनी)",
        "दृढ़ निश्चयी (पर्सिस्टेंट)", "प्रभावशाली वक्ता (एलोकेंट)", "दयालु / परोपकारी (बेनेवोलेंट)", "नवाचार करना (इनोवेट)", "सुबोध / साफ़ (लूसिड)", "अडिग (स्टेडफास्ट)",
        "सजग (माइंडफुल)", "ऊर्जावान (वाइब्रेंट)", "शांत (सेरीन)", "चतुर / सूक्ष्मदर्शी (एस्ट्यूट)", "प्रगति करना (थ्राइव)", "उत्कृष्टता (एक्सीलेंस)"
    };

    public static int todayIndex() {
        return Math.abs(Calendar.getInstance().get(Calendar.DAY_OF_YEAR)) % DAILY_WORDS_EN.length;
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID,
                "Daily Study Reminder",
                NotificationManager.IMPORTANCE_DEFAULT
            );
            nm.createNotificationChannel(ch);
        }

        Intent openApp = new Intent(context, MainActivity.class);
        openApp.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent pi = PendingIntent.getActivity(context, 101, openApp, piFlags);

        int idx = todayIndex();
        String wEn = DAILY_WORDS_EN[idx];
        String wHi = DAILY_WORDS_HI[idx];

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(context, CHANNEL_ID)
            : new Notification.Builder(context);

        builder.setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle("Word of the Day: " + wEn)
            .setContentText(wHi + " — Tap to practice 10 min! (GrammarSimulator)")
            .setStyle(new Notification.BigTextStyle().bigText(wEn + " = " + wHi + "\\nPractice Tenses, Vocab & Grammar 10 min today!"))
            .setAutoCancel(true)
            .setContentIntent(pi);

        nm.notify(7001, builder.build());
    }
}
"""

WIDGET_BG_XML = """<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient android:startColor="#0B2152" android:endColor="#312E81" android:angle="135" />
    <corners android:radius="18dp" />
    <stroke android:width="1.5dp" android:color="#38BDF8" />
</shape>
"""

WIDGET_LAYOUT_XML = """<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="14dp"
    android:background="@drawable/widget_bg"
    android:gravity="center_vertical">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:gravity="center_vertical">
        <TextView
            android:id="@+id/widget_brand"
            android:layout_width="0dp"
            android:layout_weight="1"
            android:layout_height="wrap_content"
            android:text="GrammarSimulator • Word of the Day"
            android:textColor="#BAE6FD"
            android:textSize="11sp"
            android:textStyle="bold" />
        <TextView
            android:id="@+id/widget_streak"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Daily"
            android:textColor="#FDE047"
            android:textSize="11sp"
            android:textStyle="bold" />
    </LinearLayout>

    <TextView
        android:id="@+id/widget_word_en"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="4dp"
        android:text="Resilient"
        android:textColor="#FFFFFF"
        android:textSize="22sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/widget_word_hi"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:text="लचीला / संघर्षशील"
        android:textColor="#E2E8F0"
        android:textSize="13sp" />
</LinearLayout>
"""

WIDGET_INFO_XML = """<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="90dp"
    android:updatePeriodMillis="86400000"
    android:initialLayout="@layout/widget_daily_word"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen" />
"""

DAILY_WORD_WIDGET_JAVA = """package com.rajkumar.grammarsimulator;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.widget.RemoteViews;

public class DailyWordWidgetProvider extends AppWidgetProvider {
    public static final String PREFS_NAME = "gs_widget_prefs";

    public static void updateAllWidgets(Context context) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(context);
        if (mgr == null) return;
        int[] ids = mgr.getAppWidgetIds(new ComponentName(context, DailyWordWidgetProvider.class));
        if (ids != null && ids.length > 0) {
            for (int id : ids) updateSingleWidget(context, mgr, id);
        }
    }

    private static void updateSingleWidget(Context context, AppWidgetManager mgr, int widgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        int idx = ReminderReceiver.todayIndex();
        String wEn = prefs.getString("word_en", ReminderReceiver.DAILY_WORDS_EN[idx]);
        String wHi = prefs.getString("word_hi", ReminderReceiver.DAILY_WORDS_HI[idx]);
        int streak = prefs.getInt("streak_days", 0);

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_daily_word);
        views.setTextViewText(R.id.widget_word_en, wEn);
        views.setTextViewText(R.id.widget_word_hi, wHi);
        views.setTextViewText(R.id.widget_streak, streak > 0 ? ("🔥 " + streak + "d") : "Tap to Study →");

        Intent openApp = new Intent(context, MainActivity.class);
        openApp.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent pi = PendingIntent.getActivity(context, 202, openApp, piFlags);
        views.setOnClickPendingIntent(R.id.widget_root, pi);
        mgr.updateAppWidget(widgetId, views);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int id : appWidgetIds) {
            updateSingleWidget(context, appWidgetManager, id);
        }
    }
}
"""

APK_PROVIDER_JAVA = """package com.rajkumar.grammarsimulator;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

public class ApkFileProvider extends ContentProvider {
    public static final String AUTHORITY = "com.rajkumar.grammarsimulator.fileprovider";

    private File resolveTargetFile(Uri uri) {
        Context ctx = getContext();
        if (ctx == null || uri == null) return null;
        String path = uri.getPath();
        if (path != null && path.startsWith("/updates/") && path.endsWith(".apk") && !path.contains("..")) {
            return new File(new File(ctx.getFilesDir(), "updates"), path.substring("/updates/".length()));
        }
        if ("/shared/GrammarSimulator.apk".equals(path)) {
            File f = new File(new File(ctx.getFilesDir(), "shared"), "GrammarSimulator.apk");
            if (f.exists()) return f;
            return new File(ctx.getApplicationInfo().sourceDir);
        }
        return null;
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        File f = resolveTargetFile(uri);
        String[] cols = (projection != null && projection.length > 0)
            ? projection
            : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor mc = new MatrixCursor(cols, 1);
        if (f != null && f.exists()) {
            Object[] row = new Object[cols.length];
            for (int i = 0; i < cols.length; i++) {
                if (OpenableColumns.DISPLAY_NAME.equals(cols[i])) {
                    row[i] = f.getName();
                } else if (OpenableColumns.SIZE.equals(cols[i])) {
                    row[i] = f.length();
                }
            }
            mc.addRow(row);
        }
        return mc;
    }

    @Override
    public String getType(Uri uri) {
        return "application/vnd.android.package-archive";
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        File f = resolveTargetFile(uri);
        if (f == null || !f.exists()) {
            throw new FileNotFoundException("APK file not found for URI: " + uri);
        }
        return ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
    }
}
"""

MAIN_ACTIVITY_JAVA = """package com.rajkumar.grammarsimulator;

import android.Manifest;
import android.animation.Animator;
import android.animation.AnimatorListenerAdapter;
import android.animation.AnimatorSet;
import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.animation.AccelerateDecelerateInterpolator;
import android.view.animation.LinearInterpolator;
import android.view.animation.OvershootInterpolator;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Calendar;
import java.util.Enumeration;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final int FILE_CHOOSER_REQ = 1001;
    private static final int NOTIF_PERM_REQ = 1002;
    private static final int UNKNOWN_SOURCES_REQ = 1003;
    private WebView webView;
    private FrameLayout splashOverlay;
    private View splashProgressFill;
    private ValueAnimator splashBackdropAnim;
    private ValueAnimator splashShimmerAnim;
    private ValueAnimator splashLogoSpin1;
    private ValueAnimator splashLogoSpin2;
    private ValueAnimator splashLogoSpin3;
    private AnimatorSet splashRingAnim;
    private ValueAnimator splashTrackAnim;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private boolean minSplashDone = false;
    private boolean webAppReady = false;
    private boolean splashHidden = false;
    private File pendingInstallApkFile = null;
    private volatile boolean updateDownloading = false;

    private static class SplashBackdropView extends View {
        private float phase = 0f;
        private final Paint gradPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint orbPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint starPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint beamPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final float[] sx = {0.12f,0.28f,0.44f,0.62f,0.78f,0.91f,0.18f,0.36f,0.53f,0.71f,0.85f,0.08f,0.24f,0.48f,0.66f,0.82f,0.15f,0.58f};
        private final float[] sy = {0.14f,0.22f,0.11f,0.26f,0.18f,0.34f,0.45f,0.62f,0.48f,0.58f,0.42f,0.74f,0.82f,0.72f,0.86f,0.77f,0.91f,0.93f};
        private final float[] sr = {2.1f,1.5f,2.6f,1.8f,2.3f,1.4f,2.0f,1.6f,2.5f,1.7f,2.2f,1.9f,1.4f,2.4f,1.6f,2.1f,1.5f,2.0f};
        private int lastW = 0, lastH = 0;

        SplashBackdropView(Context ctx) {
            super(ctx);
        }

        void setPhase(float p) {
            phase = p;
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            int w = getWidth();
            int h = getHeight();
            if (w <= 0 || h <= 0) return;

            if (w != lastW || h != lastH) {
                lastW = w;
                lastH = h;
                gradPaint.setShader(new LinearGradient(
                    0f, 0f, w * 0.8f, h,
                    new int[]{Color.parseColor("#040D26"), Color.parseColor("#0B2152"), Color.parseColor("#1E1B4B"), Color.parseColor("#0F172A")},
                    new float[]{0f, 0.38f, 0.72f, 1f},
                    Shader.TileMode.CLAMP
                ));
            }
            canvas.drawRect(0f, 0f, w, h, gradPaint);

            double a = phase * Math.PI * 2.0;
            // Drifting Orb 1 (Cyan-Sky)
            float x1 = (float) (w * 0.78 + Math.cos(a) * w * 0.14);
            float y1 = (float) (h * 0.18 + Math.sin(a) * h * 0.08);
            float r1 = w * 0.56f;
            orbPaint.setShader(new RadialGradient(x1, y1, r1, Color.argb(125, 14, 165, 233), Color.TRANSPARENT, Shader.TileMode.CLAMP));
            canvas.drawCircle(x1, y1, r1, orbPaint);

            // Drifting Orb 2 (Electric Violet-Magenta)
            float x2 = (float) (w * 0.22 + Math.sin(a * 0.9 + 1.2) * w * 0.15);
            float y2 = (float) (h * 0.80 + Math.cos(a * 0.9) * h * 0.09);
            float r2 = w * 0.60f;
            orbPaint.setShader(new RadialGradient(x2, y2, r2, Color.argb(118, 168, 85, 247), Color.TRANSPARENT, Shader.TileMode.CLAMP));
            canvas.drawCircle(x2, y2, r2, orbPaint);

            // Drifting Orb 3 (Subtle Emerald-Gold Aura)
            float x3 = (float) (w * 0.50 + Math.sin(a * 1.3) * w * 0.18);
            float y3 = (float) (h * 0.44 + Math.cos(a * 1.1) * h * 0.10);
            float r3 = w * 0.44f;
            orbPaint.setShader(new RadialGradient(x3, y3, r3, Color.argb(64, 52, 211, 153), Color.TRANSPARENT, Shader.TileMode.CLAMP));
            canvas.drawCircle(x3, y3, r3, orbPaint);

            // Sweeping Diagonal Aurora Light Beam
            float sweepX = -w * 0.5f + phase * (w * 2.2f);
            beamPaint.setShader(new LinearGradient(
                sweepX, 0f, sweepX + w * 0.45f, h * 0.65f,
                new int[]{Color.TRANSPARENT, Color.argb(26, 186, 230, 253), Color.TRANSPARENT},
                null,
                Shader.TileMode.CLAMP
            ));
            canvas.drawRect(0f, 0f, w, h, beamPaint);

            // Twinkling & Rising Cosmic Particles
            float dpScale = getResources().getDisplayMetrics().density;
            for (int i = 0; i < sx.length; i++) {
                float px = sx[i] * w + (float) Math.sin(a + i) * dpScale * 6f;
                float pyNorm = (sy[i] - phase * (0.28f + (i % 3) * 0.10f));
                if (pyNorm < 0f) pyNorm += 1f;
                float py = pyNorm * h;
                int alpha = 75 + (int) (145f * (0.5f + 0.5f * Math.sin(a * 2.0 + i * 0.85)));
                starPaint.setColor(i % 4 == 0 ? Color.argb(alpha, 253, 224, 71) : Color.argb(alpha, 186, 230, 253));
                canvas.drawCircle(px, py, sr[i] * dpScale, starPaint);
            }
        }
    }

    private static class ShimmerTextView extends TextView {
        private LinearGradient shimmerShader;
        private final Matrix shimmerMatrix = new Matrix();
        private float shimmerPos = -0.5f;

        ShimmerTextView(Context ctx) {
            super(ctx);
        }

        void setShimmerProgress(float p) {
            shimmerPos = p;
            invalidate();
        }

        @Override
        protected void onSizeChanged(int w, int h, int oldw, int oldh) {
            super.onSizeChanged(w, h, oldw, oldh);
            if (w > 0) {
                shimmerShader = new LinearGradient(
                    -w * 0.6f, 0f, 0f, 0f,
                    new int[]{Color.WHITE, Color.parseColor("#7DD3FC"), Color.parseColor("#FDE047"), Color.WHITE},
                    new float[]{0f, 0.35f, 0.58f, 1f},
                    Shader.TileMode.CLAMP
                );
                getPaint().setShader(shimmerShader);
            }
        }

        @Override
        protected void onDraw(Canvas canvas) {
            int w = getWidth();
            if (shimmerShader != null && w > 0) {
                shimmerMatrix.setTranslate(shimmerPos * w * 1.9f, 0f);
                shimmerShader.setLocalMatrix(shimmerMatrix);
            }
            super.onDraw(canvas);
        }
    }

    private static class OrbitalArcView extends View {
        private final Paint arcPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF oval = new RectF();
        private final float sweepDeg;
        private final float strokePx;

        OrbitalArcView(Context ctx, int color, float strokePx, float sweepDeg) {
            super(ctx);
            this.strokePx = strokePx;
            this.sweepDeg = sweepDeg;
            arcPaint.setStyle(Paint.Style.STROKE);
            arcPaint.setStrokeCap(Paint.Cap.ROUND);
            arcPaint.setStrokeWidth(strokePx);
            arcPaint.setColor(color);
        }

        @Override
        protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            float pad = strokePx + 4f;
            oval.set(pad, pad, getWidth() - pad, getHeight() - pad);
            canvas.drawArc(oval, 0f, sweepDeg, false, arcPaint);
            canvas.drawArc(oval, 180f, sweepDeg * 0.65f, false, arcPaint);
        }
    }
    private ValueCallback<Uri[]> filePathCallback;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private String pendingSpeakText = null;
    private String pendingSpeakLang = "en";
    private String pendingSpeakUid = "pending";
    private float pendingSpeakRate = 0.92f;
    private long lastBackPressMs = 0L;
    private volatile ServerSocket wifiShareServer = null;
    private volatile boolean wifiShareRunning = false;

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private void cancelSplashAnimators() {
        if (splashBackdropAnim != null) { try { splashBackdropAnim.cancel(); } catch (Exception ignored) {} splashBackdropAnim = null; }
        if (splashShimmerAnim != null) { try { splashShimmerAnim.cancel(); } catch (Exception ignored) {} splashShimmerAnim = null; }
        if (splashLogoSpin1 != null) { try { splashLogoSpin1.cancel(); } catch (Exception ignored) {} splashLogoSpin1 = null; }
        if (splashLogoSpin2 != null) { try { splashLogoSpin2.cancel(); } catch (Exception ignored) {} splashLogoSpin2 = null; }
        if (splashLogoSpin3 != null) { try { splashLogoSpin3.cancel(); } catch (Exception ignored) {} splashLogoSpin3 = null; }
        if (splashRingAnim != null) { try { splashRingAnim.cancel(); } catch (Exception ignored) {} splashRingAnim = null; }
        if (splashTrackAnim != null) { try { splashTrackAnim.cancel(); } catch (Exception ignored) {} splashTrackAnim = null; }
    }

    private static String computeSha256Hex(File file) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        byte[] buf = new byte[16384];
        try (InputStream in = new FileInputStream(file)) {
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
        }
        byte[] digest = md.digest();
        StringBuilder sb = new StringBuilder(digest.length * 2);
        for (byte b : digest) sb.append(String.format(Locale.US, "%02x", b & 0xff));
        return sb.toString();
    }

    private void tryDismissSplash() {
        runOnUiThread(() -> {
            if (splashHidden || splashOverlay == null || !minSplashDone || !webAppReady) return;
            splashHidden = true;
            try {
                if (splashProgressFill != null) {
                    splashProgressFill.animate().scaleX(1f).setDuration(140).start();
                }
            } catch (Exception ignored) {}
            splashOverlay.animate()
                .alpha(0f)
                .scaleX(1.05f)
                .scaleY(1.05f)
                .setDuration(260)
                .setInterpolator(new AccelerateDecelerateInterpolator())
                .setListener(new AnimatorListenerAdapter() {
                    @Override
                    public void onAnimationEnd(Animator animation) {
                        cancelSplashAnimators();
                        if (splashOverlay != null) splashOverlay.setVisibility(View.GONE);
                    }
                })
                .start();
        });
    }

    private static void copyStreamToFile(File src, File dst) throws Exception {
        File parent = dst.getParentFile();
        if (parent != null && !parent.exists()) parent.mkdirs();
        if (dst.exists() && dst.length() == src.length() && dst.lastModified() >= src.lastModified()) {
            return;
        }
        byte[] buf = new byte[16384];
        try (InputStream in = new FileInputStream(src); OutputStream out = new FileOutputStream(dst)) {
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
    }

    private File prepareSharedApkFile() throws Exception {
        File src = new File(getApplicationInfo().sourceDir);
        File dst = new File(new File(getFilesDir(), "shared"), "GrammarSimulator.apk");
        copyStreamToFile(src, dst);
        return dst;
    }

    private static String resolveLocalIpv4() {
        String fallback = null;
        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            while (ifaces != null && ifaces.hasMoreElements()) {
                NetworkInterface ni = ifaces.nextElement();
                if (!ni.isUp() || ni.isLoopback()) continue;
                Enumeration<InetAddress> addrs = ni.getInetAddresses();
                while (addrs.hasMoreElements()) {
                    InetAddress addr = addrs.nextElement();
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress()) {
                        String ip = addr.getHostAddress();
                        if (ip != null && ip.startsWith("192.168.43.")) return ip;
                        if (ip != null && (ip.startsWith("192.168.") || ip.startsWith("10.") || ip.startsWith("172."))) {
                            if (fallback == null) fallback = ip;
                        }
                    }
                }
            }
        } catch (Exception ignored) {}
        return fallback != null ? fallback : "192.168.43.1";
    }

    private static HttpURLConnection openFollowingRedirects(String rawUrl) throws Exception {
        String current = rawUrl;
        for (int hop = 0; hop < 6; hop++) {
            HttpURLConnection conn = (HttpURLConnection) new URL(current).openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(25000);
            conn.setRequestProperty("User-Agent", "GrammarSimulator-Android/2.4.0");
            int code = conn.getResponseCode();
            if (code == 301 || code == 302 || code == 303 || code == 307 || code == 308) {
                String loc = conn.getHeaderField("Location");
                conn.disconnect();
                if (loc == null || loc.isEmpty()) throw new Exception("Empty redirect");
                current = new URL(new URL(current), loc).toString();
                continue;
            }
            return conn;
        }
        throw new Exception("Too many redirects");
    }

    private File getCachedUpdateFile(int versionCode) {
        File dir = new File(getFilesDir(), "updates");
        if (!dir.exists()) dir.mkdirs();
        String fname = versionCode > 0 ? ("GrammarSimulator-update-v" + versionCode + ".apk") : "GrammarSimulator-update.apk";
        return new File(dir, fname);
    }

    private void launchApkInstaller(File apkFile) {
        if (apkFile == null || !apkFile.exists()) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
            pendingInstallApkFile = apkFile;
            runOnUiThread(() -> {
                if (webView != null) {
                    webView.evaluateJavascript("window.__onAppUpdatePermissionNeeded && window.__onAppUpdatePermissionNeeded()", null);
                }
                Toast.makeText(MainActivity.this, "Allow 'Install unknown apps' once — installer will open automatically right after!", Toast.LENGTH_LONG).show();
            });
            try {
                Intent permIt = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()));
                startActivityForResult(permIt, UNKNOWN_SOURCES_REQ);
            } catch (Exception ignored) {}
            return;
        }
        pendingInstallApkFile = null;
        Uri apkUri = Uri.parse("content://" + ApkFileProvider.AUTHORITY + "/updates/" + apkFile.getName());
        Intent installIt = new Intent(Intent.ACTION_VIEW);
        installIt.setDataAndType(apkUri, "application/vnd.android.package-archive");
        installIt.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(installIt);
    }

    private void stopWifiServerInternal() {
        wifiShareRunning = false;
        if (wifiShareServer != null) {
            try { wifiShareServer.close(); } catch (Exception ignored) {}
            wifiShareServer = null;
        }
    }

    public class AndroidBridge {
        @JavascriptInterface
        public void speak(final String text, final String langTag, final float rate) {
            speakWithId(text, langTag, rate, "gs_" + System.currentTimeMillis());
        }

        @JavascriptInterface
        public void speakWithId(final String text, final String langTag, final float rate, final String uid) {
            runOnUiThread(() -> {
                if (text == null || text.trim().isEmpty()) return;
                final String safeUid = (uid == null || uid.trim().isEmpty()) ? ("gs_" + System.currentTimeMillis()) : uid.replaceAll("[^a-zA-Z0-9_.-]", "_");
                if (tts == null || !ttsReady) {
                    pendingSpeakText = text;
                    pendingSpeakLang = langTag;
                    pendingSpeakRate = rate;
                    pendingSpeakUid = safeUid;
                    return;
                }
                try {
                    String l = (langTag != null && langTag.toLowerCase(Locale.ROOT).startsWith("hi")) ? "hi" : "en";
                    Locale loc = l.equals("hi") ? new Locale("hi", "IN") : new Locale("en", "IN");
                    int res = tts.setLanguage(loc);
                    if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                        res = tts.setLanguage(l.equals("hi") ? new Locale("hi") : Locale.US);
                    }
                    if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                        tts.setLanguage(Locale.getDefault());
                    }
                    tts.setSpeechRate(Math.max(0.5f, Math.min(2.0f, rate > 0 ? rate : 0.92f)));
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, safeUid);
                } catch (Exception e) {
                    if (webView != null) {
                        webView.evaluateJavascript("window.__onNativeTtsEvent && window.__onNativeTtsEvent('error','" + safeUid + "')", null);
                    }
                }
            });
        }

        @JavascriptInterface
        public void shareText(final String title, final String text) {
            runOnUiThread(() -> {
                try {
                    Intent sendIntent = new Intent(Intent.ACTION_SEND);
                    sendIntent.setType("text/plain");
                    sendIntent.putExtra(Intent.EXTRA_SUBJECT, title != null ? title : "GrammarSimulator Studio");
                    sendIntent.putExtra(Intent.EXTRA_TEXT, text != null ? text : "");
                    startActivity(Intent.createChooser(sendIntent, title != null ? title : "Share via GrammarSimulator"));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Share unavailable on this device.", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public boolean sharePngBase64(final String title, final String caption, final String base64Data) {
            try {
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Images.Media.DISPLAY_NAME, "grammarsimulator-share-" + System.currentTimeMillis() + ".png");
                    cv.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                    cv.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/GrammarSimulator");
                    Uri imgUri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, cv);
                    if (imgUri != null) {
                        try (OutputStream os = getContentResolver().openOutputStream(imgUri)) {
                            if (os != null) os.write(bytes);
                        }
                        runOnUiThread(() -> {
                            Intent shareIt = new Intent(Intent.ACTION_SEND);
                            shareIt.setType("image/png");
                            shareIt.putExtra(Intent.EXTRA_STREAM, imgUri);
                            if (caption != null && !caption.isEmpty()) shareIt.putExtra(Intent.EXTRA_TEXT, caption);
                            shareIt.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            startActivity(Intent.createChooser(shareIt, title != null ? title : "Share Progress Card"));
                        });
                        return true;
                    }
                }
                shareText(title, caption);
                return true;
            } catch (Exception e) {
                shareText(title, caption);
                return false;
            }
        }

        @JavascriptInterface
        public void stopSpeak() {
            runOnUiThread(() -> {
                try {
                    if (tts != null) tts.stop();
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public boolean saveBase64File(final String filename, final String mimeType, final String base64Data) {
            try {
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = (filename == null || filename.trim().isEmpty()) ? "grammarsimulator-export.dat" : filename.replaceAll("[^a-zA-Z0-9._-]", "_");
                String safeMime = (mimeType == null || mimeType.trim().isEmpty()) ? "application/octet-stream" : mimeType;

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    cv.put(MediaStore.Downloads.MIME_TYPE, safeMime);
                    cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/GrammarSimulator");
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                    if (uri != null) {
                        try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                            if (os != null) os.write(bytes);
                        }
                        runOnUiThread(() -> Toast.makeText(MainActivity.this, "Saved to Downloads/GrammarSimulator/" + safeName, Toast.LENGTH_LONG).show());
                        return true;
                    }
                }
                File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (dir != null) {
                    if (!dir.exists()) dir.mkdirs();
                    File out = new File(dir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(out)) {
                        fos.write(bytes);
                    }
                    runOnUiThread(() -> Toast.makeText(MainActivity.this, "Saved: " + out.getAbsolutePath(), Toast.LENGTH_LONG).show());
                    return true;
                }
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Export error: " + e.getMessage(), Toast.LENGTH_SHORT).show());
            }
            return false;
        }

        @JavascriptInterface
        public void scheduleReminder(final int hour, final int minute) {
            runOnUiThread(() -> {
                try {
                    if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIF_PERM_REQ);
                    }
                    AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                    if (am == null) return;
                    Intent it = new Intent(MainActivity.this, ReminderReceiver.class);
                    int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_UPDATE_CURRENT;
                    PendingIntent pi = PendingIntent.getBroadcast(MainActivity.this, 7001, it, piFlags);

                    Calendar cal = Calendar.getInstance();
                    cal.set(Calendar.HOUR_OF_DAY, Math.max(0, Math.min(23, hour)));
                    cal.set(Calendar.MINUTE, Math.max(0, Math.min(59, minute)));
                    cal.set(Calendar.SECOND, 0);
                    if (cal.getTimeInMillis() <= System.currentTimeMillis()) {
                        cal.add(Calendar.DAY_OF_YEAR, 1);
                    }
                    am.setRepeating(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pi);
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void cancelReminder() {
            runOnUiThread(() -> {
                try {
                    AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                    if (am == null) return;
                    Intent it = new Intent(MainActivity.this, ReminderReceiver.class);
                    int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_NO_CREATE : PendingIntent.FLAG_NO_CREATE;
                    PendingIntent pi = PendingIntent.getBroadcast(MainActivity.this, 7001, it, piFlags);
                    if (pi != null) am.cancel(pi);
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void setZoomEnabled(final boolean enabled) {
            runOnUiThread(() -> {
                try {
                    if (webView == null) return;
                    WebSettings ws = webView.getSettings();
                    ws.setSupportZoom(enabled);
                    ws.setBuiltInZoomControls(enabled);
                    ws.setDisplayZoomControls(false);
                    if (!enabled) {
                        while (webView.zoomOut()) {}
                    }
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void setNativeSwipeActive(final boolean active) {
            runOnUiThread(() -> {
                try {
                    if (webView != null) {
                        webView.requestDisallowInterceptTouchEvent(active);
                        if (webView.getParent() != null) {
                            webView.getParent().requestDisallowInterceptTouchEvent(active);
                        }
                    }
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void notifyAppReady() {
            webAppReady = true;
            tryDismissSplash();
        }

        @JavascriptInterface
        public String getAppVersionInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("versionCode", 36);
                o.put("versionName", "3.6.0");
                o.put("isNativeApk", true);
                o.put("repo", "ALEX-ER97/GrammarSimulator");
                return o.toString();
            } catch (Exception e) {
                return "{\\"versionCode\\":36,\\"versionName\\":\\"3.6.0\\",\\"isNativeApk\\":true}";
            }
        }

        @JavascriptInterface
        public boolean shareApk() {
            try {
                prepareSharedApkFile();
                Uri apkUri = Uri.parse("content://" + ApkFileProvider.AUTHORITY + "/shared/GrammarSimulator.apk");
                runOnUiThread(() -> {
                    try {
                        Intent sendIt = new Intent(Intent.ACTION_SEND);
                        sendIt.setType("application/vnd.android.package-archive");
                        sendIt.putExtra(Intent.EXTRA_STREAM, apkUri);
                        sendIt.putExtra(Intent.EXTRA_SUBJECT, "GrammarSimulator Offline Android App (.apk)");
                        sendIt.putExtra(Intent.EXTRA_TEXT, "Install GrammarSimulator — Offline English + Hindi Grammar, 2.5L+ Vocab & GK App (Dev: RAJ KUMAR)");
                        sendIt.setClipData(ClipData.newRawUri("GrammarSimulator.apk", apkUri));
                        sendIt.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(sendIt, "Share GrammarSimulator.apk (Bluetooth / Quick Share / Wi-Fi)"));
                    } catch (Exception ex) {
                        Toast.makeText(MainActivity.this, "Share failed: " + ex.getMessage(), Toast.LENGTH_SHORT).show();
                    }
                });
                return true;
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Could not prepare APK: " + e.getMessage(), Toast.LENGTH_SHORT).show());
                return false;
            }
        }

        @JavascriptInterface
        public String startWifiShareServer() {
            try {
                stopWifiServerInternal();
                final File apkFile = prepareSharedApkFile();
                ServerSocket ss;
                try {
                    ss = new ServerSocket(8765);
                } catch (Exception busy) {
                    ss = new ServerSocket(0);
                }
                wifiShareServer = ss;
                wifiShareRunning = true;
                final int port = ss.getLocalPort();
                final String ip = resolveLocalIpv4();
                final String baseUrl = "http://" + ip + ":" + port + "/";
                final String apkDirectUrl = baseUrl + "GrammarSimulator.apk";

                Thread srvThread = new Thread(() -> {
                    while (wifiShareRunning && wifiShareServer != null && !wifiShareServer.isClosed()) {
                        try {
                            final Socket client = wifiShareServer.accept();
                            Thread worker = new Thread(() -> {
                                try (Socket s = client) {
                                    s.setSoTimeout(15000);
                                    BufferedReader br = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
                                    String reqLine = br.readLine();
                                    if (reqLine == null) return;
                                    OutputStream out = s.getOutputStream();
                                    if (reqLine.contains("/GrammarSimulator.apk")) {
                                        String hdr = "HTTP/1.1 200 OK\\r\\n"
                                            + "Content-Type: application/vnd.android.package-archive\\r\\n"
                                            + "Content-Disposition: attachment; filename=\\"GrammarSimulator.apk\\"\\r\\n"
                                            + "Content-Length: " + apkFile.length() + "\\r\\n"
                                            + "Connection: close\\r\\n\\r\\n";
                                        out.write(hdr.getBytes(StandardCharsets.US_ASCII));
                                        byte[] buf = new byte[16384];
                                        try (InputStream fis = new FileInputStream(apkFile)) {
                                            int n;
                                            while ((n = fis.read(buf)) > 0) out.write(buf, 0, n);
                                        }
                                        out.flush();
                                    } else {
                                        double mb = apkFile.length() / (1024.0 * 1024.0);
                                        String sizeStr = String.format(Locale.US, "%.2f MB", mb);
                                        String html = "<!doctype html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
                                            + "<title>GrammarSimulator APK Share</title>"
                                            + "<style>body{font-family:sans-serif;background:#0b2152;color:#fff;text-align:center;padding:32px 16px;} .card{max-width:420px;margin:auto;background:#fff;color:#0f172a;padding:24px;border-radius:18px;} .btn{display:inline-block;margin-top:16px;padding:14px 24px;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;text-decoration:none;font-size:1.05rem;}</style></head>"
                                            + "<body><div class='card'><h2>GrammarSimulator v3.6.0</h2><p>Offline English + हिंदी Grammar, 2.5L+ Vocab &amp; GK<br><b>Developer: RAJ KUMAR</b></p>"
                                            + "<p>APK Size: " + sizeStr + "</p>"
                                            + "<a class='btn' href='/GrammarSimulator.apk'>Download GrammarSimulator.apk</a>"
                                            + "</div></body></html>";
                                        byte[] hb = html.getBytes(StandardCharsets.UTF_8);
                                        String hdr = "HTTP/1.1 200 OK\\r\\nContent-Type: text/html; charset=utf-8\\r\\nContent-Length: " + hb.length + "\\r\\nConnection: close\\r\\n\\r\\n";
                                        out.write(hdr.getBytes(StandardCharsets.US_ASCII));
                                        out.write(hb);
                                        out.flush();
                                    }
                                } catch (Exception ignored) {}
                            });
                            worker.setDaemon(true);
                            worker.start();
                        } catch (Exception ignored) {
                            break;
                        }
                    }
                });
                srvThread.setDaemon(true);
                srvThread.start();

                JSONObject res = new JSONObject();
                res.put("ok", true);
                res.put("url", baseUrl);
                res.put("apkUrl", apkDirectUrl);
                res.put("port", port);
                return res.toString();
            } catch (Exception e) {
                try {
                    JSONObject err = new JSONObject();
                    err.put("ok", false);
                    err.put("error", String.valueOf(e.getMessage()));
                    return err.toString();
                } catch (Exception ignored) {
                    return "{\\"ok\\":false}";
                }
            }
        }

        @JavascriptInterface
        public void stopWifiShareServer() {
            stopWifiServerInternal();
        }

        @JavascriptInterface
        public void checkForAppUpdate(final String manifestUrl) {
            Thread t = new Thread(() -> {
                HttpURLConnection conn = null;
                try {
                    String target = (manifestUrl == null || manifestUrl.trim().isEmpty())
                        ? "https://raw.githubusercontent.com/ALEX-ER97/GrammarSimulator/main/update.json"
                        : manifestUrl.trim();
                    conn = openFollowingRedirects(target);
                    int code = conn.getResponseCode();
                    if (code < 200 || code >= 300) throw new Exception("HTTP " + code);
                    StringBuilder sb = new StringBuilder();
                    try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                        String line;
                        while ((line = br.readLine()) != null) sb.append(line).append('\\n');
                    }
                    final String quoted = JSONObject.quote(sb.toString());
                    runOnUiThread(() -> {
                        if (webView != null) webView.evaluateJavascript("window.__onAppUpdateCheckResult && window.__onAppUpdateCheckResult(true," + quoted + ")", null);
                    });
                } catch (Exception e) {
                    final String errQ = JSONObject.quote(String.valueOf(e.getMessage()));
                    runOnUiThread(() -> {
                        if (webView != null) webView.evaluateJavascript("window.__onAppUpdateCheckResult && window.__onAppUpdateCheckResult(false," + errQ + ")", null);
                    });
                } finally {
                    if (conn != null) conn.disconnect();
                }
            });
            t.setDaemon(true);
            t.start();
        }

        @JavascriptInterface
        public boolean isUpdateDownloaded(final int targetVersion) {
            File f = getCachedUpdateFile(targetVersion);
            return f.exists() && f.length() > 500000L;
        }

        @JavascriptInterface
        public boolean installDownloadedUpdate(final int targetVersion) {
            final File f = getCachedUpdateFile(targetVersion);
            if (!f.exists() || f.length() <= 500000L) return false;
            runOnUiThread(() -> launchApkInstaller(f));
            return true;
        }

        @JavascriptInterface
        public void downloadAndInstallUpdate(final String apkUrl) {
            downloadAndInstallUpdateVersion(apkUrl, 0);
        }

        @JavascriptInterface
        public void syncWidgetData(final String wordEn, final String wordHi, final int streakDays) {
            try {
                getSharedPreferences(DailyWordWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putString("word_en", wordEn != null ? wordEn : "")
                    .putString("word_hi", wordHi != null ? wordHi : "")
                    .putInt("streak_days", Math.max(0, streakDays))
                    .apply();
                DailyWordWidgetProvider.updateAllWidgets(MainActivity.this);
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public long getUpdateCacheSizeBytes() {
            long total = 0L;
            File dir = new File(getFilesDir(), "updates");
            if (dir.exists() && dir.isDirectory()) {
                File[] files = dir.listFiles();
                if (files != null) {
                    for (File f : files) {
                        if (f.isFile()) total += f.length();
                    }
                }
            }
            return total;
        }

        @JavascriptInterface
        public int clearUpdateCache() {
            int removed = 0;
            File dir = new File(getFilesDir(), "updates");
            if (dir.exists() && dir.isDirectory()) {
                File[] files = dir.listFiles();
                if (files != null) {
                    for (File f : files) {
                        if (f.isFile() && f.delete()) removed++;
                    }
                }
            }
            return removed;
        }

        @JavascriptInterface
        public void downloadAndInstallUpdateVersion(final String apkUrl, final int targetVersion) {
            downloadAndInstallUpdateVersionSha(apkUrl, targetVersion, "");
        }

        @JavascriptInterface
        public void downloadAndInstallUpdateVersionSha(final String apkUrl, final int targetVersion, final String expectedSha256) {
            if (updateDownloading) return;
            final File cachedApk = getCachedUpdateFile(targetVersion);
            if (cachedApk.exists() && cachedApk.length() > 500000L) {
                boolean shaOk = true;
                if (expectedSha256 != null && !expectedSha256.trim().isEmpty()) {
                    try {
                        shaOk = computeSha256Hex(cachedApk).equalsIgnoreCase(expectedSha256.trim());
                    } catch (Exception ignored) { shaOk = false; }
                    if (!shaOk) {
                        try { cachedApk.delete(); } catch (Exception ignored) {}
                    }
                }
                if (shaOk) {
                    runOnUiThread(() -> {
                        if (webView != null) {
                            webView.evaluateJavascript("window.__onAppUpdateDownloadProgress && window.__onAppUpdateDownloadProgress(100)", null);
                            webView.evaluateJavascript("window.__onAppUpdateDownloadDone && window.__onAppUpdateDownloadDone(true,'CACHED')", null);
                        }
                        launchApkInstaller(cachedApk);
                    });
                    return;
                }
            }
            updateDownloading = true;
            Thread t = new Thread(() -> {
                HttpURLConnection conn = null;
                File tmp = new File(cachedApk.getParentFile(), cachedApk.getName() + ".tmp");
                try {
                    if (apkUrl == null || apkUrl.trim().isEmpty()) throw new Exception("Missing APK URL");

                    conn = openFollowingRedirects(apkUrl.trim());
                    int code = conn.getResponseCode();
                    if (code < 200 || code >= 300) throw new Exception("Download HTTP " + code);
                    long total = conn.getContentLengthLong();
                    long readBytes = 0;
                    int lastPct = -1;
                    byte[] buf = new byte[16384];
                    try (InputStream in = new BufferedInputStream(conn.getInputStream()); FileOutputStream fos = new FileOutputStream(tmp)) {
                        int n;
                        while ((n = in.read(buf)) > 0) {
                            fos.write(buf, 0, n);
                            readBytes += n;
                            if (total > 0) {
                                int pct = (int) Math.min(100, (readBytes * 100L) / total);
                                if (pct != lastPct && (pct % 5 == 0 || pct == 100)) {
                                    lastPct = pct;
                                    final int pNow = pct;
                                    runOnUiThread(() -> {
                                        if (webView != null) webView.evaluateJavascript("window.__onAppUpdateDownloadProgress && window.__onAppUpdateDownloadProgress(" + pNow + ")", null);
                                    });
                                }
                            }
                        }
                    }
                    if (readBytes < 500000L) throw new Exception("Downloaded file too small");
                    if (expectedSha256 != null && !expectedSha256.trim().isEmpty()) {
                        String actualSha = computeSha256Hex(tmp);
                        if (!actualSha.equalsIgnoreCase(expectedSha256.trim())) {
                            throw new Exception("SHA-256 checksum mismatch");
                        }
                    }
                    if (cachedApk.exists()) cachedApk.delete();
                    if (!tmp.renameTo(cachedApk)) {
                        copyStreamToFile(tmp, cachedApk);
                        try { tmp.delete(); } catch (Exception ignored) {}
                    }
                    runOnUiThread(() -> {
                        updateDownloading = false;
                        if (webView != null) webView.evaluateJavascript("window.__onAppUpdateDownloadDone && window.__onAppUpdateDownloadDone(true,'OK')", null);
                        launchApkInstaller(cachedApk);
                    });
                } catch (Exception e) {
                    try { if (tmp.exists()) tmp.delete(); } catch (Exception ignored) {}
                    updateDownloading = false;
                    final String errQ = JSONObject.quote(String.valueOf(e.getMessage()));
                    runOnUiThread(() -> {
                        if (webView != null) webView.evaluateJavascript("window.__onAppUpdateDownloadDone && window.__onAppUpdateDownloadDone(false," + errQ + ")", null);
                    });
                } finally {
                    if (conn != null) conn.disconnect();
                }
            });
            t.setDaemon(true);
            t.start();
        }
    }

    private String resolveInitialRoute(Intent intent) {
        if (intent != null && intent.hasExtra("route")) {
            String r = intent.getStringExtra("route");
            if (r != null && !r.trim().isEmpty()) {
                return "file:///android_asset/index.html#/" + r.trim();
            }
        }
        return "file:///android_asset/index.html#/home";
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window win = getWindow();
        win.setStatusBarColor(Color.parseColor("#0B2152"));

        tts = new TextToSpeech(this, status -> {
            ttsReady = (status == TextToSpeech.SUCCESS);
            if (ttsReady && tts != null) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String utteranceId) {}
                    @Override public void onDone(String utteranceId) {
                        final String sid = utteranceId == null ? "" : utteranceId.replaceAll("[^a-zA-Z0-9_.-]", "_");
                        runOnUiThread(() -> {
                            if (webView != null) webView.evaluateJavascript("window.__onNativeTtsEvent && window.__onNativeTtsEvent('done','" + sid + "')", null);
                        });
                    }
                    @Override public void onError(String utteranceId) {
                        final String sid = utteranceId == null ? "" : utteranceId.replaceAll("[^a-zA-Z0-9_.-]", "_");
                        runOnUiThread(() -> {
                            if (webView != null) webView.evaluateJavascript("window.__onNativeTtsEvent && window.__onNativeTtsEvent('error','" + sid + "')", null);
                        });
                    }
                });
                if (pendingSpeakText != null) {
                    String pt = pendingSpeakText;
                    String pl = pendingSpeakLang;
                    float pr = pendingSpeakRate;
                    String pu = pendingSpeakUid;
                    pendingSpeakText = null;
                    new AndroidBridge().speakWithId(pt, pl, pr, pu);
                }
            }
        });

        FrameLayout root = new FrameLayout(this);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F7F9FF"));

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowFileAccessFromFileURLs(true);
        ws.setAllowUniversalAccessFromFileURLs(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setSupportZoom(true);
        ws.setBuiltInZoomControls(true);
        ws.setDisplayZoomControls(false);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
            Toast.makeText(MainActivity.this, "Use Export / Download PNG buttons inside app to save cleanly.", Toast.LENGTH_SHORT).show();
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                mainHandler.postDelayed(() -> {
                    if (!webAppReady) {
                        webAppReady = true;
                        tryDismissSplash();
                    }
                }, 140);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url != null && (url.startsWith("file:///android_asset/") || url.startsWith("about:") || url.startsWith("data:") || url.startsWith("blob:"))) {
                    return false;
                }
                if (url != null && (url.startsWith("http://") || url.startsWith("https://"))) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                        return true;
                    } catch (Exception ignored) {}
                }
                return false;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> filePathCallbackIn, FileChooserParams fileChooserParams) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = filePathCallbackIn;
                try {
                    startActivityForResult(fileChooserParams.createIntent(), FILE_CHOOSER_REQ);
                    return true;
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
            }
        });

        // Animated Cosmic Aurora Splash Overlay (Dead-Center Logo Orbit + Animated Backdrop & Shimmer Text)
        splashOverlay = new FrameLayout(this);
        SplashBackdropView backdropView = new SplashBackdropView(this);
        splashOverlay.addView(backdropView, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        LinearLayout centerBox = new LinearLayout(this);
        centerBox.setOrientation(LinearLayout.VERTICAL);
        centerBox.setGravity(Gravity.CENTER);
        centerBox.setPadding(dp(24), dp(24), dp(24), dp(24));

        // Dedicated Square Stage wrapping ONLY the Logo + Orbital Rings so rings ALWAYS stay dead-center around the logo
        FrameLayout logoOrbitStage = new FrameLayout(this);
        LinearLayout.LayoutParams stageLp = new LinearLayout.LayoutParams(dp(186), dp(186));
        stageLp.bottomMargin = dp(14);
        stageLp.gravity = Gravity.CENTER_HORIZONTAL;

        View outerRing = new View(this);
        GradientDrawable ring1Dr = new GradientDrawable();
        ring1Dr.setShape(GradientDrawable.OVAL);
        ring1Dr.setStroke(dp(2), Color.argb(72, 56, 189, 248));
        ring1Dr.setColor(Color.argb(20, 56, 189, 248));
        outerRing.setBackground(ring1Dr);
        logoOrbitStage.addView(outerRing, new FrameLayout.LayoutParams(dp(176), dp(176), Gravity.CENTER));

        OrbitalArcView orbit1 = new OrbitalArcView(this, Color.parseColor("#38BDF8"), dp(3), 112f);
        logoOrbitStage.addView(orbit1, new FrameLayout.LayoutParams(dp(162), dp(162), Gravity.CENTER));

        OrbitalArcView orbit2 = new OrbitalArcView(this, Color.parseColor("#FBBF24"), dp(3), 94f);
        logoOrbitStage.addView(orbit2, new FrameLayout.LayoutParams(dp(138), dp(138), Gravity.CENTER));

        OrbitalArcView orbit3 = new OrbitalArcView(this, Color.parseColor("#34D399"), dp(2), 76f);
        logoOrbitStage.addView(orbit3, new FrameLayout.LayoutParams(dp(116), dp(116), Gravity.CENTER));

        FrameLayout logoHalo = new FrameLayout(this);
        GradientDrawable haloBg = new GradientDrawable();
        haloBg.setShape(GradientDrawable.RECTANGLE);
        haloBg.setCornerRadius(dp(26));
        haloBg.setColor(Color.argb(42, 255, 255, 255));
        haloBg.setStroke(dp(2), Color.argb(140, 255, 255, 255));
        logoHalo.setBackground(haloBg);
        logoHalo.setPadding(dp(10), dp(10), dp(10), dp(10));

        ImageView logoIv = new ImageView(this);
        logoIv.setImageResource(R.mipmap.ic_launcher);
        logoHalo.addView(logoIv, new FrameLayout.LayoutParams(dp(78), dp(78), Gravity.CENTER));
        logoOrbitStage.addView(logoHalo, new FrameLayout.LayoutParams(dp(100), dp(100), Gravity.CENTER));

        centerBox.addView(logoOrbitStage, stageLp);

        ShimmerTextView titleTv = new ShimmerTextView(this);
        titleTv.setText("GrammarSimulator");
        titleTv.setTextColor(Color.WHITE);
        titleTv.setTextSize(30f);
        titleTv.setTypeface(Typeface.DEFAULT_BOLD);
        titleTv.setGravity(Gravity.CENTER);
        titleTv.setShadowLayer(12f, 0f, 3f, Color.argb(120, 0, 0, 0));
        centerBox.addView(titleTv);

        TextView pillTv = new TextView(this);
        pillTv.setText("English + हिंदी Studio");
        pillTv.setTextColor(Color.parseColor("#0B2152"));
        pillTv.setTextSize(13f);
        pillTv.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable pillBg = new GradientDrawable(
            GradientDrawable.Orientation.LEFT_RIGHT,
            new int[]{Color.parseColor("#FDE047"), Color.parseColor("#34D399"), Color.parseColor("#F59E0B")}
        );
        pillBg.setCornerRadius(dp(99));
        pillTv.setBackground(pillBg);
        pillTv.setPadding(dp(18), dp(6), dp(18), dp(6));
        LinearLayout.LayoutParams pillLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        pillLp.topMargin = dp(10);
        pillLp.gravity = Gravity.CENTER_HORIZONTAL;
        centerBox.addView(pillTv, pillLp);

        TextView subTv = new TextView(this);
        subTv.setText("75 Chapters  •  2.5L+ Vocab  •  21k+ GK  •  33 Games");
        subTv.setTextColor(Color.parseColor("#BAE6FD"));
        subTv.setTextSize(12.5f);
        subTv.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams subLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        subLp.topMargin = dp(14);
        subLp.gravity = Gravity.CENTER_HORIZONTAL;
        centerBox.addView(subTv, subLp);

        TextView devTv = new TextView(this);
        devTv.setText("Developer: RAJ KUMAR");
        devTv.setTextColor(Color.parseColor("#E2E8F0"));
        devTv.setTextSize(12f);
        devTv.setTypeface(Typeface.DEFAULT_BOLD);
        devTv.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams devLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        devLp.topMargin = dp(7);
        devLp.gravity = Gravity.CENTER_HORIZONTAL;
        centerBox.addView(devTv, devLp);

        // Smooth Shimmer Progress Track
        FrameLayout progTrack = new FrameLayout(this);
        GradientDrawable trackBg = new GradientDrawable();
        trackBg.setColor(Color.argb(48, 255, 255, 255));
        trackBg.setCornerRadius(dp(99));
        progTrack.setBackground(trackBg);
        splashProgressFill = new View(this);
        GradientDrawable fillBg = new GradientDrawable(
            GradientDrawable.Orientation.LEFT_RIGHT,
            new int[]{Color.parseColor("#38BDF8"), Color.parseColor("#34D399"), Color.parseColor("#FBBF24")}
        );
        fillBg.setCornerRadius(dp(99));
        splashProgressFill.setBackground(fillBg);
        splashProgressFill.setPivotX(0f);
        splashProgressFill.setScaleX(0.10f);
        progTrack.addView(splashProgressFill, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        LinearLayout.LayoutParams progLp = new LinearLayout.LayoutParams(dp(200), dp(6));
        progLp.topMargin = dp(22);
        progLp.gravity = Gravity.CENTER_HORIZONTAL;
        centerBox.addView(progTrack, progLp);

        splashOverlay.addView(centerBox, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT, Gravity.CENTER));

        // 1) Living Aurora Background Animation (60fps)
        splashBackdropAnim = ValueAnimator.ofFloat(0f, 1f);
        splashBackdropAnim.setDuration(4200);
        splashBackdropAnim.setRepeatCount(ValueAnimator.INFINITE);
        splashBackdropAnim.setInterpolator(new LinearInterpolator());
        splashBackdropAnim.addUpdateListener(anim -> backdropView.setPhase((Float) anim.getAnimatedValue()));
        splashBackdropAnim.start();

        // 2) Logo + Triple Concentric Orbits (centered cleanly inside logoOrbitStage)
        logoHalo.setScaleX(0.32f);
        logoHalo.setScaleY(0.32f);
        logoHalo.setRotation(-12f);
        logoHalo.setAlpha(0f);
        logoHalo.animate().scaleX(1f).scaleY(1f).rotation(0f).alpha(1f).setDuration(540).setInterpolator(new OvershootInterpolator(1.38f)).start();

        splashLogoSpin1 = ObjectAnimator.ofFloat(orbit1, "rotation", 0f, 360f);
        splashLogoSpin1.setDuration(2200);
        splashLogoSpin1.setRepeatCount(ValueAnimator.INFINITE);
        splashLogoSpin1.setInterpolator(new LinearInterpolator());
        splashLogoSpin1.start();

        splashLogoSpin2 = ObjectAnimator.ofFloat(orbit2, "rotation", 360f, 0f);
        splashLogoSpin2.setDuration(3000);
        splashLogoSpin2.setRepeatCount(ValueAnimator.INFINITE);
        splashLogoSpin2.setInterpolator(new LinearInterpolator());
        splashLogoSpin2.start();

        splashLogoSpin3 = ObjectAnimator.ofFloat(orbit3, "rotation", 45f, 405f);
        splashLogoSpin3.setDuration(1800);
        splashLogoSpin3.setRepeatCount(ValueAnimator.INFINITE);
        splashLogoSpin3.setInterpolator(new LinearInterpolator());
        splashLogoSpin3.start();

        splashRingAnim = new AnimatorSet();
        ObjectAnimator oSx = ObjectAnimator.ofFloat(outerRing, "scaleX", 0.90f, 1.08f);
        ObjectAnimator oSy = ObjectAnimator.ofFloat(outerRing, "scaleY", 0.90f, 1.08f);
        ObjectAnimator oAl = ObjectAnimator.ofFloat(outerRing, "alpha", 0.9f, 0.32f);
        oSx.setRepeatCount(ValueAnimator.INFINITE); oSx.setRepeatMode(ValueAnimator.REVERSE);
        oSy.setRepeatCount(ValueAnimator.INFINITE); oSy.setRepeatMode(ValueAnimator.REVERSE);
        oAl.setRepeatCount(ValueAnimator.INFINITE); oAl.setRepeatMode(ValueAnimator.REVERSE);
        splashRingAnim.playTogether(oSx, oSy, oAl);
        splashRingAnim.setDuration(1100);
        splashRingAnim.setInterpolator(new AccelerateDecelerateInterpolator());
        splashRingAnim.start();

        // 3) Title Shimmer + Letter-Spacing Tighten + Staggered Text Reveals
        titleTv.setAlpha(0f);
        titleTv.setTranslationY(dp(22));
        titleTv.setScaleX(0.9f);
        titleTv.setScaleY(0.9f);
        titleTv.animate().alpha(1f).translationY(0f).scaleX(1f).scaleY(1f).setStartDelay(90).setDuration(420).setInterpolator(new OvershootInterpolator(1.18f)).start();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            splashTrackAnim = ValueAnimator.ofFloat(0.14f, 0.01f);
            splashTrackAnim.setDuration(520);
            splashTrackAnim.setStartDelay(90);
            splashTrackAnim.setInterpolator(new AccelerateDecelerateInterpolator());
            splashTrackAnim.addUpdateListener(anim -> titleTv.setLetterSpacing((Float) anim.getAnimatedValue()));
            splashTrackAnim.start();
        }
        splashShimmerAnim = ValueAnimator.ofFloat(-0.2f, 1.35f);
        splashShimmerAnim.setDuration(1550);
        splashShimmerAnim.setRepeatCount(ValueAnimator.INFINITE);
        splashShimmerAnim.setInterpolator(new LinearInterpolator());
        splashShimmerAnim.addUpdateListener(anim -> titleTv.setShimmerProgress((Float) anim.getAnimatedValue()));
        splashShimmerAnim.start();

        pillTv.setAlpha(0f);
        pillTv.setTranslationY(dp(16));
        pillTv.setScaleX(0.72f);
        pillTv.setScaleY(0.72f);
        pillTv.animate().alpha(1f).translationY(0f).scaleX(1f).scaleY(1f).setStartDelay(190).setDuration(380).setInterpolator(new OvershootInterpolator(1.3f)).start();

        subTv.setAlpha(0f);
        subTv.setTranslationY(dp(12));
        subTv.animate().alpha(1f).translationY(0f).setStartDelay(280).setDuration(360).start();

        devTv.setAlpha(0f);
        devTv.setTranslationY(dp(10));
        devTv.animate().alpha(1f).translationY(0f).setStartDelay(360).setDuration(340).start();

        splashProgressFill.animate().scaleX(0.90f).setDuration(920).setInterpolator(new AccelerateDecelerateInterpolator()).start();

        mainHandler.postDelayed(() -> {
            minSplashDone = true;
            tryDismissSplash();
        }, 900);
        mainHandler.postDelayed(() -> {
            minSplashDone = true;
            webAppReady = true;
            tryDismissSplash();
        }, 4200);

        root.addView(webView, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.addView(splashOverlay, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(resolveInitialRoute(getIntent()));
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (intent != null && intent.hasExtra("route") && webView != null) {
            webView.loadUrl(resolveInitialRoute(intent));
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (pendingInstallApkFile != null && pendingInstallApkFile.exists()) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                final File toInstall = pendingInstallApkFile;
                pendingInstallApkFile = null;
                mainHandler.postDelayed(() -> launchApkInstaller(toInstall), 200);
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == UNKNOWN_SOURCES_REQ) {
            if (pendingInstallApkFile != null && pendingInstallApkFile.exists()) {
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                    final File toInstall = pendingInstallApkFile;
                    pendingInstallApkFile = null;
                    launchApkInstaller(toInstall);
                } else {
                    Toast.makeText(MainActivity.this, "Permission not granted yet. Tap Install again anytime without re-downloading.", Toast.LENGTH_LONG).show();
                }
            }
            return;
        }
        if (requestCode == FILE_CHOOSER_REQ && filePathCallback != null) {
            Uri[] results = WebChromeClient.FileChooserParams.parseResult(resultCode, data);
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript("(window.__handleAndroidBack ? window.__handleAndroidBack() : 'NO_JS')", result -> {
            String clean = result != null ? result.replace("\\\"", "") : "";
            if ("HANDLED".equals(clean)) {
                return;
            }
            if (webView.canGoBack() && !"EXIT_OK".equals(clean)) {
                webView.goBack();
                return;
            }
            long now = System.currentTimeMillis();
            if (now - lastBackPressMs < 2000L) {
                finish();
            } else {
                lastBackPressMs = now;
                Toast.makeText(MainActivity.this, "Press Back again to exit GrammarSimulator", Toast.LENGTH_SHORT).show();
            }
        });
    }

    @Override
    public void onTrimMemory(int level) {
        super.onTrimMemory(level);
        if (level >= TRIM_MEMORY_MODERATE && webView != null) {
            try { webView.freeMemory(); } catch (Exception ignored) {}
        }
    }

    @Override
    public void onLowMemory() {
        super.onLowMemory();
        if (webView != null) {
            try {
                webView.freeMemory();
                webView.clearCache(false);
            } catch (Exception ignored) {}
        }
    }

    @Override
    protected void onDestroy() {
        cancelSplashAnimators();
        mainHandler.removeCallbacksAndMessages(null);
        stopWifiServerInternal();
        if (tts != null) {
            try { tts.stop(); tts.shutdown(); } catch (Exception ignored) {}
        }
        super.onDestroy();
    }
}
"""


def run(cmd, cwd=None):
    print("RUN:", " ".join(cmd))
    return subprocess.run(cmd, cwd=cwd, check=True)


def generate_launcher_icons(res_dir: str):
    from playwright.sync_api import sync_playwright
    svg_path = os.path.join(ROOT, "assets", "icon.svg")
    with open(svg_path, "r", encoding="utf-8") as f:
        svg_text = f.read()

    sizes = [
        ("mipmap-mdpi", 48),
        ("mipmap-hdpi", 72),
        ("mipmap-xhdpi", 96),
        ("mipmap-xxhdpi", 144),
        ("mipmap-xxxhdpi", 192),
    ]
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True)
        for folder, px in sizes:
            out_dir = os.path.join(res_dir, folder)
            os.makedirs(out_dir, exist_ok=True)
            pg = b.new_page(viewport={"width": px, "height": px}, device_scale_factor=1)
            pg.set_content(
                f"<html><body style='margin:0;padding:0;background:transparent;overflow:hidden;'>"
                f"<div style='width:{px}px;height:{px}px;'>{svg_text}</div></body></html>"
            )
            pg.screenshot(path=os.path.join(out_dir, "ic_launcher.png"), omit_background=True)
            pg.close()
        b.close()


def stage_web_assets(assets_dir: str):
    os.makedirs(assets_dir, exist_ok=True)
    shutil.copy2(os.path.join(ROOT, "manifest.json"), os.path.join(assets_dir, "manifest.json"))
    shutil.copytree(os.path.join(ROOT, "assets"), os.path.join(assets_dir, "assets"))
    shutil.copytree(os.path.join(ROOT, "data", "chapters"), os.path.join(assets_dir, "data", "chapters"))

    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()

    css_parts = []
    def collect_css(m):
        rel = m.group(1)
        full = os.path.join(ROOT, rel.replace("/", os.sep))
        if os.path.exists(full):
            with open(full, "r", encoding="utf-8") as cf:
                css_parts.append(f"/* {rel} */\n" + cf.read())
        return '<link rel="stylesheet" href="app-core.css">' if len(css_parts) == 1 else ''

    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"?]+)(?:\?[^"]*)?"\s*>', collect_css, html)
    with open(os.path.join(assets_dir, "app-core.css"), "w", encoding="utf-8") as out_css:
        out_css.write("\n".join(css_parts))

    js_parts = []
    def collect_js(m):
        rel = m.group(1)
        full = os.path.join(ROOT, rel.replace("/", os.sep))
        if os.path.exists(full):
            with open(full, "r", encoding="utf-8") as jf:
                js_parts.append(f"/* {rel} */\n" + jf.read() + "\n;")
        return '<script defer src="app-core.js"></script>' if len(js_parts) == 1 else ''

    html = re.sub(r'<script\s+defer\s+src="([^"?]+)(?:\?[^"]*)?"\s*>\s*</script>', collect_js, html)
    with open(os.path.join(assets_dir, "app-core.js"), "w", encoding="utf-8") as out_js:
        out_js.write("\n".join(js_parts))

    with open(os.path.join(assets_dir, "index.html"), "w", encoding="utf-8") as out_html:
        out_html.write(html)


def main():
    for tool in [AAPT2, D8, ZIPALIGN, APKSIGNER, PLATFORM_JAR]:
        if not os.path.exists(tool):
            raise FileNotFoundError(f"Required Android SDK tool not found: {tool}")

    if os.path.exists(WORK_DIR):
        shutil.rmtree(WORK_DIR)
    os.makedirs(WORK_DIR, exist_ok=True)

    manifest_path = os.path.join(WORK_DIR, "AndroidManifest.xml")
    with open(manifest_path, "w", encoding="utf-8") as f:
        f.write(MANIFEST_XML)

    java_src_dir = os.path.join(WORK_DIR, "src", "com", "rajkumar", "grammarsimulator")
    os.makedirs(java_src_dir, exist_ok=True)
    main_java_path = os.path.join(java_src_dir, "MainActivity.java")
    receiver_java_path = os.path.join(java_src_dir, "ReminderReceiver.java")
    provider_java_path = os.path.join(java_src_dir, "ApkFileProvider.java")
    widget_java_path = os.path.join(java_src_dir, "DailyWordWidgetProvider.java")
    with open(main_java_path, "w", encoding="utf-8") as f:
        f.write(MAIN_ACTIVITY_JAVA)
    with open(receiver_java_path, "w", encoding="utf-8") as f:
        f.write(REMINDER_RECEIVER_JAVA)
    with open(provider_java_path, "w", encoding="utf-8") as f:
        f.write(APK_PROVIDER_JAVA)
    with open(widget_java_path, "w", encoding="utf-8") as f:
        f.write(DAILY_WORD_WIDGET_JAVA)

    res_dir = os.path.join(WORK_DIR, "res")
    values_dir = os.path.join(res_dir, "values")
    xml_dir = os.path.join(res_dir, "xml")
    layout_dir = os.path.join(res_dir, "layout")
    drawable_dir = os.path.join(res_dir, "drawable")
    assets_dir = os.path.join(WORK_DIR, "assets")
    compiled_dir = os.path.join(WORK_DIR, "compiled")
    gen_dir = os.path.join(WORK_DIR, "gen")
    classes_dir = os.path.join(WORK_DIR, "classes")
    dex_dir = os.path.join(WORK_DIR, "dex")
    for d in [res_dir, values_dir, xml_dir, layout_dir, drawable_dir, compiled_dir, gen_dir, classes_dir, dex_dir]:
        os.makedirs(d, exist_ok=True)

    with open(os.path.join(values_dir, "strings.xml"), "w", encoding="utf-8") as f:
        f.write(STRINGS_XML)
    with open(os.path.join(xml_dir, "shortcuts.xml"), "w", encoding="utf-8") as f:
        f.write(SHORTCUTS_XML)
    with open(os.path.join(xml_dir, "daily_word_widget_info.xml"), "w", encoding="utf-8") as f:
        f.write(WIDGET_INFO_XML)
    with open(os.path.join(layout_dir, "widget_daily_word.xml"), "w", encoding="utf-8") as f:
        f.write(WIDGET_LAYOUT_XML)
    with open(os.path.join(drawable_dir, "widget_bg.xml"), "w", encoding="utf-8") as f:
        f.write(WIDGET_BG_XML)

    print("1/7 Generating launcher icons from assets/icon.svg...")
    generate_launcher_icons(res_dir)

    print("2/7 Staging offline web assets into APK assets/...")
    stage_web_assets(assets_dir)

    print("3/7 Compiling Android resources with aapt2...")
    res_zip = os.path.join(compiled_dir, "res.zip")
    run([AAPT2, "compile", "--dir", res_dir, "-o", res_zip])

    print("4/7 Linking resources & assets with aapt2...")
    unaligned_apk = os.path.join(WORK_DIR, "unaligned.apk")
    run([
        AAPT2, "link",
        "-o", unaligned_apk,
        "-I", PLATFORM_JAR,
        "--manifest", manifest_path,
        "-A", assets_dir,
        "--java", gen_dir,
        "--min-sdk-version", "24",
        "--target-sdk-version", "35",
        res_zip,
    ])

    print("5/7 Compiling Java sources & R.java with javac...")
    r_java = os.path.join(gen_dir, "com", "rajkumar", "grammarsimulator", "R.java")
    run([
        "javac",
        "--release", "11",
        "-classpath", PLATFORM_JAR,
        "-d", classes_dir,
        main_java_path,
        receiver_java_path,
        provider_java_path,
        widget_java_path,
        r_java,
    ])

    print("6/7 Converting class files to classes.dex with d8...")
    class_files = []
    for root_d, _, files in os.walk(classes_dir):
        for fn in files:
            if fn.endswith(".class"):
                class_files.append(os.path.join(root_d, fn))
    run([
        D8,
        "--min-api", "24",
        "--lib", PLATFORM_JAR,
        "--output", dex_dir,
    ] + class_files)

    dex_file = os.path.join(dex_dir, "classes.dex")
    with zipfile.ZipFile(unaligned_apk, "a", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(dex_file, "classes.dex")

    aligned_apk = os.path.join(WORK_DIR, "aligned.apk")
    run([ZIPALIGN, "-f", "-p", "4", unaligned_apk, aligned_apk])

    print("7/7 Signing APK with apksigner...")
    if not os.path.exists(KEYSTORE_PATH):
        run([
            "keytool", "-genkeypair", "-v",
            "-keystore", KEYSTORE_PATH,
            "-alias", "grammarsimulator",
            "-keyalg", "RSA",
            "-keysize", "2048",
            "-validity", "10000",
            "-storepass", "grammarsimulator",
            "-keypass", "grammarsimulator",
            "-dname", "CN=RAJ KUMAR, OU=GrammarSimulator, O=GrammarSimulator Studio, L=India, C=IN",
        ])

    os.makedirs(os.path.dirname(OUT_APK), exist_ok=True)
    run([
        APKSIGNER, "sign",
        "--v1-signing-enabled", "true",
        "--v2-signing-enabled", "true",
        "--v3-signing-enabled", "true",
        "--ks", KEYSTORE_PATH,
        "--ks-key-alias", "grammarsimulator",
        "--ks-pass", "pass:grammarsimulator",
        "--key-pass", "pass:grammarsimulator",
        "--out", OUT_APK,
        aligned_apk,
    ])
    run([APKSIGNER, "verify", "--verbose", OUT_APK])

    shutil.rmtree(WORK_DIR, ignore_errors=True)
    size_mb = os.path.getsize(OUT_APK) / (1024 * 1024)
    print(f"Built signed {OUT_APK} ({size_mb:.2f} MB) cleanly!")


if __name__ == "__main__":
    main()
