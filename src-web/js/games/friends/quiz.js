/*
  HAND UP! A picture is uncovered bit by bit. The child raises a hand and says what it is.
*/
addGame('quiz', 'S', '🙋', Label('Hand up!', 'हाथ उठाओ!', 'ಕೈ ಎತ್ತು!'), async (scene, turn) => {
  scene.bg('class');
  const teacher = scene.adult('t', 15, 66, 27);
  const child = scene.me(50, 30, 26);
  const friend = scene.kid(someClassmates(1)[0], 84, 42, 23);
  const bd = make('div', { c: 'board' });
  scene.el.append(bd);
  await scene.host(
    Label(
      'What is hiding? Put your hand up when you know!',
      'क्या छुपा है? पता चले तो हाथ उठाओ!',
      'ಏನು ಅಡಗಿದೆ? ಗೊತ್ತಾದರೆ ಕೈ ಎತ್ತು!'
    ),
    'think',
    null,
    'up'
  );
  const its = shuffle(THINGS).slice(0, 5);
  for (let round = 0; round < 5; round++) {
    const it = its[round];
    bd.replaceChildren(emoji(it.e, 'bp'), ...Array.from({ length: 9 }, () => make('i')));
    const cov = shuffle([...bd.querySelectorAll('i')]);
    let open = 0;
    const w = { w: it.w, a: { en: withArticle(it.w.en), hi: it.w.hi, kn: it.w.kn } };
    teacher.do('big', 'wave');
    child.at(50, 40, 200).do('think', '');
    friend.do('think', '');
    const bt = make('button', { c: 'btn hand', 'data-go': 1 }, emoji('🙋'));
    scene.el.append(bt);
    let up = null;
    const pr = new Promise(resolve => (up = resolve));
    bt.onclick = () => {
      bt.remove();
      Sound.bell();
      up();
    };
    let run = true;
    // the tiles come off one by one; once a classmate guesses wrong and is praised for trying
    (async () => {
      if (round === 1) {
        await scene.wait(1300);
        const o = pickOne(THINGS.filter(x => x !== it));
        friend.do('big', 'up');
        await friend.say(SPOKEN.isit, { w: o.w, a: { en: withArticle(o.w.en) } });
        friend.do('joy', '');
        if (run) await teacher.say(SPOKEN.good);
      }
      while (run && open < 9) {
        await scene.wait(1500);
        if (run && open < 9) {
          cov[open++].classList.add('off');
          Sound.swish();
        }
      }
    })();
    await pr;
    run = false;
    child.do('big', 'up');
    await teacher.say(SPOKEN.yes);
    let ok = false;
    const op = shuffle([it, ...shuffle(THINGS.filter(x => x !== it)).slice(0, 2)]);
    while (!ok) {
      const j = await scene.pick(
        op.map(x => emoji(x.e, 'oe')),
        [op.indexOf(it)]
      );
      const g = op[j];
      const how = await scene.talk(SPOKEN.itis, { o: { w: g.w, a: { en: withArticle(g.w.en) } } });
      if (g === it) {
        ok = true;
        cov.forEach((x, i) => setTimeout(() => x.classList.add('off'), i * 40));
        child.do('joy', 'jump');
        teacher.do('joy', 'clap');
        friend.do('joy', 'clap');
        scene.spark(50, 110, 4);
        scene.burst(50, 112);
        await teacher.say(SPOKEN.right);
        if (!round) await scene.yay(how);
      } else {
        for (let q = 0; q < 3 && open < 9; q++) cov[open++].classList.add('off');
        Sound.boing();
        teacher.do('big', 'thumb');
        await teacher.say(SPOKEN.good);
        await scene.host(
          Label('Good try! Now we can see more!', 'अच्छी कोशिश! अब और दिख रहा है!', 'ಒಳ್ಳೆ ಪ್ರಯತ್ನ! ಈಗ ಇನ್ನೂ ಕಾಣಿಸುತ್ತಿದೆ!'),
          'wink',
          null,
          'thumb'
        );
        child.do('think', 'up');
      }
    }
    await scene.wait(500);
  }
  Sound.win();
  [teacher, child, friend].forEach(z => z.do('joy', 'cheer'));
  await scene.wait(1100);
});
