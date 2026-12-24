/*
  COPY STARRY. Starry shows moves; the child taps them in the same order, one more each time.
*/
addGame('says', 'F', '🎯', Label('Copy Starry', 'स्टारी की नक़ल', 'ಸ್ಟಾರಿಯಂತೆ ಮಾಡು'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const ps = ['clap', 'up', 'jump', 'arms', 'nose', 'spin'];
  const starry = scene.star(50, 62, 46);
  const friends = someClassmates(2).map((i, j) => scene.kid(i, j ? 87 : 13, 66, 20));
  const use = shuffle(ps).slice(0, 4);
  await scene.host(
    Label(
      'Watch my moves! Then tap them. And do them too!',
      'मेरे करतब देखो! फिर दबाओ। और ख़ुद भी करो!',
      'ನನ್ನ ಚಲನೆ ನೋಡು! ಆಮೇಲೆ ಒತ್ತು. ನೀನೂ ಮಾಡು!'
    ),
    'joy',
    null,
    'dance'
  );
  const mini = p => make('div', { c: 'ch star mini', 'data-m': 'joy', 'data-p': p, html: drawStarry() });
  let seq = [];
  const rounds = 5 + Math.floor(gameLevel() / 4);
  for (let round = 1; round <= rounds; round++) {
    seq.push(pickOne(use.filter(p => p !== seq[seq.length - 1])));
    let ok = false;
    // after a slip Starry laughs at himself and shows the moves again
    while (!ok) {
      await scene.wait(400);
      for (const p of seq) {
        starry.do('joy', p);
        Sound.ding(use.indexOf(p) * 2);
        await scene.wait(1150);
        starry.do('smile', '');
        await scene.wait(260);
      }
      ok = true;
      for (let i = 0; i < seq.length; i++) {
        const j = await scene.pick(use.map(mini), [use.indexOf(seq[i])], 'four');
        const p = use[j];
        Sound.ding(j * 2);
        starry.do('joy', p);
        friends.forEach(f => f.do('joy', p === 'nose' ? 'nose' : p));
        await scene.wait(550);
        starry.pose('');
        friends.forEach(f => f.do('smile', ''));
        if (p !== seq[i]) {
          ok = false;
          Sound.boing();
          starry.do('wink', 'shake');
          await scene.host(
            Label('Hee hee, silly me! Watch again!', 'ही ही! फिर से देखो!', 'ಹಿ ಹಿ! ಮತ್ತೆ ನೋಡು!'),
            'wink',
            null,
            'nose'
          );
          starry.do('smile', '');
          break;
        }
      }
    }
    scene.spark(50, 90, round + 1);
    Sound.good();
    starry.do('big', 'cheer');
    await scene.wait(700);
    starry.do('smile', '');
  }
  starry.do('love', 'dance');
  Sound.win();
  scene.burst(50, 100, 0, 24);
  await scene.host(Label('You copy just like a mirror!', 'बिल्कुल आईने की तरह!', 'ಥೇಟ್ ಕನ್ನಡಿಯಂತೆ!'), 'love', null, 'clap');
});
