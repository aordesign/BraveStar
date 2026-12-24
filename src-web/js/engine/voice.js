/*
  VOICE. Speaks a line with the phone's own text-to-speech (window.AndroidTTS in the app, the browser elsewhere).

  Phones sometimes never say that a line has ended. A game must not wait for ever, so every line also ends on a timer.
*/
/* ===================== spoken voice. A cut-off voice never stops a game: every line also ends on a timer ===================== */
const Voice = (() => {
  const ss = window.speechSynthesis;
  const AT = window.AndroidTTS || null;
  let tok = 0;
  let until = 0;
  const cb = {};
  const keep = [];
  const log = [];
  if (AT) {
    window.__ttsDone = id => {
      const f = cb[id];
      delete cb[id];
      if (f) f();
    };
    window.__ttsStart = window.__ttsReady = () => {};
  }
  const nl = v => v.lang.replace('_', '-').toLowerCase();
  // the best voice for a language, one that works offline if there is one
  const find = L => {
    const vs = (ss && ss.getVoices()) || [];
    const w = LANGS[L][1].toLowerCase();
    return (
      vs.find(v => nl(v) === w && v.localService) ||
      vs.find(v => nl(v) === w) ||
      (L === 'en' ? vs.find(v => /^en-gb/.test(nl(v))) : null) ||
      vs.find(v => nl(v).split('-')[0] === L) ||
      null
    );
  };
  if (ss)
    try {
      ss.getVoices();
      ss.addEventListener('voiceschanged', () => {});
    } catch (e) {}
  const ready = () => (AT ? AT.isReady() : !!(ss && ss.getVoices().length));
  const has = L => {
    try {
      return AT ? AT.hasLang(LANGS[L][1]) : !!find(L);
    } catch (e) {
      return false;
    }
  };
  // p = {text, lang, pitch, rate}; then = what to do when the line has ended
  function say(p, then) {
    log.push(p.lang + ':' + p.text);
    if (log.length > 3000) log.shift();
    const my = ++tok;
    // about how long the line takes
    const est = (650 + p.text.length * 78) / speed();
    const on = settings.voice && has(p.lang);
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      clearTimeout(sf);
      if (my === tok) {
        until = Date.now() + 200;
        Sound.duck(1);
      }
      if (then) then();
    };
    const sf = setTimeout(fin, on ? est + 2200 / speed() : est);
    if (AT)
      try {
        AT.stop();
      } catch (e) {}
    else if (ss)
      try {
        ss.cancel();
      } catch (e) {}
    if (!on) return;
    until = Date.now() + est;
    Sound.duck(0.35);
    const pitch = p.pitch || 1.1;
    const rate = p.rate || 0.92;
    if (AT) {
      const id = 'b' + my;
      cb[id] = fin;
      try {
        AT.speak(p.text, LANGS[p.lang][1], rate, pitch, id, true);
      } catch (e) {}
      return;
    }
    setTimeout(() => {
      if (my !== tok) return fin();
      const u = new SpeechSynthesisUtterance(p.text);
      const v = find(p.lang);
      if (v) u.voice = v;
      u.lang = LANGS[p.lang][1];
      u.rate = rate;
      u.pitch = pitch;
      u.onend = u.onerror = fin;
      keep.push(u);
      if (keep.length > 20) keep.shift();
      try {
        ss.speak(u);
      } catch (e) {}
    }, 40);
  }
  function stop() {
    tok++;
    until = 0;
    try {
      AT ? AT.stop() : ss && ss.cancel();
    } catch (e) {}
    Sound.duck(1);
  }
  return { say, stop, has, ready, log, busy: () => Date.now() < until };
})();
