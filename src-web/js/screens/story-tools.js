/*
  TOOLS FOR THE STORY: asking the child something, and scenes without a game.
*/
/* ===================== story scenes: Starry talks, asks, and really waits ===================== */
// opts: [{e picture, t words}] ; the child answers by voice, by tapping, or both. Nobody answers for the child in a hurry.
async function askChild(scene, x, o, opts) {
  await scene.host(x, 'shy', o, 'think');
  scene.hn++;
  scene.mood('big', 'listen');
  scene.txt.classList.remove('fade');
  const row = make('div', { c: 'opts ask' });
  const talkButton = scene.btn();
  return new Promise(resolve => {
    let dead = false;
    let acc = 0;
    let T = 0;
    let slow = 0;
    let heard = 0;
    const done = (i, how) => {
      if (dead) return;
      dead = true;
      stop();
      Sound.pop();
      [...row.children].forEach((q, j) => q.classList.add(j === i ? 'yes' : 'no'));
      scene.unbtn();
      // the child spoke but did not tap: after a while Starry takes the first choice
      if (heard && how !== 'wait') {
        me.voices++;
      }
      setTimeout(() => {
        row.remove();
        if (scene.alive) resolve(i);
      }, 520 / speed());
    };
    row.append(
      ...opts.map((q, i) =>
        make('button', { 'data-go': 1, on: () => done(i, 'tap') }, emoji(q.e, 'oe'), make('b', {}, wordFor(q.t)))
      )
    );
    scene.el.append(row);
    const stop = scene.loop(dt => {
      if (dead) return false;
      T += dt;
      const l = scene.level ? scene.level() : 0;
      if (l > 0.07) acc += dt;
      talkButton.style.setProperty('--k', clamp(acc / 0.5, 0, 1));
      if (!heard && acc > 0.5) {
        heard = T;
        Sound.good();
        if (opts.length === 1) return (done(0, 'voice'), false);
        scene.host(STORY.heard, 'joy', null, 'listen').then(() => {
          scene.hn++;
        });
        row.classList.add('hey');
      }
      if (heard && T - heard > 9) return (done(0, 'voice'), false);
      if (!heard && !slow && T > 8) {
        slow = 1;
        scene.host(STORY.slow, 'big', null, 'listen').then(() => {
          scene.hn++;
        });
      }
      if (T > 26) return (done(0, 'wait'), false);
    });
  });
}
async function startStoryScene(bg, music) {
  const scene = new Scene();
  await starWipe(() => {
    scene.bg(bg);
    showScene(scene, music || 'home');
    scene.el.append(stopButton(), musicButton('in'));
  });
  if (!scene.alive) return never();
  scene.txt = make('div', { c: 'say2' });
  scene.txt.style.visibility = 'hidden';
  scene.el.append(scene.txt);
  scene.lastC = Infinity;
  scene.dy = 12;
  scene.el.classList.add('sto');
  return scene;
}
// two characters side by side hold hands
const holdHands = (a, b, on) => {
  a.pose(on ? 'handR' : '');
  b.pose(on ? 'handL' : '');
};
async function walkTogether(scene, child, starry) {
  starry.at(child.x + 24, 44, 500 / speed());
  await scene.wait(520);
  holdHands(child, starry, 1);
  child.mood('joy');
  starry.mood('love');
  Sound.good();
  scene.burst(child.x + 12, 74, ['💛', '⭐'], 8);
  await scene.wait(600);
}
async function walkAway(scene, child, starry) {
  holdHands(child, starry, 1);
  [child, starry].forEach(a => a.el.classList.add('strl'));
  child.at(child.x + 100, 44, 1900 / speed());
  starry.at(starry.x + 100, 44, 1900 / speed());
  await scene.wait(1500);
}
