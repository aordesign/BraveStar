/*
  LION AND MOUSE. A tiny voice sneaks past the cat, a giant voice moves a rock.
*/
addGame('lion', 'V', '🐭', Label('Lion and mouse', 'शेर और चूहा', 'ಸಿಂಹ ಮತ್ತು ಇಲಿ'), async (scene, turn) => {
  scene.bg(cycle(['library', 'zoo', 'garden'], turn));
  Sound.music('sneak');
  const mic = settings.mic && Mic.on;
  // without a microphone there are two buttons to hold instead: quiet and loud
  const talk2 = async (loud, p, on) => {
    if (mic || window.__auto)
      return scene.talk(p, { need: loud ? 1.1 : 1.3, on: (l, q) => on(l, q, !loud && l > 0.75) });
    let how;
    const row = make('div', { c: 'opts two' });
    const B = [
      ['🤫', 0],
      ['📢', 1]
    ].map(([e, v]) => {
      const b = make('button', {}, emoji(e, 'oe'));
      row.append(b);
      return [b, v];
    });
    scene.el.append(row);
    const who = make('div', { c: 'mine up' }, make('b', {}, speechText(p)));
    scene.el.append(who);
    let held = -1;
    let acc = 0;
    let idle = 0;
    B.forEach(([b, v]) => {
      b.onpointerdown = e => {
        e.preventDefault();
        held = v;
      };
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(x =>
        b.addEventListener(x, () => {
          if (held === v) held = -1;
        })
      );
    });
    await new Promise(r =>
      scene.loop(dt => {
        const right = held === (loud ? 1 : 0);
        if (held >= 0) idle = 0;
        else idle += dt;
        if (right) acc += dt;
        if (idle > 12) acc += dt * 0.5;
        on(held < 0 ? 0 : held ? 0.9 : 0.3, clamp(acc / 1.2, 0, 1), held === 1 && !loud);
        if (acc >= 1.2) {
          how = 'voice';
          r();
          return false;
        }
      })
    );
    row.remove();
    who.remove();
    Sound.good();
    me.voices = (me.voices || 0) + 1;
    save();
    return how;
  };
  for (let round = 0; round < 6; round++) {
    const loud = round % 2;
    if (!loud) {
      const cat = scene.beast('cat', 72, 60, 32);
      const mo = scene.beast('mouse', -14, 38, 17, '#ffb300');
      cat.do('sleep', 'nap');
      const z = scene.prop(88, 104, 8, '💤', 'zz');
      await scene.host(
        Label(
          'The cat is asleep. Tiptoe with a tiny mouse voice!',
          'बिल्ली सो रही है। चूहे जैसी धीमी आवाज़ में चलो!',
          'ಬೆಕ್ಕು ಮಲಗಿದೆ. ಇಲಿಯ ಮೆಲು ಧ್ವನಿಯಲ್ಲಿ ನಡೆ!'
        ),
        'wink',
        null,
        'nose'
      );
      let wk = 0;
      const how = await talk2(
        0,
        Phrase('Squeak, squeak…', 'चूँ चूँ…', 'Choon choon…', 'ಚುಯ್ ಚುಯ್…', 'Chui chui…'),
        (l, q, big) => {
          mo.at(-4 + q * 100, 38).pose(l > 0.05 ? 'walk' : '');
          if (big) {
            if (cat.el.dataset.m !== 'wow') {
              Sound.boing();
              cat.do('wow', '');
              mo.do('wow', '');
            }
            wk = 1;
          } else if (wk && l < 0.7) {
            wk = 0;
            cat.do('sleep', 'nap');
            mo.mood('smile');
          }
        }
      );
      mo.do('joy', 'cheer');
      scene.spark(90, 60, 3);
      if (!round) await scene.yay(how);
      mo.at(130, 38, 400 / speed());
      await scene.wait(450);
      [cat, mo].forEach(a => a.gone());
      z.remove();
    } else {
      const li = scene.beast('lion', 32, 42, 36);
      const rk = scene.prop(80, 42, 34, '🪨');
      li.do('smile', '');
      await scene.host(
        Label(
          'A big rock! Roar it away with a giant lion voice!',
          'बड़ा पत्थर! शेर की तरह दहाड़कर हटाओ!',
          'ದೊಡ್ಡ ಬಂಡೆ! ಸಿಂಹದಂತೆ ಘರ್ಜಿಸಿ ಓಡಿಸು!'
        ),
        'big',
        null,
        'arms'
      );
      await talk2(1, Phrase('ROARRR!', 'दहाड़!', 'ROARRR!', 'ಗರ್ರ್ರ್!', 'GARRR!'), (l, q) => {
        li.do(l > 0.1 ? 'big' : 'smile', l > 0.1 ? 'arms' : '');
        rk.at(80 + q * 12 + (l > 0.1 ? random(-1, 1) : 0), 42);
      });
      Sound.roar();
      rk.style.rotate = '500deg';
      rk.at(140, 60, 700);
      scene.burst(80, 60, ['💥', '⭐'], 14);
      li.do('joy', 'cheer');
      scene.spark(60, 80, 3);
      await scene.wait(1000);
      li.at(-40, 42, 500 / speed());
      await scene.wait(500);
      li.gone();
      rk.remove();
    }
  }
  Sound.win();
  await scene.host(
    Label('Tiny or giant, your voice is magic!', 'धीमी या तेज़, तुम्हारी आवाज़ जादू है!', 'ಮೆಲು ಅಥವಾ ಜೋರು, ನಿನ್ನ ಧ್ವನಿ ಮ್ಯಾಜಿಕ್!'),
    'love',
    null,
    'cheer'
  );
});
