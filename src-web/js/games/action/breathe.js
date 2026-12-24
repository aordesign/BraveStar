/*
  BALLOON RIDE. Slow breathing: the balloon fills on the breath in and rises on the long breath out.
*/
addGame('breathe', 'F', '🎈', Label('Balloon ride', 'ग़ुब्बारे की सैर', 'ಬಲೂನ್ ಸವಾರಿ'), async (scene, turn) => {
  scene.bg('night');
  Sound.music('calm');
  const bl = scene.prop(
    50,
    44,
    64,
    `<svg viewBox="0 0 200 270" class="hot2" style="width:1em">
      <g class="env" style="transform-origin:100px 180px">
        <path d="M100 6C36 6 10 56 18 100c6 36 44 58 60 88h44c16-30 54-52 60-88C190 56 164 6 100 6z" fill="#ff6f91"/>
        <path d="M100 6C74 6 62 56 66 100c4 36 16 58 20 88h28c4-30 16-52 20-88C138 56 126 6 100 6z" fill="#ffd166"/>
        <path d="M30 60q14-34 40-44" stroke="#fff" stroke-width="7" opacity=".5" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M80 188l6 34M120 188l-6 34" stroke="#8a5a3a" stroke-width="4"/>
      <path d="M72 220h56l-6 44H78z" fill="#b5793f"/>
      <path d="M70 218h60v9H70z" fill="#8f5a2b"/>
    </svg>`
  );
  const starry = scene.star(42, 57, 15);
  const friend = scene.kid(someClassmates(1)[0], 59, 57, 13);
  starry.z = friend.z = 299;
  starry.at(42, 57);
  friend.at(59, 57);
  bl.style.zIndex = 300;
  const env = bl.querySelector('.env');
  await scene.host(
    Label(
      'Shhh. A slow balloon ride. Hand on your tummy.',
      'श्श। ग़ुब्बारे की धीमी सैर। हाथ पेट पर रखो।',
      'ಶ್. ಬಲೂನಿನ ನಿಧಾನ ಸವಾರಿ. ಕೈ ಹೊಟ್ಟೆಯ ಮೇಲೆ ಇಡು.'
    ),
    'smile',
    null,
    'hold'
  );
  const world = scene.el.querySelector('.bg');
  let y = 0;
  for (let round = 0; round < 5; round++) {
    scene.host(Label('Breathe in…', 'साँस अंदर…', 'ಉಸಿರು ಒಳಗೆ…'), 'wow');
    env.style.transition = `transform ${3 / speed()}s ease-in-out`;
    env.style.transform = 'scale(1.180)';
    await scene.wait(3200);
    scene.host(Label('And blow slowly…', 'अब धीरे-धीरे फूँको…', 'ಈಗ ನಿಧಾನವಾಗಿ ಊದು…'), 'big');
    env.style.transition = `transform ${4.2 / speed()}s ease-in-out`;
    env.style.transform = 'scale(1)';
    y += 5;
    [bl, starry, friend].forEach((a, i) => (i ? a.at(a.x, a.y + 5, 4200 / speed()) : a.at(a.x, a.y + 5, 4200)));
    world.style.transition = `transform ${4.2 / speed()}s ease-in-out`;
    world.style.transform = `translateY(${round * 9 + 9}%)`;
    scene.spark(random(20, 80), 120, 1);
    await scene.wait(4400);
  }
  Sound.twinkle();
  starry.do('love', 'wave');
  friend.do('joy', 'wave');
  scene.burst(50, 120, ['⭐', '🌟'], 16);
  await scene.host(
    Label(
      'We touched the moon! My tummy is calm now.',
      'हम चाँद तक पहुँच गए! अब मन शांत है।',
      'ನಾವು ಚಂದ್ರನನ್ನು ಮುಟ್ಟಿದೆವು! ಈಗ ಮನಸ್ಸು ಶಾಂತ.'
    ),
    'love'
  );
});
