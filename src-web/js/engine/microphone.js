/*
  MICROPHONE. Only how loud it is right now is looked at. Nothing is recorded, kept or sent, and the words
  are never understood; the game only knows that the child is speaking.
*/
/* ===================== microphone: loudness only, nothing kept ===================== */
const Mic = (() => {
  const N = window.AndroidMic || null;
  let st = null;
  let ac = null;
  let an = null;
  let buf = null;
  let on = false;
  let want = 0;
  let floor = 0.01;
  // in the app Android measures the loudness; in a browser it is measured here
  async function start() {
    if (on) return true;
    const my = ++want;
    if (N) {
      try {
        on = !!N.start();
      } catch (e) {
        on = false;
      }
      return on;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      if (my !== want) {
        s.getTracks().forEach(x => x.stop());
        return false;
      }
      st = s;
      ac = new (window.AudioContext || window.webkitAudioContext)();
      an = ac.createAnalyser();
      an.fftSize = 1024;
      buf = new Float32Array(1024);
      ac.createMediaStreamSource(s).connect(an);
      on = true;
    } catch (e) {
      on = false;
    }
    return on;
  }
  function raw() {
    if (!on) return 0;
    if (N)
      try {
        return N.level();
      } catch (e) {
        return 0;
      }
    an.getFloatTimeDomainData(buf);
    let s = 0;
    for (const x of buf) s += x * x;
    return Math.sqrt(s / buf.length);
  }
  // 0 = quiet room, about .3 = whisper, 1 = big voice. The quiet level of the room is learnt as we go.
  function level() {
    const r = raw();
    if (Voice.busy()) return 0;
    floor = r < floor ? floor * 0.9 + r * 0.1 : Math.min(0.05, floor * 1.0008 + 1e-6);
    return clamp((r - floor * 1.8 - 0.004) / 0.11, 0, 1);
  }
  // really switches the microphone off, so the phone shows that it is not in use
  function stop() {
    want++;
    on = false;
    if (N)
      try {
        N.stop();
      } catch (e) {}
    if (st) {
      st.getTracks().forEach(x => x.stop());
      st = null;
    }
    if (ac) {
      try {
        ac.close();
      } catch (e) {}
      ac = null;
    }
  }
  return {
    start,
    stop,
    level,
    get on() {
      return on;
    }
  };
})();
