/*
  MAKING WORDS from letters or syllables, in the right order.
*/
/* spelling: join the pieces of a word in order */
TOPICS.spell = { ic: '✏️', t: Label('Making words', 'शब्द बनाना', 'ಪದ ಕಟ್ಟುವುದು'), day: 28, by: 6 };
addGame('spell', 'L', '✏️', Label('Word builder', 'शब्द बनाओ', 'ಪದ ಕಟ್ಟು'), async (scene, turn) => {
  const board = setUpBoard(scene, 6);
  await starSays(
    scene,
    board,
    Label('The letters got all mixed up. Put them back!', 'अक्षर उलझ गए हैं। इन्हें ठीक करो!', 'ಅಕ್ಷರಗಳು ಕಲಸಿಹೋಗಿವೆ. ಸರಿಮಾಡು!'),
    null,
    'shy',
    'think'
  );
  const all = WORD_PIECES[me.sp];
  // words get longer with the levels
  const mx =
    me.sp === 'en' ? 3 + Math.min(2, Math.floor(gameLevel() / 2)) : 2 + Math.min(2, Math.floor(gameLevel() / 2));
  const B = shuffle(all.filter(w => w[0].length <= mx)).slice(0, 5);
  for (let round = 0; round < B.length; round++) {
    const [w, e] = B[round];
    const ex = pickOne(all.flatMap(q => q[0]).filter(x => !w.includes(x)));
    const sl = w.map(() => make('i', {}));
    board.b.replaceChildren(emoji(e, 'bp sm'), make('div', { c: 'spl' }, sl));
    const join = w.join('');
    const nice = me.sp === 'en' ? join.toLowerCase() : join;
    await starSays(
      scene,
      board,
      Label('Can you build this word?', 'क्या यह शब्द बना सकते हो?', 'ಈ ಪದ ಕಟ್ಟುತ್ತೀಯಾ?'),
      null,
      'think',
      'think'
    );
    await scene.speak({ text: nice, lang: me.sp, pitch: 1.4 });
    let bad = 0;
    let left = shuffle(gameLevel() > 1 ? [...w, ex] : w);
    for (let i = 0; i < w.length;) {
      const j = await scene.pick(
        left.map(numberTile),
        left.map((x, q) => (x === w[i] ? q : -1)).filter(q => q >= 0),
        left.length > 3 ? 'four' : ''
      );
      if (left[j] === w[i]) {
        sl[i].textContent = w[i];
        sl[i].className = 'in';
        Sound.ding(i * 2);
        left.splice(j, 1);
        i++;
      } else {
        bad++;
        Sound.boing();
        board.s.do('wink', 'nose');
      }
    }
    recordResult('spell', bad);
    scene.spark(50, 100, 2);
    board.m.do('joy', 'jump');
    Sound.good();
    await scene.speak({ text: nice, lang: me.sp, pitch: 1.4 });
    if (round % 2) {
      scene.txt.classList.add('fade');
      await scene.talk(SAY_IT, { o: { w: nice }, need: 0.5 });
    }
    await starSays(scene, board, cycle(TEACHING_LINES.right, round + turn), null, 'love', 'cheer');
    board.m.do('smile', '');
  }
  save();
  Sound.win();
  scene.burst(50, 90);
  await scene.wait(1100);
});
