/*
  ONE DAY: the story, four games, a rest, four games, a sticker, and something new for the world.
*/
/* ===================== one day = the story, four games, a rest, four games, a sticker and something new for the world ===================== */
// me.step remembers how many games are done, so a day can be continued later
async function playDay(day) {
  pageName = 'day';
  onBack = goHome;
  if (settings.mic) {
    const ok = await Mic.start();
    if (!ok && !(window.AndroidMic && AndroidMic.asking && AndroidMic.asking())) {
      settings.mic = false;
      saveSettings();
    }
  }
  const games = PLAN[day - 1];
  let from = clamp(me.step || 0, 0, 8);
  if (!from) await playStory(day);
  for (let i = from; i < 8; i++) {
    const [id, k] = games[i];
    if ((await runGame(id, k, chapterOf(day), i)) == null) return;
    me.step = i + 1;
    save();
    if (i === 3) await takeBreak(day);
  }
  await giveReward(day);
}
async function takeBreak(day) {
  const scene = await startStoryScene('park', 'calm');
  const starry = scene.star(68, 46, 40);
  const child = scene.me(28, 48, 27);
  scene.face = starry.el;
  const w1 = scene.prop(41, 62, 10, '🥤');
  const w2 = scene.prop(52, 60, 10, '🥤');
  [w1, w2].forEach(w => {
    w.style.zIndex = 420;
  });
  child.do('joy', 'hold');
  starry.do('joy', 'hold');
  await scene.host(STORY.brk, 'joy', null, 'hold');
  scene.hn++;
  return new Promise(r => {
    const row = make(
      'div',
      { c: 'opts two' },
      make(
        'button',
        {
          on: () => {
            Sound.tap();
            goHome();
          }
        },
        emoji('🏠', 'oe'),
        make('b', {}, wordFor('rest'))
      ),
      make(
        'button',
        {
          'data-go': 1,
          on: () => {
            Sound.good();
            r();
          }
        },
        emoji('▶️', 'oe'),
        make('b', {}, wordFor('cont'))
      )
    );
    scene.el.append(row);
  });
}
// which encouraging line follows today's sticker
function nextStickerLine(day) {
  if (day === 120) return BOOK_FULL;
  const left = 10 - (day % 10);
  if (left === 1) return PRESENT_NEXT;
  if (left <= 3) return PRESENT_SOON;
  return me.st.length > 1 ? cycle(NEXT_STICKER, day) : NEXT_STICKER[day % 5];
}
// two earlier stickers, today's, and a question mark for the next one
function stickerStrip(day) {
  const places = [day - 2, day - 1, day]
    .filter(d => d > 0)
    .map(d => make('i', { c: d === day ? 'new' : '' }, emoji(STICKERS[d - 1])));
  if (day < 120) places.push(make('i', { c: 'next' }, '?'));
  return make('div', { c: 'strip' }, places);
}
async function giveReward(day) {
  const fin = day % 10 === 0;
  const chapter = CHAPTERS[chapterOf(day)];
  const scene = await startStoryScene(fin ? 'stage' : chapter.p, 'big');
  currentGame = null;
  const friends = someClassmates(Math.min(4, friendsMet()))
    .filter(hasMet)
    .map((i, j) => scene.kid(i, [11, 89, 30, 70][j], [76, 76, 88, 88][j], 18).do('joy', j % 2 ? 'clap' : 'cheer'));
  const starry = scene.star(68, 44, 36).do('love', 'cheer');
  const child = scene.me(28, 46, 28).do('joy', 'jump');
  scene.face = starry.el;
  scene.burst(50, 120, 0, 34);
  Sound.win();
  if (day > 1 && !(day > 110 && day % 2)) await scene.host(worryOf(day).ok, 'joy', null, 'cheer');
  await scene.host(STORY.because, 'love', null, 'clap');
  child.do('joy', 'dance');
  const g = scene.prop(50, 60, 34, '🎁', 'gift');
  g.style.zIndex = 600;
  await new Promise(r =>
    scene.tapOn(g, () => {
      if (g.o) return;
      g.o = 1;
      Sound.drum();
      g.classList.add('open');
      setTimeout(r, 800 / speed());
    })
  );
  if (!scene.alive) return;
  g.remove();
  const st = make('div', { c: 'bigst' }, emoji(STICKERS[day - 1]));
  scene.el.append(st);
  scene.burst(50, 90, 0, 34);
  Sound.good();
  child.do('wow', 'arms');
  // both step aside, so the sticker does not hide them
  child.at(15, 46, 300 / speed());
  starry.at(85, 44, 300 / speed());
  if (!me.st.includes(day)) me.st.push(day);
  // saved here, before the celebration, so closing the app now loses nothing
  me.day = day + 1;
  me.step = 0;
  me.last = today();
  me.pc = { d: today(), s: 0 };
  if (fin && !me.accs.includes(chapter.acc)) me.accs.push(chapter.acc);
  save();
  scene.hn++;
  scene.txt.style.visibility = 'hidden';
  await scene.speak({ text: uiText(WORDS.newst), lang: uiLang(), pitch: 1.6 });
  await scene.wait(400);
  // the new sticker in its row of the book, with the next place still a secret
  const strip = stickerStrip(day);
  scene.el.append(strip);
  Sound.twinkle();
  starry.do('love', 'jump');
  await scene.host(
    nextStickerLine(day),
    'love',
    { a: String(day % 10 >= 7 ? 10 - (day % 10) : me.st.length) },
    'cheer'
  );
  await scene.wait(500);
  strip.remove();
  st.classList.add('away');
  await scene.wait(500);
  st.remove();
  child.at(28, 46, 300 / speed());
  starry.at(68, 44, 300 / speed());
  // the end of a chapter: Starry gets something new to wear
  if (fin) {
    starry.do('wow', 'spin');
    Sound.twinkle();
    await scene.wait(900);
    me.acc = chapter.acc;
    save();
    starry.el.innerHTML = drawStarry(me.acc);
    scene.burst(68, 80, ['✨', '⭐'], 24);
    await scene.host(ACCESSORY_LINES[0], 'love', null, 'cheer');
    await scene.host(ACCESSORY_LINES[1], 'joy', null, 'spin');
    if (day === 120) {
      Sound.win();
      scene.burst(50, 120, 0, 60);
      await scene.host(ENDING_LINES[0], 'love', null, 'cheer');
      await scene.host(ENDING_LINES[1], 'love', null, 'wave');
    }
  }
  child.do('big', 'wave');
  friends.forEach(a => a.do('big', 'wave'));
  await scene.host(cycle(BYE, day), 'big', null, 'wave');
  Mic.stop();
  showHome(true);
}
