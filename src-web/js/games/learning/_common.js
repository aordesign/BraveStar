/*
  LEARNING GAMES, in which the child teaches Starry.

  Starry asks, sometimes guesses wrongly, and is thankful for every answer. Explaining makes children surer of what
  they know. Most topics are made with addLesson(id, day, teacher, picture, title, question), where question(round)
  gives one question:
    show    what is on the board          ask, o   what Starry asks, and the words to fill in
    opts    the answers to tap            good     the right one, as a number
    guess   a wrong idea of Starry's      hint     help after two wrong taps
    tell    what the child says aloud     done     how the board looks afterwards
  question(null) gives the opening line instead.
*/
/* ===================== the child teaches Starry. cat L ===================== */
const TOPICS = {}; // id -> {ic, t, day the topic opens, teacher who brings it}
// the answer among a few numbers close to it
const numbersNear = (n, lo, hi, k) => {
  const s = new Set([n]);
  for (const d of shuffle([1, -1, 2, -2, 3, -3])) {
    if (s.size >= k) break;
    if (n + d >= lo && n + d <= hi) s.add(n + d);
  }
  while (s.size < k) s.add(randomInt(lo, hi + k));
  return shuffle([...s]);
};
const numberTile = v => make('b', { c: 'nm' }, String(v));
const pictureTile = e => emoji(e, 'oe');
const pictureWithWord = (e, w) => [emoji(e, 'oe'), make('b', {}, w)];
const splitLetters = s => [...new Intl.Segmenter().segment(s)].map(q => q.segment);
const plainWord = s => ({ en: s, hi: s, kn: s });
// the scene every learning game shares: Starry, the child, a friendly grown-up and a board
function setUpBoard(scene, by) {
  scene.el.classList.add('solo');
  const starry = scene.star(22, 44, 34);
  const child = scene.me(53, 44, 23);
  const b = make('div', { c: 'lcard' });
  if (by != null && hasMetTeacher(by)) scene.adult(by, 84, 44, 21).do('big', 'hold');
  else {
    const friend = scene.kid(someClassmates(1)[0], 84, 44, 21);
    friend.do('smile', '');
  }
  scene.el.append(b);
  return { s: starry, m: child, b };
}
// Starry stands in the scene here, so he speaks for himself instead of from the corner
async function starSays(scene, board, x, o, mo, p) {
  board.s.do(mo || 'big', p || '');
  board.s.el.classList.add('talk');
  scene.txt.classList.remove('fade', 'pop');
  scene.txt.style.visibility = '';
  scene.hn = (scene.hn || 0) + 1;
  const w = uiText(x, o);
  scene.txt.replaceChildren(w.charAt(0).toUpperCase() + w.slice(1));
  void scene.txt.offsetWidth;
  scene.txt.classList.add('pop');
  await scene.speak({
    text: fillIn(x[uiLang()], uiLang(), inLanguage(o, uiLang()), true),
    lang: uiLang(),
    pitch: 1.6,
    rate: 0.95
  });
  board.s.el.classList.remove('talk');
}
// remembers how often a topic was answered at the first try
const recordResult = (id, miss) => {
  const L = (me.learn[id] = me.learn[id] || { n: 0, x: 0, d: 0 });
  L.n++;
  L.x += miss ? 1 : 0;
  L.d = me.day;
};
/* mk(r) gives one question: {show, ask, o, opts, good, cls, guess (a wrong idea of Starry's), tell (what the child may say aloud)} */
function addLesson(id, day, by, ic, t, mk, rounds) {
  TOPICS[id] = { ic, t, day, by };
  addGame(id, 'L', ic, t, async (scene, turn) => {
    const board = setUpBoard(scene, by);
    const st = mk(null, turn);
    if (st && st.hello) await starSays(scene, board, st.hello, null, 'shy', 'think');
    else await starSays(scene, board, TEACHING_LINES.help, null, 'shy', 'think');
    const N = rounds || 6;
    for (let round = 0; round < N; round++) {
      const q = mk(round, turn);
      board.b.replaceChildren(...[].concat(q.show));
      board.b.classList.remove('pop');
      void board.b.offsetWidth;
      board.b.classList.add('pop');
      board.m.do('think', '');
      await starSays(scene, board, q.ask, q.o, 'think', 'think');
      if (q.say) await scene.speak({ text: q.say, lang: me.sp, pitch: 1.4 });
      if (round % 2 === 0 && q.guess) {
        await starSays(scene, board, TEACHING_LINES.guess, { w: q.guess }, 'joy', 'arms');
        board.m.do('joy', 'shake');
        board.s.do('shy', 'nose');
      }
      let bad = 0;
      let ok = false;
      // a wrong tap is met kindly, and the question stays until it is solved
      while (!ok) {
        const i = await scene.pick(q.opts, [].concat(q.good), q.cls || (q.opts.length > 3 ? 'four' : ''));
        if ([].concat(q.good).includes(i)) ok = true;
        else {
          bad++;
          Sound.boing();
          board.m.do('smile', 'think');
          await starSays(scene, board, pickOne(TEACHING_LINES.no), null, 'wink', 'nose');
          if (q.hint && bad > 1) await starSays(scene, board, q.hint, q.o, 'think', 'think');
          board.s.do('think', 'think');
        }
      }
      recordResult(id, bad);
      board.m.do('joy', 'jump');
      scene.spark(50, 100, 2);
      Sound.good();
      if (q.done) q.done(board.b);
      if (q.tell && round % 3 === 1) {
        scene.txt.classList.add('fade');
        await scene.talk(q.tell, { o: q.to, need: 0.6 });
      }
      await starSays(
        scene,
        board,
        cycle(TEACHING_LINES.right, round + turn),
        null,
        pickOne(['wow', 'love', 'joy']),
        pickOne(['cheer', 'clap', 'jump'])
      );
      await scene.wait(250);
    }
    save();
    Sound.win();
    scene.burst(50, 90, 0, 26);
    board.s.do('love', 'dance');
    board.m.do('joy', 'cheer');
    await scene.wait(1300);
  });
}
const SAY_IT = Phrase('{w}!', '{w}!', '{w}!', '{w}!', '{w}!');
