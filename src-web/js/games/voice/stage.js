/*
  STAR ON STAGE. The child performs aloud. The audience grows with the days, from one friend to all twelve.
*/
addGame('stage', 'V', '🎤', Label('Star on stage', 'मंच के सितारे', 'ವೇದಿಕೆಯ ತಾರೆ'), async (scene, turn) => {
  scene.bg('stage');
  // a small audience first
  const n = Math.max(1, Math.min(friendsMet(), 1 + Math.ceil(me.day / 12)));
  const child = scene.me(50, 60, 32);
  const spot = make('div', { c: 'spot' });
  scene.el.insertBefore(spot, child.el);
  const aud = someClassmates(n).map((i, j) => {
    const row = j % 2;
    const a = scene.kid(i, n === 1 ? 24 : 9 + (82 / Math.max(1, n - 1)) * j, 43 - row * 5, 15);
    a.el.style.zIndex = 380 - row;
    return a;
  });
  const starry = scene.star(86, 62, 22);
  Sound.drum();
  await scene.host(
    Label(
      'Welcome to the show! The star tonight is… {n}!',
      'शो में स्वागत है! आज का सितारा है… {n}!',
      'ಪ್ರದರ್ಶನಕ್ಕೆ ಸ್ವಾಗತ! ಇವತ್ತಿನ ತಾರೆ… {n}!'
    ),
    'big',
    null,
    'arms'
  );
  aud.forEach(a => a.do('joy', 'clap'));
  Sound.clap();
  await scene.wait(900);
  for (let round = 0; round < 4; round++) {
    const [e, x, p] = cycle(STAGE_ACTS, turn * 4 + round);
    aud.forEach(a => a.do('smile', ''));
    child.do('smile', '');
    const ic = scene.prop(50, 112, 15, e, 'beat');
    await scene.host(x, 'wink', null, 'think');
    starry.do('big', 'listen');
    const how = await scene.talk(p, {
      need: 0.9 + round * 0.15 + gameLevel() * 0.1,
      on: (l, q) => {
        child.mood(l > 0.1 ? 'big' : 'smile').pose(l > 0.1 ? 'arms' : 'hold');
        spot.style.opacity = 0.35 + q * 0.6;
        if (l > 0.1) aud.forEach(a => a.mood('wow'));
      }
    });
    child.do('joy', 'jump');
    starry.do('love', 'cheer');
    aud.forEach((a, j) => a.do('joy', j % 2 ? 'cheer' : 'clap'));
    Sound.clap();
    scene.burst(50, 100, ['🌹', '💐', '⭐', '👏'], 12);
    scene.spark(50, 90, 4);
    if (!round) await scene.yay(how);
    else await scene.wait(1400);
    ic.remove();
  }
  child.do('love', 'wave');
  scene.burst(50, 110, 0, 30);
  Sound.win();
  await scene.host(
    Label('They loved you! Take a bow!', 'सबको बहुत मज़ा आया! सिर झुकाओ!', 'ಎಲ್ಲರಿಗೂ ತುಂಬಾ ಇಷ್ಟವಾಯಿತು! ನಮಸ್ಕರಿಸು!'),
    'love',
    null,
    'clap'
  );
});
