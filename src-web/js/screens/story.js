/*
  THE STORY at the start of a day: arrival, a new chapter, a new friend or teacher, and Starry's worry.

  The child is always the one who helps. The game never says that the child is shy or afraid.
*/
// day 1 brings Starry; every tenth day opens a chapter; other days begin with a small joke
async function playStory(day) {
  const q = (day - 1) % 10;
  const ch = chapterOf(day);
  const chapter = CHAPTERS[ch];
  const scene = await startStoryScene(chapter.p);
  const starry = scene.star(q ? 68 : 50, day === 1 ? 180 : 44, 40);
  const child = scene.me(q ? 27 : 122, 46, 27);
  scene.face = starry.el;
  let held = false;
  if (day === 1) {
    child.at(-20, 46);
    starry.do('wow', 'arms');
    Sound.whoosh();
    starry.at(56, 44, 900 / speed());
    await scene.wait(900);
    Sound.boing();
    scene.burst(56, 50, ['⭐', '💫'], 16);
    starry.do('wow', 'shake');
    await scene.wait(900);
    await child.walk(24, 46, 1100);
    child.do('wow', '');
    starry.do('shy', 'wave');
    await scene.wait(300);
    starry.at(68, 44, 300 / speed());
    await scene.host(STORY.name, 'big', null, 'wave');
    child.do('big', '');
    child.el.classList.add('talk');
    const how = await scene.talk(IAM, { need: 0.5 });
    child.el.classList.remove('talk');
    child.do('joy', 'wave');
    scene.said = null;
    await scene.host(STORY.nice, 'love', null, how === 'help' ? 'clap' : 'jump');
    await scene.host(STORY.fell, 'shy', null, 'arms');
    const i = await askChild(scene, STORY.come, null, [
      { e: '🤝', t: HELPS[0].t },
      { e: '👍', t: STORY.yes }
    ]);
    if (i === 0) {
      await walkTogether(scene, child, starry);
      held = true;
    } else {
      child.do('joy', 'thumb');
      starry.do('joy', 'jump');
      Sound.good();
      await scene.wait(700);
    }
    await scene.host(STORY.yes1, 'joy', null, held ? 'handL' : 'cheer');
  }
  if (!q) {
    if (day === 1 && held) {
      holdHands(child, starry, 1);
    }
    const b = make('div', { c: 'chap' }, emoji(chapter.ic), make('b', {}, wordFor(chapter.t)));
    scene.el.append(b);
    Sound.win();
    await scene.wait(1900);
    b.remove();
    if (day > 1) {
      await scene.host(chapter.s[0], 'big', null, 'wave');
      child.walk(26, 46, 900);
      starry.at(68, 44, 500 / speed());
      await scene.host(chapter.s[1], 'joy', null, 'cheer');
      child.do('big', 'wave');
      await scene.wait(300);
    }
  } else {
    const g = (day * 7 + ch) % 9;
    child.do('big', 'wave');
    if (g === 2) {
      starry.at(68, 4).hide();
      await scene.wait(500);
      starry.show();
      starry.at(68, 44, 250 / speed());
      Sound.boing();
    }
    let bird;
    if (g === 4) bird = scene.prop(68, 90, 12, '🐦', 'beat');
    await scene.host(
      HELLO[g],
      ['big', 'joy', 'wink', 'think', 'joy', 'big', 'wow', 'big', 'joy'][g],
      null,
      ['wave', 'cheer', 'arms', 'think', '', 'thumb', 'nose', 'five', 'dance'][g]
    );
    if (g === 5) {
      starry.do('joy', 'spin');
      Sound.boing();
      await scene.wait(1200);
    }
    if (g === 6) {
      Sound.sneeze();
      starry.do('wow', 'jump');
      scene.burst(68, 80, ['⭐', '✨', '💫'], 26);
      child.do('joy', 'shake');
      await scene.wait(1100);
    }
    if (g === 7) {
      child.pose('five');
      Sound.clap();
      scene.burst(48, 80, ['⭐', '🖐️'], 10);
      await scene.wait(900);
    }
    if (bird) {
      Sound.swish();
      bird.at(130, 150, 700);
      starry.do('wow', 'wave');
      await scene.wait(700);
    }
  }
  const ti = TEACHERS.findIndex(T => T.d === day);
  const fi = FRIEND_DAY.indexOf(day);
  const sm = day === 1 ? 0 : FRIEND_DAY.findIndex((f, i) => i && f - 2 === day);
  if (ti >= 0) await meetTeacher(scene, child, starry, ti);
  if (sm >= 0) await smileAtNewcomer(scene, child, starry, sm);
  if (fi >= 0) await meetFriend(scene, child, starry, fi, day);
  if (day > 1) await playWorry(scene, child, starry, day);
  else if (held) await walkAway(scene, child, starry);
  else {
    Sound.good();
    [child, starry].forEach(a => a.do('joy', 'jump'));
    await scene.wait(800);
  }
}
const starryHides = (c, child, starry, back) => {
  child.at(back ? 27 : 32, 46, 450 / speed());
  starry.at(back ? 68 : 9, back ? 44 : 50, 450 / speed());
}; // Starry goes behind the child, or comes out again
// Starry hides behind the child, who says good morning first
async function meetTeacher(scene, child, starry, i) {
  const teacher = scene.adult(i, 128, 48, 31);
  const tg = teacher.el.querySelector('.tag');
  if (tg) tg.style.opacity = 0;
  teacher.do('smile', '');
  teacher.walk(76, 48, 1300);
  starryHides(scene, child, starry);
  starry.do('shy', 'slump');
  await scene.wait(1200);
  if ((i && teacherDay(i) < 60) || !i) await scene.host(STORY.grown, 'shy', null, 'slump');
  child.do('big', 'wave');
  await scene.talk(GOOD_MORNING, { o: { T: teacherTitle(i) }, need: 0.6 });
  teacher.do('joy', 'wave');
  if (tg) tg.style.opacity = 1;
  Sound.good();
  await teacher.say(TEACHER_INTRO, { f: teacher.name });
  await teacher.say(TEACHERS[i].g);
  starry.do('wow', '');
  starryHides(scene, child, starry, 1);
  starry.at(46, 40, 450 / speed());
  teacher.do('big', 'clap');
  await scene.host(STORY.kindt, 'love', { f: teacher.name }, 'jump');
  teacher.do('joy', 'wave');
  await scene.wait(400);
  await teacher.walk(130, 48, 1000);
  teacher.gone();
  starry.at(68, 44, 400 / speed());
}
const teacherDay = i => TEACHERS[i].d;
// two days before a new friend: only a smile or a wave
async function smileAtNewcomer(scene, child, starry, i) {
  const a = scene.kid(i, 122, 82, 20);
  a.do('shy', '');
  await a.walk(84, 82, 1200);
  a.do('shy', 'nose');
  const j = await askChild(scene, STORY.smile, null, [
    { e: '😊', t: WORDS.smile },
    { e: '👋', t: WORDS.wave }
  ]);
  child.do('joy', j ? 'wave' : '');
  starry.do('joy', j ? 'wave' : '');
  await scene.wait(700);
  a.do('joy', 'wave');
  Sound.twinkle();
  scene.burst(84, 112, ['💛', '✨'], 8);
  await scene.host(STORY.smiled, 'love', null, 'cheer');
  await a.walk(124, 82, 900);
  a.gone();
}
// at first the child goes first, later both together, and in the end Starry dares to go first
async function meetFriend(scene, child, starry, i, day) {
  const a = scene.kid(i, 124, 48, 26);
  const tg = a.el.querySelector('.tag');
  const late = day >= 77;
  const both = day >= 40 && !late;
  if (tg) tg.style.opacity = 0;
  a.do('shy', '');
  a.walk(79, 48, 1200);
  if (!late && !both) starryHides(scene, child, starry);
  else {
    child.at(24, 46, 400 / speed());
    starry.at(50, 40, 400 / speed());
  }
  await scene.wait(900);
  await scene.host(
    late ? STORY.meet3 : both ? STORY.meet2 : STORY.meet1,
    late ? 'big' : 'shy',
    null,
    late ? 'thumb' : both ? 'think' : 'slump'
  );
  if (late) {
    starry.do('big', 'wave');
    await starry.say(SPOKEN.hi, { f: STARRY });
  }
  child.do('big', 'wave');
  await scene.talk(IAM, { need: 0.6 });
  if (both) {
    starry.do('joy', 'wave');
    await starry.say(SPOKEN.hi, { f: STARRY });
  }
  a.do('joy', 'wave');
  if (tg) tg.style.opacity = 1;
  Sound.good();
  await a.say(SPOKEN.hi, { f: a.name });
  scene.prop(79, 92, 11, CAST[i].k, 'beat');
  await a.say(SPOKEN.like, { w: CAST[i].like });
  if (!late && !both) {
    starry.at(50, 40, 450 / speed());
    child.at(24, 46, 450 / speed());
    starry.do('big', 'wave');
    await starry.say(SPOKEN.hi, { f: STARRY });
  }
  await scene.host(STORY.newf, 'love', { f: a.name }, 'jump');
  [child, a].forEach(z => z.do('joy', 'jump'));
  scene.burst(50, 100, 0, 26);
  Sound.win();
  await scene.wait(1100);
  scene.el.querySelectorAll('.prop').forEach(p => p.remove());
  await a.walk(126, 48, 800);
  a.gone();
  child.at(27, 46, 300 / speed());
  starry.at(68, 44, 300 / speed());
}
// the day's worry. For most of the story it is Starry's; near the end Starry and the child help a new classmate together
const worryOf = d => FEARS[(d - 2) % FEARS.length];
async function playWorry(scene, child, starry, day) {
  const F = worryOf(day);
  const kid = day > 110 && day % 2 ? scene.kid(11, 122, 46, 25) : null;
  let who = starry;
  child.do('smile', '');
  scene.el.append(make('div', { c: 'thk' }, emoji(F.e)));
  const th = scene.el.lastChild;
  let i;
  if (kid) {
    who = kid;
    starry.at(50, 42, 400 / speed());
    await kid.walk(80, 46, 900);
    kid.do('sad', 'slump');
    th.style.left = 'calc(var(--u)*80)';
    await kid.say(F.f);
    await scene.host(STORY.both, 'big', { f: kid.name }, 'thumb');
    i = await askChild(scene, STORY.wedo, null, HELPS);
  } else {
    if (me.hp && day % 4 === 0) {
      const H = HELPS.find(x => x.k === me.hp);
      await scene.host(H.r, 'love', null, 'cheer');
    }
    i = await askChild(scene, STORY.what, { f: F.f }, HELPS);
  }
  const H = HELPS[i];
  th.remove();
  me.hp = H.k;
  save();
  if (H.k === 'hand') {
    if (kid) {
      child.at(56, 45, 500 / speed());
      starry.at(24, 42, 500 / speed());
      await scene.wait(500);
      holdHands(child, kid, 1);
      child.mood('joy');
      Sound.good();
      await scene.wait(700);
    } else await walkTogether(scene, child, starry);
  }
  if (H.k === 'breathe') {
    const bl = scene.prop(48, 58, 12, '🎈');
    bl.style.zIndex = 500;
    const em = bl.firstChild;
    em.style.transition = `transform ${1700 / speed()}ms ease-in-out`;
    em.style.transformOrigin = '50% 100%';
    scene.host(STORY.air, 'big');
    for (let round = 0; round < 3; round++) {
      em.style.transform = 'scale(2.200)';
      [child, who].forEach(a => a.do('big', 'arms'));
      await scene.wait(1750);
      em.style.transform = 'scale(1)';
      [child, who].forEach(a => a.do('smile', ''));
      await scene.wait(1750);
    }
    bl.remove();
  }
  if (H.k === 'words') {
    me.hw = (me.hw + 1) % BRAVE.length;
    child.el.classList.add('talk');
    const w = kid ? BRAVE[[0, 2, 3, 4][day % 4]] : BRAVE[me.hw];
    await scene.talk(w, { need: 0.6 });
    child.el.classList.remove('talk');
    child.do('joy', 'thumb');
  }
  scene.said = null;
  Sound.good();
  if (kid) {
    kid.do('joy', H.k === 'hand' ? 'handL' : 'cheer');
    await kid.say(BETTER);
    await scene.host(STORY.glad, 'love', { f: kid.name }, 'jump');
    await scene.wait(300);
  } else {
    await scene.host(H.a, 'love', null, H.k === 'hand' ? 'handL' : 'cheer');
    if (H.k === 'hand') await walkAway(scene, child, starry);
    else {
      [child, starry].forEach(a => a.do('joy', 'jump'));
      await scene.wait(800);
    }
  }
}
