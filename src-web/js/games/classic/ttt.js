/*
  THREE IN A ROW. The other player gets better with the levels and still makes mistakes.
*/
/* ---------- tic-tac-toe ---------- */
addGame('ttt', 'C', '⭕', Label('Three in a row', 'तीन एक लाइन में', 'ಮೂರು ಒಂದೇ ಸಾಲು'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const child = scene.me(16, 6, 24);
  const f = pickOpponent(scene, turn, 84, 6, 24);
  const LS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  await scene.host(
    f.mk
      ? Label(
          'You and me against the cheeky monkey! Three in a row wins!',
          'हम दोनों और नटखट बंदर! तीन एक लाइन में!',
          'ನಾವಿಬ್ಬರು, ತುಂಟ ಕೋತಿ ವಿರುದ್ಧ! ಮೂರು ಒಂದೇ ಸಾಲು!'
        )
      : Label('Get three of your faces in a row!', 'अपने तीन चेहरे एक लाइन में लाओ!', 'ನಿನ್ನ ಮೂರು ಮುಖ ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ತಾ!'),
    'big'
  );
  const N = 3;
  for (let round = 0; round < N; round++) {
    const b = Array(9).fill(0);
    const g = make('div', { c: 'ttt' });
    scene.el.append(g);
    const cs = b.map(() => {
      const x = make('button', {});
      g.append(x);
      return x;
    });
    let turn = round % 2 ? 2 : 1;
    let win = null;
    // the free place that completes a line for player w, or -1
    const fin = w => {
      for (const l of LS) {
        const v = l.map(i => b[i]);
        if (v.filter(x => x === w).length === 2 && v.includes(0)) return l[v.indexOf(0)];
      }
      return -1;
    };
    while (!win && b.includes(0)) {
      let i;
      if (turn === 1) {
        child.do('think', '');
        f.do('smile', '');
        if (round === 0 && !b.includes(1)) {
          await scene.talk(MY_TURN, { need: 0.5 });
        }
        cs.forEach((x, j) => {
          if (!b[j]) x.dataset.go = 1;
        });
        i = await new Promise(resolve =>
          cs.forEach((x, j) => {
            x.onclick = () => {
              if (!b[j]) resolve(j);
            };
          })
        );
        cs.forEach(x => {
          delete x.dataset.go;
          x.onclick = null;
        });
      } else {
        f.do('think', 'think');
        await scene.wait(900);
        const sm = gameLevel() / 12;
        i = -1;
        if (Math.random() < 0.35 + sm * 0.6) i = fin(2);
        if (i < 0 && Math.random() < 0.15 + sm * 0.8) i = fin(1);
        if (i < 0) i = pickOne(b.map((v, j) => (v ? -1 : j)).filter(j => j >= 0));
      }
      b[i] = turn;
      cs[i].append(faceToken(f, turn === 1 ? 'me' : 0));
      cs[i].classList.add('in');
      Sound.pop();
      const l = LS.find(l => l.every(j => b[j] === turn));
      if (l) {
        win = turn;
        l.forEach(j => cs[j].classList.add('w'));
      }
      turn = 3 - turn;
    }
    if (win === 1) {
      child.do('joy', 'jump');
      f.do('joy', 'clap');
      scene.spark(50, 90, 4);
      Sound.good();
      await f.say(GOOD_GAME);
    } else if (win === 2) {
      f.do('joy', 'jump');
      child.do('smile', 'clap');
      scene.spark(50, 90, 2);
      await scene.host(
        Label(
          '{f} got this one. Well played, {n}!',
          'यह बार {f} के नाम। बढ़िया खेले, {n}!'.replace('यह बार', 'यह बाज़ी'),
          'ಈ ಸಲ {f} ಗೆದ್ದಿತು. ಚೆನ್ನಾಗಿ ಆಡಿದೆ, {n}!'
        ),
        'wink',
        { f: f.name }
      );
      if (!round) await scene.talk(GOOD_GAME, { need: 0.5 });
    } else {
      [child, f].forEach(a => a.do('joy', 'dance'));
      scene.spark(50, 90, 3);
      await scene.host(Label('A tie! You are both clever!', 'बराबर! दोनों बढ़िया खेले!', 'ಸಮ! ಇಬ್ಬರೂ ಚೆನ್ನಾಗಿ ಆಡಿದಿರಿ!'), 'joy');
    }
    await scene.wait(500);
    g.remove();
  }
  Sound.win();
  [child, f].forEach(a => a.do('joy', 'cheer'));
  scene.burst(50, 80);
  await scene.wait(1000);
});
