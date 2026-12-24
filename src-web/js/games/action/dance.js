/*
  FREEZE DANCE. The child copies the moves for real and stands still when the music stops.
*/
addGame('dance', 'F', '🕺', Label('Freeze dance', 'नाचो और रुको', 'ಕುಣಿ ಮತ್ತು ನಿಲ್ಲು'), async (scene, turn) => {
  scene.el.append(make('div', { c: 'disco' }));
  const ids = someClassmates(4);
  const friends = ids.map((i, j) => scene.kid(i, 14 + j * 24, j % 2 ? 72 : 78, 21));
  const child = scene.me(32, 34, 28);
  const starry = scene.star(68, 34, 30);
  const all = [...friends, child, starry];
  await scene.host(
    Label(
      'Stand up! Dance with me! When the music stops, freeze!',
      'खड़े हो जाओ! मेरे साथ नाचो! संगीत रुके तो जम जाओ!',
      'ಎದ್ದು ನಿಲ್ಲು! ನನ್ನ ಜೊತೆ ಕುಣಿ! ಸಂಗೀತ ನಿಂತಾಗ ಅಲ್ಲಾಡಬೇಡ!'
    ),
    'joy',
    null,
    'dance'
  );
  const mv = shuffle([
    ['clap', Label('Clap, clap, clap!', 'ताली, ताली, ताली!', 'ಚಪ್ಪಾಳೆ, ಚಪ್ಪಾಳೆ!'), '👏'],
    ['jump', Label('Jump, jump, jump!', 'कूदो, कूदो, कूदो!', 'ಜಿಗಿ, ಜಿಗಿ, ಜಿಗಿ!'), '🦘'],
    ['spin', Label('Spin around!', 'गोल-गोल घूमो!', 'ಗಿರಗಿರ ತಿರುಗು!'), '🌀'],
    ['arms', Label('Fly like a bird!', 'चिड़िया की तरह उड़ो!', 'ಹಕ್ಕಿಯಂತೆ ಹಾರು!'), '🐦'],
    ['wave', Label('Wave to everyone!', 'सबको हाथ हिलाओ!', 'ಎಲ್ಲರಿಗೂ ಕೈ ಬೀಸು!'), '👋'],
    ['nose', Label('Touch your nose!', 'नाक छुओ!', 'ಮೂಗು ಮುಟ್ಟು!'), '👃']
  ]);
  for (let round = 0; round < 4; round++) {
    Sound.music('dance');
    all.forEach(a => a.do('joy', 'dance'));
    await scene.wait(2600);
    for (const q of [round * 2, round * 2 + 1]) {
      const [p, x, e] = cycle(mv, q);
      all.forEach(a => a.pose(p));
      const b = scene.prop(50, 118, 18, e, 'beat');
      scene.host(x, 'joy', null, p);
      await scene.wait(4300);
      b.remove();
      scene.spark(50, 100, 2);
    }
    Sound.music();
    all.forEach(a => a.do('wow', pickOne(['up', 'arms', 'thumb', 'think'])));
    // everyone freezes, and somebody always giggles
    scene.el.classList.add('frz');
    await scene.host(Label('Freeze!', 'जम जाओ!', 'ಅಲ್ಲಾಡಬೇಡ!'), 'wow', null, 'arms');
    await scene.wait(1500);
    const g = pickOne(all.slice(0, 4));
    Sound.sneeze();
    g.do('joy', 'shake');
    await scene.wait(700);
    scene.el.classList.remove('frz');
    all.forEach(a => a.mood('joy'));
    if (round === 1) {
      await scene.host(
        Label('Now shout your name!', 'अब अपना नाम ज़ोर से बोलो!', 'ಈಗ ನಿನ್ನ ಹೆಸರು ಜೋರಾಗಿ ಹೇಳು!'),
        'big',
        null,
        'listen'
      );
      const how = await scene.talk(Phrase('{n}!', '{n}!', '{n}!', '{n}!', '{n}!'), { need: 0.6 });
      all.forEach(a => a.do('joy', 'cheer'));
      Sound.clap();
      await scene.yay(how);
    }
  }
  scene.burst(50, 100, 0, 24);
  Sound.win();
  await scene.wait(1300);
});
