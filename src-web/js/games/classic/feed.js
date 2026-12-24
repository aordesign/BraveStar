/*
  HUNGRY ANIMALS. Each one gets the food it likes.
*/
addGame('feed', 'C', '🍽️', Label('Hungry animals', 'भूखे जानवर', 'ಹಸಿದ ಪ್ರಾಣಿಗಳು'), async (scene, turn) => {
  const F = [
    ['monkey', '🍌'],
    ['rabbit', '🥕'],
    ['mouse', '🧀'],
    ['bear', '🍯'],
    ['cat', '🐟'],
    ['lion', '🍖'],
    ['elephant', '🌿']
  ];
  const child = scene.me(20, 42, 25);
  await scene.host(
    Label(
      'I hear tummies rumbling! Who eats what?',
      'पेट गुड़गुड़ा रहे हैं! कौन क्या खाता है?',
      'ಹೊಟ್ಟೆ ಗುಡುಗುತ್ತಿದೆ! ಯಾರು ಏನು ತಿನ್ನುತ್ತಾರೆ?'
    ),
    'wow',
    null,
    'listen'
  );
  const L = shuffle(F).slice(0, 5 + Math.min(2, Math.floor(gameLevel() / 2)));
  for (let round = 0; round < L.length; round++) {
    const [an, fd] = L[round];
    const a = scene.beast(an, 126, 44, 34, cycle(['#ff4d6d', '#4f8df7', '#ffb300'], round));
    a.mood('sad');
    await a.walk(70, 44, 900);
    a.pose('slump');
    await a.say(Phrase('I am hungry!', 'मुझे भूख लगी है!', 'Mujhe bhookh lagi hai!', 'ನನಗೆ ಹಸಿವು!', 'Nanage hasivu!'));
    const op = shuffle([
      fd,
      ...shuffle([...F.map(f => f[1]).filter(f => f !== fd), '🧦', '⚽']).slice(0, gameLevel() > 2 ? 3 : 2)
    ]);
    while (true) {
      const i = await scene.pick(op.map(pictureTile), [op.indexOf(fd)], op.length > 3 ? 'four' : '');
      const f = scene.prop(child.x, 74, 14, op[i]);
      f.at(a.x, 80, 420);
      await scene.wait(460);
      f.remove();
      if (op[i] === fd) break;
      Sound.sneeze();
      a.do('wow', 'shake');
      scene.burst(a.x, 84, [op[i], '💨'], 6);
      await scene.wait(900);
      a.do('sad', 'slump');
    }
    a.do('joy', 'jump');
    Sound.good();
    scene.spark(a.x, 90, 3);
    await a.say(SPOKEN.yum);
    if (round % 2 === 0) {
      const how = await scene.talk(Phrase('You are welcome!', 'और लो ना!', 'Aur lo na!', 'ಇನ್ನೂ ತಗೋ!', 'Innoo tago!'), {
        need: 0.6
      });
      if (!round) await scene.yay(how);
    }
    a.at(a.x, 44).pose('dance');
    await scene.wait(500);
    a.walk(126, 44, 700).then(() => a.gone());
    await scene.wait(300);
  }
  Sound.win();
  scene.burst(50, 90);
  await scene.wait(900);
});
