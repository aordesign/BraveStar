/*
  START, and the connection to the Android app.

  window.__app... and window.__mic... are called by the app; window.__t is only for the automatic tests.
*/
/* ===================== start ===================== */
addEventListener('resize', fitStage);
fitStage();
if (players.length) showPlayers();
else showChildForm();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    Voice.stop();
    Sound.pause();
    Mic.stop();
  } else {
    Sound.resume();
    if (pageName === 'day' && settings.mic) Mic.start();
  }
});
window.__appBack = () => {
  if (onBack) {
    onBack();
    return true;
  }
  if (pageName === 'home') {
    showPlayers();
    return true;
  }
  return false;
};
window.__appPause = () => {
  Voice.stop();
  Mic.stop();
  Sound.pause();
};
window.__appResume = () => {
  Sound.resume();
  if (pageName === 'day' && settings.mic) Mic.start();
};
window.__micResult = ok => {
  settings.mic = !!ok;
  saveSettings();
  const f = window.__micThen;
  window.__micThen = null;
  if (f) return f();
  if (pageName === 'set') {
    showSettings('pset');
    if (!ok) $('#micnote').textContent = wordFor('micfail');
  } else if (pageName === 'day' && ok) Mic.start();
};
window.__t = {
  get me() {
    return me;
  },
  set me(p) {
    me = p;
  },
  get cur() {
    return pageName;
  },
  get ctx() {
    return currentScene;
  },
  get players() {
    return players;
  },
  G: GAMES,
  PLAN,
  CH: CHAPTERS,
  FDAY: FRIEND_DAY,
  TEACH: TEACHERS,
  Voice,
  Snd: Sound,
  set: settings,
  save,
  playDay,
  pHome: showHome,
  pSet: showSettings,
  pMap: showMap,
  pStick: showStickers,
  pDress: showDressUp,
  pCorner: showPlayCorner,
  pPlayers: showPlayers,
  story: playStory,
  reward: giveReward,
  rest: takeBreak,
  town: drawTown,
  run1: async (id, k) => {
    const scene = new Scene();
    currentGame = id;
    scene.bg(CHAPTERS[chapterOf(me.day)].p);
    scene.hud();
    showScene(scene, null);
    pageName = 'day';
    await GAMES[id].run(scene, k || 0);
    scene.fin = 1;
    window.__fin = id;
  }
};
