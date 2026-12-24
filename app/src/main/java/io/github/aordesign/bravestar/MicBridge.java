package io.github.aordesign.bravestar;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

/**
 * Tells the app how loud the child is speaking, for the voice games.
 * Each short block of sound is turned into one number and then overwritten.
 * Nothing is recorded to a file, and the app has no internet permission to send anything.
 */
public class MicBridge {

    static final int REQUEST = 71;
    private static final int RATE = 16000;

    private final Activity activity;
    private final WebView web;
    private volatile boolean running = false;
    private volatile boolean asking = false;
    private volatile float level = 0f;
    private Thread thread;

    MicBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    private boolean allowed() {
        return activity.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    /** True while the phone is showing the microphone permission question. */
    @JavascriptInterface
    public boolean asking() { return asking; }

    /** Starts measuring. Returns false if permission is still needed (the phone then asks) or the microphone fails. */
    @JavascriptInterface
    public synchronized boolean start() {
        if (!allowed()) {
            if (!asking) {
                asking = true;
                activity.runOnUiThread(() -> activity.requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, REQUEST));
            }
            return false;
        }
        stop();
        final AudioRecord rec;
        final int size;
        try {
            size = Math.max(2048, AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT));
            rec = new AudioRecord(MediaRecorder.AudioSource.MIC, RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, size * 2);
            if (rec.getState() != AudioRecord.STATE_INITIALIZED) { rec.release(); return false; }
            rec.startRecording();
        } catch (SecurityException | IllegalArgumentException | IllegalStateException e) {
            return false;
        }
        running = true;
        thread = new Thread(() -> {
            short[] block = new short[800];   // 50 ms, reused every time
            while (running && Thread.currentThread() == thread) {
                int n = rec.read(block, 0, block.length);
                if (n <= 0) break;
                double sum = 0;
                for (int i = 0; i < n; i++) { double x = block[i] / 32768.0; sum += x * x; }
                level = (float) Math.sqrt(sum / n);
            }
            level = 0f;
            try { rec.stop(); } catch (IllegalStateException ignored) { }
            rec.release();
        }, "voice-level");
        thread.start();
        return true;
    }

    /** Loudness now, from 0 (silent) to 1 (very loud). */
    @JavascriptInterface
    public float level() { return level; }

    @JavascriptInterface
    public synchronized void stop() {
        running = false;
        Thread t = thread;
        thread = null;
        if (t != null && t != Thread.currentThread()) {
            try { t.join(300); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        level = 0f;
    }

    void onPermissionResult(boolean granted) {
        asking = false;
        web.evaluateJavascript("window.__micResult && window.__micResult(" + granted + ")", null);
    }
}
