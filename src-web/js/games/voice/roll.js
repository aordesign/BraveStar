/*
  NAME CALL! The teacher calls names and everybody answers "present", the child and Starry too.
*/
addGame('roll', 'V', '📋', Label('Name call!', 'नाम पुकार!', 'ಹೆಸರು ಕರೆ!'), async (scene, turn) => {
  scene.bg('class');
  const teacher = scene.adult('t', 24, 62, 30);
  const ids = someClassmates(3);
  const friends = ids.map((i, j) => scene.kid(i, 61 + j * 16, 64 - j, 18));
  const child = scene.me(42, 41, 26);
  scene.prop(25, 84, 10, '📋').style.zIndex = 420;
  teacher.do('smile', 'hold');
  await scene.host(
    Label(
      'Listen for your name! Then say it loud!',
      'अपना नाम सुनो! फिर ज़ोर से बोलो!',
      'ನಿನ್ನ ಹೆಸರು ಕೇಳಿಸಿಕೋ! ಆಮೇಲೆ ಜೋರಾಗಿ ಹೇಳು!'
    ),
    'wink',
    null,
    'listen'
  );
  const gag = cycle(['elephant', 'monkey', 'rabbit', 'lion', 'cat', 'bear'], turn);
  // who is called: a0 to a2 = classmates, me = the child, star = Starry, gag = a surprise animal
  const seq = ['a0', 'me', 'star', 'gag', 'a1', 'me', 'a2', ...(gameLevel() > 1 ? ['star', 'me'] : ['me'])];
  const nm = Phrase('{f}?', '{f}?', '{f}?', '{f}?', '{f}?');
  for (const q of seq) {
    if (q === 'star') {
      Sound.bell();
      await teacher.say(nm, { f: STARRY });
      const starry2 = scene.star(100, 36, 26);
      starry2.z = 340;
      starry2.at(66, 36, 500 / speed());
      starry2.do('shy', 'slump');
      if (!child.st) {
        child.st = 1;
        await scene.host(
          Label(
            'Oh no, my name! What did you say before?',
            'अरे, मेरा नाम! तुमने क्या कहा था?',
            'ಅಯ್ಯೋ, ನನ್ನ ಹೆಸರು! ನೀನು ಏನು ಹೇಳಿದ್ದೆ?'
          ),
          'shy',
          null,
          'listen'
        );
        await scene.talk(SPOKEN.present, { need: 0.5 });
      }
      starry2.do('big', 'up');
      await starry2.say(SPOKEN.present);
      starry2.do('love', 'jump');
      teacher.do('joy', 'clap');
      scene.spark(66, 66, 2);
      await scene.wait(500);
      starry2.at(130, 36, 500 / speed());
      teacher.do('smile', 'hold');
      await scene.wait(400);
      starry2.gone();
      continue;
    }
    const isMe = q === 'me';
    const a = isMe ? child : q === 'gag' ? null : friends[+q[1]];
    const f = isMe
      ? { en: me.name, hi: me.name, kn: me.name }
      : a
        ? a.real
        : THINGS.find(x => x.w.en.toLowerCase() === gag)
          ? THINGS.find(x => x.w.en.toLowerCase() === gag).w
          : STORY_PARTS.who.find(x => x[0] === 'bear') && Label('Teddy bear', 'टेडी', 'ಟೆಡ್ಡಿ');
    Sound.bell();
    await teacher.say(nm, { f });
    teacher.do('smile', 'listen');
    if (q === 'gag') {
      const b = scene.beast(gag, 118, 40, 26);
      await b.walk(84, 40, 600);
      b.do('joy', 'up');
      await b.say(SPOKEN.present);
      [child, ...friends].forEach(z => z.do('joy', 'clap'));
      teacher.do('wow', '');
      Sound.boing();
      scene.spark(84, 70, 2);
      await scene.wait(1100);
      b.walk(125, 40, 700);
      [child, ...friends].forEach(z => z.do('smile', ''));
    } else if (isMe) {
      child.do('big', 'up');
      const how = await scene.talk(SPOKEN.present, { need: 0.6 });
      teacher.do('joy', 'thumb');
      scene.spark(50, 78, 4);
      scene.burst(42, 80);
      await teacher.say(SPOKEN.told);
      if (q === seq[1] && !child.sd) {
        child.sd = 1;
        await scene.yay(how);
      }
      child.do('smile', '');
    } else {
      a.do('big', 'up');
      await a.say(SPOKEN.present);
      a.do('smile', '');
    }
    teacher.do('smile', 'hold');
    await scene.wait(250);
  }
  Sound.win();
  [teacher, child, ...friends].forEach(z => z.do('joy', 'cheer'));
  scene.burst(50, 100);
  await scene.wait(1300);
});
