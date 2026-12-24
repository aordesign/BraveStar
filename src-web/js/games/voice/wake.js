/*
  WAKE THEM UP! Sleepers wake when they hear a voice: the longer and louder, the more they stir.
*/
addGame('wake', 'V', '⏰', Label('Wake them up!', 'सबको जगाओ!', 'ಎಲ್ಲರನ್ನೂ ಎಬ್ಬಿಸು!'), async (scene, turn) => {
  scene.bg('night');
  // a mix of animals and classmates
  const zoo = Object.keys(ANIMALS);
  const who = [
    cycle(zoo, turn * 3),
    'kid',
    cycle(zoo, turn * 3 + 1),
    cycle(zoo, turn * 3 + 2),
    ...(gameLevel() > 3 ? ['kid'] : [])
  ];
  const friendIndex = someClassmates(1)[0];
  await scene.host(
    Label('Shh… everyone is asleep. Let us wake them up!', 'श्श… सब सो रहे हैं। चलो जगाते हैं!', 'ಶ್… ಎಲ್ಲರೂ ಮಲಗಿದ್ದಾರೆ. ಎಬ್ಬಿಸೋಣ!'),
    'wink',
    null,
    'think'
  );
  const all = [];
  for (let round = 0; round < who.length; round++) {
    const a =
      who[round] === 'kid'
        ? scene.kid(round > 1 ? someClassmates(1)[0] : friendIndex, 130, 44, 34)
        : scene.beast(who[round], 130, 44, 36, pickOne(['#ff4d6d', '#4f8df7', '#ffb300']));
    a.do('sleep', 'nap');
    a.at(50, 44, 700 / speed());
    const zz = scene.prop(70, 96, 9, '💤', 'zz');
    const pil = scene.prop(
      50,
      40,
      20,
      `<svg viewBox="0 0 200 60" style="width:4em">
      <rect x="10" y="8" width="180" height="46" rx="23" fill="#fff"/>
      <path d="M20 20q80 16 160 0" stroke="#c9d6f2" stroke-width="5" fill="none"/>
    </svg>`
    );
    pil.style.zIndex = 350;
    await scene.wait(800);
    let sn = 0;
    const s = scene.loop(dt => {
      sn -= dt;
      if (sn < 0) {
        sn = 2.4;
        if (!Voice.busy()) Sound.snore();
      }
    });
    // the sleeper reacts to the voice as it comes
    const how = await scene.talk(round === 1 ? SPOKEN.wakef : round ? SPOKEN.gm : SPOKEN.wake, {
      o: { f: a.name },
      need: 0.8 + Math.min(round, 3) * 0.2 + gameLevel() * 0.08,
      on: (l, p) => {
        a.mood(p > 0.75 ? 'wow' : p > 0.35 && l > 0.1 ? 'think' : 'sleep');
        a.pose(l > 0.1 ? 'shake' : 'nap');
        zz.style.opacity = 1 - p;
      }
    });
    s();
    zz.remove();
    a.do('wow', 'jump');
    Sound.boing();
    pil.at(pickOne([-70, 170]), 150, 600);
    scene.burst(50, 90, 0, 18);
    scene.spark(50, 90, 4);
    await scene.wait(600);
    a.do('joy', 'cheer');
    await a.say(round === 1 ? SPOKEN.hin : SPOKEN.gm);
    pil.remove();
    if (round < who.length - 1) {
      // whoever is awake moves to the side and dances
      all.push(a);
      const p = all.length - 1;
      a.w = 20;
      a.el.style.width = 'calc(var(--u)*20)';
      a.at([12, 88, 30, 70][p], [62, 62, 80, 80][p], 500 / speed());
      a.pose('dance');
      if (!round) await scene.yay(how);
    }
  }
});
