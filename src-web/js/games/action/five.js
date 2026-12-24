/*
  HIGH FIVE! Friends pop up in nine windows and the child taps their hands.
*/
addGame('five', 'F', '🖐️', Label('High five!', 'हाई-फ़ाइव!', 'ಹೈ-ಫೈವ್!'), async scene => {
  const holes = [
    [18, 82],
    [50, 82],
    [82, 82],
    [18, 50],
    [50, 50],
    [82, 50],
    [18, 18],
    [50, 18],
    [82, 18]
  ];
  const grid = make('div', { c: 'wins' });
  scene.el.append(grid);
  const W = holes.map(([x, y]) => {
    const w = make('div', { c: 'winb' });
    w.style.left = `calc(var(--u)*${x - 14.5})`;
    w.style.bottom = `calc(var(--u)*${y - 12})`;
    grid.append(w);
    return { w, x, y };
  });
  await scene.host(
    Label(
      'Our friends want high fives! Tap them, quick!',
      'दोस्तों को हाई-फ़ाइव चाहिए! जल्दी दबाओ!',
      'ಸ್ನೇಹಿತರಿಗೆ ಹೈ-ಫೈವ್ ಬೇಕು! ಬೇಗ ಒತ್ತು!'
    ),
    'joy',
    null,
    'five'
  );
  Sound.music('fun');
  const need = 22 + gameLevel() * 2;
  let got = 0;
  let last = -1;
  // one or two at a time; they stay a little shorter at higher levels
  while (got < need) {
    const n = got > 6 ? randomInt(1, 2) : 1;
    const ps = [];
    for (let q = 0; q < n; q++) {
      const o = pickOne(W.filter((x, i) => !x.busy && i !== last));
      if (!o) continue;
      last = W.indexOf(o);
      o.busy = 1;
      ps.push(
        new Promise(resolve => {
          const r = Math.random();
          const L = r < 0.82 ? classmate(someClassmates(1)[0]).L : r < 0.92 ? { animal: 'cat', top: '#ff4d6d' } : null;
          const e = make('div', {
            c: 'ch popk ' + (L ? (L.chair ? 'whl' : '') : 'star'),
            'data-m': 'big',
            'data-p': 'five',
            html: L ? drawPerson(L) : drawStarry(me.acc)
          });
          o.w.append(e);
          Sound.pop();
          let ok = true;
          const out = () => {
            if (!ok) return;
            ok = false;
            e.classList.add('dn');
            setTimeout(() => {
              e.remove();
              o.busy = 0;
              resolve();
            }, 240 / speed());
          };
          scene.tapOn(e, () => {
            if (!ok || e.dataset.m === 'joy') return;
            got++;
            e.dataset.m = 'joy';
            e.dataset.p = 'cheer';
            delete e.dataset.go;
            Sound.clap();
            scene.burst(o.x, o.y + 6, ['⭐', '💛', '🖐️'], 6);
            scene.spark(o.x, o.y + 6, 1);
            setTimeout(out, 330 / speed());
          });
          setTimeout(out, Math.max(1500, 2900 - gameLevel() * 90) / Math.sqrt(speed()));
        })
      );
    }
    await Promise.race([Promise.all(ps), scene.wait(got > 8 ? 750 : 1100)]);
    if (!scene.alive) return;
  }
  scene.burst(50, 80, 0, 26);
  Sound.win();
  await scene.host(
    Label('Ha ha! My hand is tingling!', 'हा हा! मेरा हाथ झनझना गया!', 'ಹಾ ಹಾ! ನನ್ನ ಕೈ ಜುಮ್ಮೆಂದಿತು!'),
    'joy',
    null,
    'cheer'
  );
});
