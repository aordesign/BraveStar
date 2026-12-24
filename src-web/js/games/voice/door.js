/*
  MAGIC DOORS. A door opens when it hears the magic words. Behind it is always a nice surprise.
*/
addGame('door', 'V', '🚪', Label('Magic doors', 'जादुई दरवाज़े', 'ಮಾಯಾ ಬಾಗಿಲು'), async (scene, turn) => {
  const col = ['#e4574f', '#4f8df7', '#22a06b', '#8e5bd0', '#f2a20c', '#e0458f'];
  const pic = ['🦊', '🐸', '👑', '🌙', '🍄', '🎪'];
  const sur = shuffle(['elephant', 'friends', 'teacher', 'rabbit', 'lion', 'starry', 'monkey', 'rain']);
  const child = scene.me(20, 38, 26);
  await scene.host(
    Label(
      'Magic doors! They open when they hear a voice!',
      'जादुई दरवाज़े! आवाज़ सुनते ही खुलते हैं!',
      'ಮಾಯಾ ಬಾಗಿಲುಗಳು! ಧ್ವನಿ ಕೇಳಿದರೆ ತೆರೆಯುತ್ತವೆ!'
    ),
    'wow',
    null,
    'arms'
  );
  for (let round = 0; round < 5; round++) {
    const q = (turn + round) % 6;
    const C = col[q];
    const d = scene.prop(
      58,
      50,
      56,
      `<svg viewBox="0 0 200 260" class="door" style="width:1em">
      <path d="M8 260V96a92 92 0 0 1 184 0v164z" fill="#6b4a2b"/>
      <path d="M24 260V98a76 76 0 0 1 152 0v162z" fill="#2a1a4a"/>
      <g class="lite">
        <path d="M24 260V98a76 76 0 0 1 152 0v162z" fill="#fff3b0"/>
      </g>
      <g class="leafd" style="transform-origin:24px 130px"><path d="M24 260V98a76 76 0 0 1 152 0v162z" fill="${C}"/><path d="M40 150h52v96H40zM108 150h52v96h-52z" fill="${shade(C, 0.84)}"/>
        <text x="100" y="120" font-size="58" text-anchor="middle" class="emo">${pic[q]}</text>
        <circle cx="160" cy="176" r="8" fill="#ffd54f"/>
      </g>
    </svg>`
    );
    d.style.zIndex = 240;
    await scene.wait(300);
    Sound.knock();
    child.pose('five');
    const dr = d.querySelector('.door');
    const how = await scene.talk(cycle(DOOR_WORDS, turn + round), {
      on: (l, p) => {
        dr.style.setProperty('--sh', l > 0.1 ? 1 : 0);
        dr.classList.toggle('shk', l > 0.1);
        dr.style.setProperty('--li', p);
      }
    });
    dr.classList.remove('shk');
    child.pose('');
    dr.classList.add('opn');
    Sound.creak();
    await scene.wait(450);
    const g = cycle(sur, round);
    let a;
    if (g === 'rain') {
      Sound.boing();
      scene.burst(58, 90, ['🍌', '🍩', '🎈', '🧦', '🍕'], 34);
      child.do('wow', 'arms');
    } else {
      a =
        g === 'friends'
          ? scene.kid(someClassmates(1)[0], 58, 54, 26)
          : g === 'teacher'
            ? scene.adult('t', 58, 54, 30)
            : g === 'starry'
              ? scene.star(58, 54, 32)
              : scene.beast(g, 58, 54, 30);
      a.el.style.zIndex = 250;
      a.at(64, 40, 450 / speed()).do('joy', pickOne(['dance', 'cheer', 'jump']));
      g === 'lion' ? Sound.roar() : Sound.boing();
      child.do('joy', 'jump');
      scene.burst(60, 90);
    }
    scene.spark(60, 90, 4);
    if (a) await a.say(pickOne([SPOKEN.hin, SPOKEN.boo, SPOKEN.hf]));
    else await scene.wait(1500);
    if (!round) await scene.yay(how);
    if (a) a.at(130, 40, 500 / speed());
    d.at(150, 50, 450);
    await scene.wait(480);
    d.remove();
    if (a) a.gone();
    child.do('smile', '');
  }
  Sound.win();
  await scene.wait(500);
});
