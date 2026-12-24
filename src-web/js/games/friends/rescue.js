/*
  SUPER HELPER. A small problem at school. The child picks and says what helps, or a silly answer first.
*/
addGame('rescue', 'S', '🦸', Label('Super helper', 'सुपर मददगार', 'ಸೂಪರ್ ಸಹಾಯಕ'), async (scene, turn) => {
  await scene.host(
    Label(
      'Uh-oh! I need a super helper. What do we say?',
      'अरे! मुझे सुपर मददगार चाहिए। क्या कहें?',
      'ಅಯ್ಯೋ! ನನಗೆ ಸೂಪರ್ ಸಹಾಯಕ ಬೇಕು. ಏನು ಹೇಳೋಣ?'
    ),
    'shy',
    null,
    'think'
  );
  const order = [
    'toilet',
    'join',
    'again',
    'share',
    'water',
    'stop',
    'unwell',
    'later',
    'dontknow',
    'kind',
    'forgot',
    'like'
  ];
  for (let round = 0; round < 3; round++) {
    const S = SCENES.find(s => s.id === cycle(order, turn * 3 + round));
    const si = cycle(SILLY_ANSWERS, turn + round);
    scene.bg({ class: 'class', park: 'park', stage: 'stage' }[S.bg]);
    const child = scene.me(26, 44, 28);
    const o =
      S.a === 'friends' || S.id === 'stop' ? scene.kid(someClassmates(1)[0], 78, 44, 26) : scene.adult('t', 78, 44, 32);
    const pr = scene.prop(50, 98, 16, S.prop, 'beat');
    child.do(S.mood === 'sad' ? 'sad' : 'shy', S.arm === 'up' ? 'up' : 'slump');
    await scene.host(S.s, 'shy', null, 'think');
    if (S.q && S.id !== 'register') {
      o.do('big', '');
      await o.say(S.q);
    }
    let good = false;
    let funny = 0;
    while (!good) {
      // two good answers and a silly one; the silly one gets a big laugh and another try
      const op = shuffle([{ p: S.p[0], g: 1 }, { p: si[1], e: si[0] }, ...(funny ? [] : [{ p: S.p[1], g: 1 }])]);
      const j = await scene.pick(
        op.map(x => make('b', {}, speechText(x.p))),
        op.map((x, i) => (x.g ? i : -1)).filter(i => i >= 0),
        'txt'
      );
      const x = op[j];
      const how = await scene.talk(x.p, { need: 0.8 });
      if (x.g) {
        good = true;
        pr.remove();
        child.do('joy', 'jump');
        o.do('joy', 'thumb');
        scene.burst(50, 90, [S.prop, '⭐', '💛'], 14);
        scene.spark(50, 90, 5);
        await o.say(
          S.a === 'friends'
            ? S.id === 'join'
              ? SPOKEN.come
              : SPOKEN.thanks
            : S.id === 'stop'
              ? Phrase('Sorry!', 'माफ़ करना!', 'Maaf karna!', 'ಕ್ಷಮಿಸು!', 'Kshamisu!')
              : SPOKEN.told
        );
        if (!round) await scene.yay(how);
      } else {
        funny++;
        Sound.boing();
        child.do('joy', 'dance');
        o.do('wow', 'arms');
        scene.burst(50, 100, [x.e], 26);
        await scene.wait(700);
        o.do('joy', 'shake');
        await scene.host(
          Label('Ha ha ha! Again, again! Now for real!', 'हा हा हा! अब सच में!', 'ಹಾ ಹಾ ಹಾ! ಈಗ ನಿಜವಾಗಿ!'),
          'joy',
          null,
          'clap'
        );
        child.do('smile', '');
        o.do('smile', '');
      }
    }
    await scene.wait(700);
    child.gone();
    o.gone();
  }
  Sound.win();
  scene.burst(50, 100, 0, 22);
  await scene.wait(900);
});
