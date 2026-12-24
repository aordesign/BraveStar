/*
  RUNNING ONE GAME: title, two rounds, level, and the card with "One more!".
*/
/* ===================== running one game, with its twist, its level and "one more!" ===================== */
// for a scene that has been left: this wait never ends
const never = () => new Promise(() => {});
// old games come back in a new place
const pickTwist = (id, k, d) =>
  GAMES[id].cat === 'L' || k % 3 === 0
    ? null
    : k % 3 === 1
      ? d > 5
        ? 'night'
        : null
      : d > 20
        ? k % 2
          ? 'space'
          : 'sea'
        : null;
// something funny crosses the sky now and then; tapping it gives an extra sparkle
function addVisitor(scene) {
  const go = async () => {
    await scene.wait(random(9000, 16000));
    if (!scene.alive || (scene.row && scene.row.isConnected)) return go();
    const l = Math.random() < 0.5;
    const y = Math.min(fitStage.H - 52, 116);
    const p = scene.prop(l ? -14 : 114, y, 13, pickOne(['🦜', '🛸', '🐝', '🦋', '🎈', '🐉', '🧸', '🚁']), 'beat');
    scene.tapOn(
      p,
      () => {
        if (p.done) return;
        p.done = 1;
        Sound.pop();
        scene.spark(p.getBoundingClientRect().left / fitStage.u + 4, y, 2);
        p.remove();
      },
      false
    );
    void p.offsetWidth;
    p.at(l ? 114 : -14, y + 6, 6500);
    await scene.wait(6600);
    p.remove();
    go();
  };
  go();
}
// in a day's play each game has two rounds: the second one is somewhere else and a little harder
const secondRoundPlaces = d => [
  'night',
  'zoo',
  'garden',
  ...(d > 5 ? ['sea', 'space'] : []),
  ...(d > 20 ? ['library', 'art', 'music', 'sports'] : [])
];
// i = which of the day's eight games this is; empty in the play corner
async function runGame(id, k, ch, i) {
  const g = GAMES[id];
  const day = i != null;
  let act = 0;
  for (let turn = 0; ; turn++) {
    if (!turn) if ((await showTitleCard(g, i)) === 'gone') return null;
    const scene = new Scene();
    const p2 = day && act === 1;
    const tw =
      g.cat === 'L' && !p2
        ? null
        : p2
          ? cycle(secondRoundPlaces(me.day), me.day * 3 + i * 5 + k)
          : pickTwist(id, k, me.day);
    currentGame = id;
    levelBoost = p2 ? 1 : 0;
    await starWipe(() => {
      scene.bg(tw || CHAPTERS[ch].p);
      scene.hud();
      showScene(scene, { V: 'home', S: 'home', F: 'fun', C: 'fun', L: 'home' }[g.cat]);
    });
    if (!scene.alive) return null;
    if (p2) {
      const b = make(
        'div',
        { c: 'chap r2' },
        emoji(
          {
            night: '🌙',
            sea: '🐠',
            space: '🚀',
            zoo: '🦒',
            garden: '🌻',
            library: '📚',
            art: '🎨',
            music: '🎵',
            sports: '🏅'
          }[tw]
        ),
        make('b', {}, uiText(STORY.round2))
      );
      scene.el.append(b);
      await Promise.all([scene.speak({ text: uiText(STORY.round2), lang: uiLang(), pitch: 1.6 }), scene.wait(1400)]);
      b.remove();
    }
    if (tw && g.cat !== 'L') addVisitor(scene);
    await g.run(scene, k + (p2 ? 1 : 0));
    if (!scene.alive) return never();
    me.lv[id] = clamp(
      (me.lv[id] || 0) + (scene.miss < 1 ? 0.5 : scene.miss < 4 ? 0.25 : -0.5) * (day && act < 2 ? 0.5 : 1),
      0,
      11
    );
    save();
    if (day && act === 0) {
      act = 1;
      await scene.wait(200);
      continue;
    }
    const more = await showEndCard(scene, k);
    if (!more) return 1;
    act = 2;
    k++;
  }
}
async function showTitleCard(g, i) {
  const scene = new Scene();
  await starWipe(() => {
    scene.el.classList.add('ttl');
    scene.el.style.setProperty(
      '--tc',
      ['#ff6f91', '#4f8df7', '#22a06b', '#ff9f1c', '#8e5bd0'][(g.t.en.length + (i || 0)) % 5]
    );
    scene.el.append(
      make('div', { c: 'rays' }),
      make('div', { c: 'tic' }, emoji(g.ic)),
      make('h1', {}, wordFor(g.t)),
      i == null
        ? ''
        : make(
            'div',
            { c: 'td' },
            Array.from({ length: 8 }, (_, j) => make('i', { c: j <= i ? 'on' : '' }))
          ),
      stopButton(),
      musicButton('in')
    );
    showScene(scene);
    const starry = scene.star(50, -4, 56);
    starry.do('big', 'cheer');
  });
  if (!scene.alive) return 'gone';
  await Promise.all([scene.speak({ text: wordFor(g.t), lang: uiLang(), pitch: 1.6 }), scene.wait(1500)]);
}
function showEndCard(scene, k) {
  scene.unbtn();
  scene.lastC = Infinity;
  scene.hn = (scene.hn || 0) + 1;
  const x = cycle(DONE, me.day + k + scene.score);
  const s = miniCharacter(
    drawStarry(me.acc),
    pickOne(['joy', 'love', 'big']),
    pickOne(['cheer', 'dance', 'clap', 'five', 'jump']),
    'star'
  );
  return new Promise(r => {
    const end = v => () => {
      if (!scene.alive || e.dead) return;
      e.dead = 1;
      Sound.pop();
      r(v);
    };
    const e = make(
      'div',
      { c: 'endc' },
      make(
        'div',
        { c: 'endb' },
        s,
        make('b', {}, uiText(x)),
        make('span', {}, '✨ ' + Math.round(scene.score)),
        make(
          'div',
          { c: 'two1' },
          make('button', { c: 'btn w', 'data-more': 1, on: end(1) }, '↻ ' + wordFor('again')),
          make('button', { c: 'btn g', 'data-go': 1, on: end(0) }, wordFor('go') + ' ▶')
        )
      )
    );
    scene.el.append(e);
    Sound.win();
    scene.speak({ text: fillIn(x[uiLang()], uiLang(), null, true), lang: uiLang(), pitch: 1.6 });
  });
}
