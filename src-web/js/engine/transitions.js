/*
  CHANGING FROM ONE SCENE TO THE NEXT, the icons, and the round buttons in the corner.
*/
function showScene(scene, music) {
  if (!scene.alive) return;
  fitStage();
  const old = [...appRoot().children];
  appRoot().append(scene.el);
  if (music !== undefined) Sound.music(music);
  old.forEach(o => o.remove());
}
// star-shaped wipe between scenes
async function starWipe(f) {
  const w = make('div', {
    c: 'wipe',
    html: `<svg viewBox="0 0 200 200"><path d="${starPath(100, 108, 90, 52)}" fill="#ffd043" stroke="#ffd043" stroke-width="14" stroke-linejoin="round"/></svg>`
  });
  document.body.append(w);
  Sound.whoosh();
  const S = w.firstChild;
  const a = S.animate([{ transform: 'scale(0) rotate(-60deg)' }, { transform: 'scale(16) rotate(20deg)' }], {
    duration: 420 / speed(),
    easing: 'ease-in',
    fill: 'forwards'
  });
  await a.finished.catch(() => {});
  f();
  const b = w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 / speed(), fill: 'forwards' });
  b.finished.catch(() => {}).then(() => w.remove());
}
const ICON = {
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round">
      <path d="M6 6l12 12M18 6 6 18"/>
    </svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 4 7 12l8 8"/>
    </svg>`,
  people: `<svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="9" cy="8" r="3.6"/>
      <path d="M2 20c0-4 3.2-6.5 7-6.5s7 2.5 7 6.5z"/>
      <circle cx="17.5" cy="9" r="2.8" opacity=".6"/>
      <path d="M15.5 13.6c3.4.2 6.5 2.3 6.5 6.4h-4.6c0-2.6-.7-4.7-1.9-6.4z" opacity=".6"/>
    </svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V6l10-2v11"/>
      <circle cx="6.500" cy="18" r="2.600" fill="currentColor"/>
      <circle cx="16.500" cy="15" r="2.600" fill="currentColor"/>
      <path class="slash" d="M3 3l18 18"/>
    </svg>`
};

/* ===================== the round buttons in the corner: stop, and music on or off ===================== */
const stopButton = () =>
  make('button', {
    c: 'ib x',
    'aria-label': 'Stop',
    html: ICON.close,
    on: () => {
      Sound.tap();
      goHome();
    }
  });
// one tap silences the music and nothing else; the choice is remembered. A line through the note means it is off.
function musicButton(cls) {
  const b = make('button', {
    c: 'ib mus ' + (cls || '') + (settings.music ? '' : ' off'),
    'aria-label': wordFor('smusic'),
    'aria-pressed': String(settings.music),
    html: ICON.music,
    on: () => {
      const song = Sound.wanted;
      settings.music = !settings.music;
      saveSettings();
      Sound.music(song);
      Sound.tap();
      b.classList.toggle('off', !settings.music);
      b.setAttribute('aria-pressed', String(settings.music));
    }
  });
  return b;
}
