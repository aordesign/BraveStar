package io.github.aordesign.bravestar;

import android.content.Context;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import java.util.Locale;

/**
 * Gives the game (JavaScript) the phone's own text-to-speech voice.
 * Android's WebView has no built-in speech, so the game calls AndroidTTS.speak(...) instead.
 * Works offline when the phone's voice data is installed.
 */
public class TtsBridge {

    private final WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final TextToSpeech tts;
    private volatile boolean ready = false;
    private Locale english = Locale.US;

    TtsBridge(Context context, WebView web) {
        this.web = web;
        this.tts = new TextToSpeech(context.getApplicationContext(), status -> {
            if (status != TextToSpeech.SUCCESS) return;
            english = pickEnglish();
            getTts().setLanguage(english);
            getTts().setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { call("__ttsStart", id); }
                @Override public void onDone(String id) { call("__ttsDone", id); }
                @SuppressWarnings("deprecation")
                @Override public void onError(String id) { call("__ttsDone", id); }
                @Override public void onError(String id, int errorCode) { call("__ttsDone", id); }
                @Override public void onStop(String id, boolean interrupted) { call("__ttsDone", id); }
            });
            ready = true;
            call("__ttsReady", "");
        });
    }

    private TextToSpeech getTts() { return tts; }

    /** Prefer an Indian English voice, then British, then American. */
    private Locale pickEnglish() {
        Locale[] wanted = { Locale.forLanguageTag("en-IN"), Locale.UK, Locale.US, Locale.ENGLISH };
        for (Locale l : wanted) {
            if (tts.isLanguageAvailable(l) >= TextToSpeech.LANG_AVAILABLE) return l;
        }
        return Locale.US;
    }

    private void call(String fn, String id) {
        final String safe = id == null ? "" : id.replaceAll("[^A-Za-z0-9_]", "");
        main.post(() -> web.evaluateJavascript("window." + fn + " && window." + fn + "('" + safe + "')", null));
    }

    @JavascriptInterface
    public boolean isReady() { return ready; }

    /** True if the phone has a voice for this language, e.g. "ta-IN" or "fr-FR". */
    @JavascriptInterface
    public boolean hasLang(String tag) {
        if (!ready || tag == null || tag.isEmpty()) return false;
        try {
            return tts.isLanguageAvailable(Locale.forLanguageTag(tag)) >= TextToSpeech.LANG_AVAILABLE;
        } catch (Exception e) {
            return false;
        }
    }

    /** Speak text. tag = "" means the default English voice. flush = stop anything already speaking. */
    @JavascriptInterface
    public void speak(String text, String tag, float rate, float pitch, String id, boolean flush) {
        if (!ready || text == null) { call("__ttsDone", id); return; }
        Locale locale = (tag == null || tag.isEmpty()) ? english : Locale.forLanguageTag(tag);
        if (tts.setLanguage(locale) < TextToSpeech.LANG_AVAILABLE) tts.setLanguage(english);
        tts.setSpeechRate(rate);
        tts.setPitch(pitch);
        int result = tts.speak(text, flush ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, new Bundle(), id);
        if (result != TextToSpeech.SUCCESS) call("__ttsDone", id);
    }

    @JavascriptInterface
    public void stop() { if (ready) tts.stop(); }

    void shutdown() { tts.shutdown(); }
}
