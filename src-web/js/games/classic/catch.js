/*
  FRUIT CATCH. The basket follows the finger or the mouse.
*/
addGame('catch', 'C', '🧺', Label('Fruit catch', 'फल पकड़ो', 'ಹಣ್ಣು ಹಿಡಿ'), async (scene, turn) => {
  const kinds = cycle(
    [
      [
        ['🍎', '🍌', '🥭', '🍓', '🍇'],
        ['👟', '⚽', '🧦'],
        Label(
          'Catch the fruit in the basket! Not the socks!',
          'टोकरी में फल पकड़ो! मोज़े नहीं!',
          'ಬುಟ್ಟಿಯಲ್ಲಿ ಹಣ್ಣು ಹಿಡಿ! ಸಾಕ್ಸ್ ಬೇಡ!'
        )
      ],
      [['🥕', '🥔', '🍆', '🌽'], ['🍩', '🎈', '🐸'], Label('Catch the vegetables!', 'सब्ज़ियाँ पकड़ो!', 'ತರಕಾರಿ ಹಿಡಿ!')],
      [
        ['⭐', '🌟'],
        ['🌧️', '🪨'],
        Label(
          'Catch the falling stars! They are my cousins!',
          'गिरते तारे पकड़ो! ये मेरे भाई-बहन हैं!',
          'ಬೀಳುವ ನಕ್ಷತ್ರ ಹಿಡಿ! ಅವು ನನ್ನ ಬಂಧುಗಳು!'
        )
      ]
    ],
    turn
  );
  const child = scene.me(50, 26, 26);
  const bk = scene.prop(50, 29, 18, '🧺');
  bk.style.zIndex = 420;
  child.do('big', 'hold');
  await scene.host(kinds[2], 'joy', null, 'arms');
  Sound.music('fun');
  const pad = make('div', { c: 'fill hit' });
  scene.el.append(pad);
  let tx = 50;
  let x = 50;
  let its = [];
  let sp = 0;
  let got = 0;
  const need = 16 + gameLevel() * 2;
  const mv = e => {
    const r = scene.el.getBoundingClientRect();
    tx = clamp((e.clientX - r.left) / fitStage.u, 12, 88);
  };
  pad.addEventListener('pointerdown', e => {
    e.preventDefault();
    mv(e);
    try {
      pad.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  pad.addEventListener('pointermove', mv);
  let tm = 0;
  await new Promise(resolve =>
    scene.loop(dt => {
      tm += dt;
      // for the automatic tests: the basket moves by itself
      if (window.__auto) {
        const g = its.filter(i => !i.bad && i.y > 44).sort((a, b) => a.y - b.y)[0];
        if (g) tx = g.x;
      }
      x += clamp(tx - x, -170 * dt, 170 * dt);
      child.at(x, 26);
      bk.at(x, 29);
      if ((sp -= dt) < 0) {
        sp = random(0.55, 1) - Math.min(0.25, gameLevel() * 0.02);
        const bad = Math.random() < 0.22;
        const px = random(10, 90);
        its.push({
          p: scene.prop(px, fitStage.H + 6, 13, pickOne(kinds[bad ? 1 : 0])),
          x: px,
          y: fitStage.H + 6,
          v: random(40, 56) + gameLevel() * 2.5,
          bad
        });
      }
      its = its.filter(i => {
        i.y -= i.v * dt;
        i.p.at(i.x, i.y);
        if (i.y < 56 && i.y > 42 && Math.abs(i.x - x) < 14) {
          if (i.bad) {
            scene.miss += 0.5;
            Sound.boing();
            child.mood('wow');
            scene.burst(x, 56, ['💫'], 3);
          } else {
            got++;
            scene.spark(x, 56, 1);
            child.mood('joy');
          }
          i.p.remove();
          return false;
        }
        if (i.y < 12) {
          i.p.remove();
          return false;
        }
        return true;
      });
      if (got >= need || tm > 120) {
        resolve();
        return false;
      }
    })
  );
  pad.remove();
  its.forEach(i => i.p.remove());
  child.do('joy', 'cheer');
  Sound.win();
  scene.burst(50, 80, kinds[0], 20);
  await scene.wait(1200);
});
