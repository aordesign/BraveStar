/*
  SOUND. There are no sound files: every note, noise and animal is made by the phone as it plays.

    Order of this file: helpers for one note and one noise, the animals, the songs, the list of effects.
  A song is [beats per minute, melody in eighth notes, bass in quarter notes, drums 0 to 2];
  notes are numbers as on a piano (60 = middle C, 0 = rest).
*/
/* ===================== sound: everything is synthesised ===================== */
const Sound = (() => {
  let ac = null;
  let out;
  let mus;
  let timer = 0;
  let song = null;
  let wanted = null;
  let step = 0;
  let nt = 0;
  let nb = null;
  let duckV = 1;
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  // browsers allow sound only after a tap, so it starts with the first sound that is needed
  function init() {
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      try {
        ac = new A();
      } catch (e) {
        return false;
      }
      out = ac.createDynamicsCompressor();
      out.connect(ac.destination);
      mus = ac.createGain();
      mus.gain.value = 0.5;
      mus.connect(out);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return true;
  }
  // one note: shape of the wave, pitch, start, length, loudness, end pitch, where it goes
  function n(type, f, at, d, v, f2, dst) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    const s = at;
    o.type = type;
    o.frequency.setValueAtTime(f, s);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d * 0.9);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(v, s + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    o.connect(g);
    g.connect(dst || out);
    o.start(s);
    o.stop(s + d + 0.03);
  }
  // one burst of noise, for drums, claps and wind
  function z(at, d, v, f, q, dst, type) {
    const s = ac.createBufferSource();
    const b = ac.createBiquadFilter();
    const g = ac.createGain();
    s.buffer = nb;
    s.loop = true;
    b.type = type || 'bandpass';
    b.frequency.value = f;
    b.Q.value = q || 1;
    g.gain.setValueAtTime(v, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + d);
    s.connect(b);
    b.connect(g);
    g.connect(dst || out);
    s.start(at);
    s.stop(at + d + 0.03);
  }
  // animal sounds, all made in code
  // fades a sound in and out, so it does not click
  function env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  }
  // an animal voice: the pitch follows the points in pts; vib makes it tremble, filt gives it a throat
  function cry(t, o) {
    const os = ac.createOscillator();
    os.type = o.type || 'sawtooth';
    os.frequency.setValueAtTime(o.pts[0][1], t);
    o.pts.slice(1).forEach(([d, f]) => os.frequency.linearRampToValueAtTime(f, t + d));
    if (o.vib) {
      const l = ac.createOscillator();
      const lg = ac.createGain();
      l.frequency.value = o.vib[0];
      lg.gain.value = o.vib[1];
      l.connect(lg);
      lg.connect(os.frequency);
      l.start(t);
      l.stop(t + o.dur + 0.05);
    }
    const g = ac.createGain();
    env(g, t, Math.min(o.a || 0.03, o.dur * 0.5), o.vol || 0.3, o.dur);
    if (o.filt) {
      const f = ac.createBiquadFilter();
      f.type = o.filt.type || 'bandpass';
      f.frequency.value = o.filt.f;
      f.Q.value = o.filt.q || 1;
      os.connect(f);
      f.connect(g);
    } else os.connect(g);
    g.connect(out);
    os.start(t);
    os.stop(t + o.dur + 0.05);
  }
  function hiss(t, d, v, type, freq, q, a) {
    const s = ac.createBufferSource();
    s.buffer = nb;
    s.loop = true;
    const f = ac.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q || 1;
    const g = ac.createGain();
    env(g, t, a || 0.01, v, d);
    s.connect(f);
    f.connect(g);
    g.connect(out);
    s.start(t);
    s.stop(t + d + 0.05);
  }
  const ANIM = {
    cow: t =>
      cry(t, {
        pts: [
          [0, 140],
          [0.3, 150],
          [1.2, 110]
        ],
        dur: 1.3,
        vol: 0.55,
        filt: { type: 'lowpass', f: 700, q: 4 },
        vib: [5, 3],
        a: 0.15
      }),
    dog: t =>
      [0, 0.32].forEach(d => {
        cry(t + d, {
          pts: [
            [0, 520],
            [0.14, 320]
          ],
          dur: 0.16,
          vol: 0.5,
          filt: { f: 900, q: 2 }
        });
        hiss(t + d, 0.08, 0.3, 'bandpass', 1100, 1);
      }),
    cat: t =>
      cry(t, {
        pts: [
          [0, 480],
          [0.25, 850],
          [0.75, 560]
        ],
        dur: 0.8,
        vol: 0.4,
        filt: { f: 1300, q: 4 },
        a: 0.08
      }),
    lion: t => {
      hiss(t, 1.4, 0.55, 'lowpass', 380, 1, 0.1);
      cry(t, {
        pts: [
          [0, 95],
          [0.4, 110],
          [1.4, 70]
        ],
        dur: 1.4,
        vol: 0.45,
        filt: { type: 'lowpass', f: 500, q: 3 },
        vib: [9, 12],
        a: 0.1
      });
    },
    sheep: t =>
      cry(t, {
        pts: [
          [0, 390],
          [0.9, 350]
        ],
        dur: 1,
        vol: 0.4,
        filt: { f: 1100, q: 3 },
        vib: [7, 28],
        a: 0.05
      }),
    goat: t =>
      cry(t, {
        pts: [
          [0, 520],
          [0.7, 470]
        ],
        dur: 0.8,
        vol: 0.4,
        filt: { f: 1300, q: 3 },
        vib: [9, 40],
        a: 0.04
      }),
    pig: t =>
      [0, 0.2, 0.38].forEach(d =>
        cry(t + d, {
          pts: [
            [0, 190],
            [0.12, 140]
          ],
          dur: 0.14,
          vol: 0.5,
          filt: { type: 'lowpass', f: 650, q: 8 }
        })
      ),
    horse: t =>
      cry(t, {
        pts: [
          [0, 700],
          [0.2, 1000],
          [1.1, 380]
        ],
        dur: 1.2,
        vol: 0.4,
        filt: { f: 1400, q: 2 },
        vib: [11, 70],
        a: 0.04
      }),
    duck: t =>
      [0, 0.2, 0.4].forEach(d =>
        cry(t + d, {
          pts: [
            [0, 620],
            [0.13, 540]
          ],
          dur: 0.14,
          vol: 0.45,
          filt: { f: 1150, q: 7 }
        })
      ),
    rooster: t => {
      cry(t, {
        pts: [
          [0, 480],
          [0.15, 520]
        ],
        dur: 0.17,
        vol: 0.4,
        filt: { f: 1300, q: 3 }
      });
      cry(t + 0.2, {
        pts: [
          [0, 700],
          [0.15, 760]
        ],
        dur: 0.17,
        vol: 0.4,
        filt: { f: 1300, q: 3 }
      });
      cry(t + 0.42, {
        pts: [
          [0, 820],
          [0.25, 900],
          [0.8, 560]
        ],
        dur: 0.85,
        vol: 0.42,
        filt: { f: 1400, q: 3 },
        vib: [8, 20]
      });
    },
    frog: t =>
      [0, 0.45].forEach(d => {
        for (let i = 0; i < 6; i++)
          cry(t + d + i * 0.035, {
            type: 'square',
            pts: [
              [0, 260],
              [0.025, 220]
            ],
            dur: 0.03,
            vol: 0.3,
            filt: { type: 'lowpass', f: 900, q: 2 },
            a: 0.003
          });
      }),
    snake: t => hiss(t, 1.3, 0.35, 'highpass', 4500, 0.7, 0.3),
    bee: t =>
      cry(t, {
        pts: [
          [0, 210],
          [0.7, 240],
          [1.5, 200]
        ],
        dur: 1.6,
        vol: 0.3,
        filt: { type: 'lowpass', f: 1800, q: 1 },
        vib: [5, 10],
        a: 0.1
      }),
    mosquito: t =>
      cry(t, {
        pts: [
          [0, 640],
          [0.6, 700],
          [1.3, 620]
        ],
        dur: 1.4,
        vol: 0.15,
        filt: { f: 1800, q: 2 },
        vib: [13, 25],
        a: 0.2
      }),
    cricket: t => {
      for (let g = 0; g < 3; g++)
        for (let i = 0; i < 4; i++)
          cry(t + g * 0.45 + i * 0.05, {
            type: 'sine',
            pts: [
              [0, 4300],
              [0.03, 4200]
            ],
            dur: 0.035,
            vol: 0.2,
            a: 0.004
          });
    },
    bird: t =>
      [0, 0.16, 0.32, 0.6].forEach(d =>
        cry(t + d, {
          type: 'sine',
          pts: [
            [0, 2400],
            [0.08, 3600]
          ],
          dur: 0.1,
          vol: 0.25,
          a: 0.005
        })
      ),
    chick: t =>
      [0, 0.22, 0.44].forEach(d =>
        cry(t + d, {
          type: 'sine',
          pts: [
            [0, 3200],
            [0.1, 2600]
          ],
          dur: 0.12,
          vol: 0.22,
          a: 0.005
        })
      ),
    owl: t =>
      [
        [0, 0.4],
        [0.6, 0.25],
        [0.95, 0.4]
      ].forEach(([d, l]) =>
        cry(t + d, {
          type: 'sine',
          pts: [
            [0, 420],
            [l, 380]
          ],
          dur: l,
          vol: 0.5,
          vib: [6, 6],
          a: 0.05
        })
      ),
    parrot: t =>
      [0, 0.18, 0.34].forEach(d =>
        cry(t + d, {
          type: 'square',
          pts: [
            [0, 1300],
            [0.06, 2100],
            [0.12, 1500]
          ],
          dur: 0.14,
          vol: 0.22,
          filt: { f: 1800, q: 3 }
        })
      ),
    elephant: t =>
      cry(t, {
        pts: [
          [0, 500],
          [0.2, 950],
          [1.1, 700]
        ],
        dur: 1.2,
        vol: 0.4,
        filt: { f: 1300, q: 2 },
        vib: [6, 45],
        a: 0.05
      }),
    monkey: t =>
      [
        [0, 500, 700],
        [0.25, 520, 720],
        [0.55, 700, 1000],
        [0.85, 720, 1050]
      ].forEach(([d, a, b]) =>
        cry(t + d, {
          type: 'sine',
          pts: [
            [0, a],
            [0.18, b]
          ],
          dur: 0.2,
          vol: 0.4,
          a: 0.02
        })
      ),
    wolf: t =>
      cry(t, {
        type: 'sine',
        pts: [
          [0, 380],
          [0.6, 720],
          [1.8, 520],
          [2.2, 420]
        ],
        dur: 2.3,
        vol: 0.4,
        vib: [5, 8],
        a: 0.3
      }),
    mouse: t =>
      [0, 0.15, 0.3].forEach(d =>
        cry(t + d, {
          type: 'sine',
          pts: [
            [0, 3000],
            [0.05, 3600]
          ],
          dur: 0.06,
          vol: 0.2,
          a: 0.004
        })
      ),
    eagle: t =>
      cry(t, {
        pts: [
          [0, 2200],
          [0.5, 1700]
        ],
        dur: 0.6,
        vol: 0.18,
        filt: { f: 2400, q: 4 },
        vib: [30, 60],
        a: 0.02
      })
  };
  // wraps an effect: nothing happens when sound effects are switched off
  const F =
    f =>
    (...a) => {
      if (settings.sfx && init()) f(ac.currentTime + 0.005, ...a);
    };
  const SONG = {
    // [bpm, melody (eighths), bass (quarters), drums]
    home: [
      96,
      [72, 0, 76, 0, 79, 0, 76, 0, 77, 0, 81, 0, 79, 0, 0, 0, 72, 0, 76, 0, 79, 0, 84, 0, 83, 0, 79, 0, 76, 0, 0, 0],
      [48, 55, 53, 55, 48, 55, 50, 55],
      0
    ],
    fun: [
      132,
      [
        79, 79, 76, 72, 74, 74, 77, 0, 76, 74, 72, 74, 76, 79, 0, 0, 81, 81, 79, 76, 77, 77, 74, 0, 72, 76, 79, 76, 72,
        0, 0, 0
      ],
      [48, 55, 50, 55, 48, 52, 55, 55, 53, 57, 50, 55, 48, 55, 48, 48],
      1
    ],
    dance: [
      124,
      [
        72, 0, 72, 75, 0, 77, 0, 79, 0, 79, 77, 75, 72, 0, 70, 0, 72, 0, 72, 75, 0, 77, 0, 82, 0, 79, 77, 75, 77, 0, 0,
        0
      ],
      [36, 48, 36, 48, 41, 53, 43, 55],
      2
    ],
    sneak: [
      100,
      [60, 0, 63, 0, 62, 0, 58, 0, 60, 0, 0, 0, 55, 0, 0, 0, 60, 0, 63, 0, 65, 0, 63, 0, 60, 0, 0, 0, 0, 0, 0, 0],
      [36, 0, 36, 0, 34, 0, 31, 0],
      0
    ],
    calm: [
      66,
      [76, 0, 0, 79, 0, 0, 84, 0, 83, 0, 0, 79, 0, 0, 0, 0, 77, 0, 0, 81, 0, 0, 79, 0, 76, 0, 0, 0, 0, 0, 0, 0],
      [48, 0, 55, 0, 53, 0, 55, 0],
      0
    ],
    big: [
      116,
      [
        79, 0, 79, 79, 84, 0, 83, 81, 79, 0, 76, 0, 79, 0, 0, 0, 77, 0, 77, 77, 81, 0, 79, 77, 76, 0, 74, 0, 72, 0, 0, 0
      ],
      [48, 52, 53, 55, 48, 52, 50, 55],
      1
    ]
  };
  // runs often and plans the notes of the next moment, so the music never stumbles
  function tick() {
    if (!song) return;
    const [bpm, m, b, dr] = SONG[song];
    const e = 30 / bpm;
    while (nt < ac.currentTime + 0.3) {
      const i = step % m.length;
      if (m[i]) {
        n('triangle', mf(m[i]), nt, e * 1.6, 0.1, 0, mus);
        n('sine', mf(m[i] + 12), nt, e, 0.03, 0, mus);
      }
      if (i % 2 === 0) {
        const q = b[(step / 2) % b.length];
        if (q) n(dr === 2 ? 'sawtooth' : 'triangle', mf(q), nt, e * 1.5, dr === 2 ? 0.06 : 0.13, 0, mus);
      }
      if (dr) {
        if (step % 4 === 0) n('sine', 130, nt, 0.16, 0.3, 45, mus);
        if (step % 4 === 2) z(nt, 0.12, 0.1, 1800, 0.8, mus);
        z(nt, 0.035, 0.035, 8000, 0.7, mus, 'highpass');
      }
      nt += e;
      step++;
    }
  }
  return {
    init,
    music(s) {
      wanted = s || null;
      if (!s || !settings.music) {
        clearInterval(timer);
        timer = 0;
        song = null;
        return;
      }
      if (song === s && timer) return;
      if (!init()) return;
      song = s;
      step = 0;
      nt = ac.currentTime + 0.1;
      clearInterval(timer);
      timer = setInterval(tick, 80);
    },
    // the song this screen would play, also while the music is switched off
    get wanted() {
      return wanted;
    },
    get song() {
      return song;
    },
    beat: () => (song ? 60 / SONG[song][0] : 0.5),
    // makes the music softer while somebody speaks
    duck(v) {
      if (mus && v !== duckV) {
        duckV = v;
        mus.gain.setTargetAtTime(0.5 * v, ac.currentTime, 0.12);
      }
    },
    tap: F(s => n('sine', 600, s, 0.09, 0.16, 900)),
    pop: F(s => {
      n('sine', 420, s, 0.1, 0.25, 1300);
      z(s, 0.05, 0.2, 1500);
    }),
    ding: F((s, k) => {
      const f = mf(79 + [0, 2, 4, 5, 7, 9, 11, 12][Math.min(7, k || 0)]);
      n('sine', f, s, 0.5, 0.2);
      n('triangle', f * 2, s, 0.25, 0.05);
    }),
    good: F(s => [72, 76, 79, 84].forEach((m, i) => n('triangle', mf(m), s + i * 0.07, 0.3, 0.16))),
    win: F(s => {
      [67, 72, 76, 79, 84, 88].forEach((m, i) => n('triangle', mf(m), s + i * 0.1, 0.5, 0.17));
      [60, 64, 67, 72].forEach(m => n('triangle', mf(m), s + 0.65, 1.1, 0.08));
    }),
    boing: F(s => {
      n('sine', 180, s, 0.28, 0.3, 520);
      n('sine', 520, s + 0.14, 0.22, 0.18, 240);
    }),
    whoosh: F(s => {
      const b = ac.createBiquadFilter();
      const g = ac.createGain();
      const q = ac.createBufferSource();
      q.buffer = nb;
      b.type = 'bandpass';
      b.Q.value = 1.4;
      b.frequency.setValueAtTime(300, s);
      b.frequency.exponentialRampToValueAtTime(3200, s + 0.3);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.3, s + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.4);
      q.connect(b);
      b.connect(g);
      g.connect(out);
      q.start(s);
      q.stop(s + 0.45);
    }),
    oops: F(s => {
      n('triangle', 392, s, 0.16, 0.18, 330);
      n('triangle', 311, s + 0.15, 0.3, 0.18, 220);
    }),
    snore: F(s => {
      z(s, 0.7, 0.16, 240, 5);
      n('sawtooth', 70, s, 0.6, 0.05, 95);
    }),
    bell: F(s => {
      for (let i = 0; i < 8; i++) n('square', i % 2 ? 1250 : 1050, s + i * 0.06, 0.07, 0.05);
    }),
    knock: F(s =>
      [0, 0.18].forEach(d => {
        n('sine', 160, s + d, 0.09, 0.5, 80);
        z(s + d, 0.04, 0.3, 900);
      })
    ),
    creak: F(s => n('sawtooth', 190, s, 0.5, 0.06, 330)),
    clap: F(s => {
      for (let i = 0; i < 16; i++)
        z(s + i * 0.055 + Math.random() * 0.04, 0.05, 0.1 + Math.random() * 0.1, 1100 + Math.random() * 1300, 1.2);
    }),
    sneeze: F(s => z(s, 0.3, 0.5, 2600, 0.6)),
    roar: F(s => {
      z(s, 1.1, 0.5, 300, 1);
      n('sawtooth', 110, s, 1, 0.22, 62);
    }),
    swish: F(s => z(s, 0.12, 0.16, 2400, 1.2)),
    drum: F(s => {
      for (let i = 0; i < 10; i++) z(s + i * 0.07, 0.06, 0.08 + i * 0.015, 420, 1.4);
    }),
    cry: F((s, k) => {
      const f = ANIM[k];
      if (f) f(s);
    }),
    twinkle: F(s => [88, 91, 95, 100].forEach((m, i) => n('sine', mf(m), s + i * 0.06, 0.3, 0.07))),
    pause() {
      if (ac)
        try {
          ac.suspend();
        } catch (e) {}
    },
    resume() {
      if (ac)
        try {
          ac.resume();
        } catch (e) {}
    }
  };
})();
