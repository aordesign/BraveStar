/*
  FLY, STARRY, FLY! Starry rises while the child makes a sound and sinks when it is quiet.
*/
addGame('fly', 'V', '🚀', Label('Fly, Starry, fly!', 'उड़ो स्टारी, उड़ो!', 'ಹಾರು ಸ್ಟಾರಿ, ಹಾರು!'), async (scene, turn) => {
  const th = cycle(
    [
      ['park', ['🎈', '🥭', '🪁'], '🌧️'],
      ['night', ['⭐', '🌟', '✨'], '🛸'],
      ['sea', ['🐚', '🐠', '🦀'], '🐙'],
      ['space', ['🪐', '⭐', '🍩'], '☄️']
    ],
    turn
  );
  scene.bg(th[0]);
  scene.el.classList.add('solo');
  const starry = scene.star(-20, 90, 24);
  starry.do('big', 'arms');
  await scene.host(
    Label(
      'Say “aaaa” and I will fly! Stop, and I come down!',
      '“आ आ आ” बोलो तो मैं उड़ूँगा! रुको तो नीचे!',
      '“ಆ ಆ ಆ” ಎನ್ನು, ನಾನು ಹಾರುತ್ತೇನೆ! ನಿಲ್ಲಿಸಿದರೆ ಕೆಳಗೆ!'
    ),
    'joy',
    null,
    'arms'
  );
  starry.at(26, 70, 500 / speed());
  await scene.wait(500);
  const talkButton = scene.btn();
  Sound.duck(0.25);
  const top = fitStage.H - 62;
  const need = 14 + gameLevel();
  let y = 70;
  let v = 0;
  let got = 0;
  let sp = 0.4;
  let quiet = 0;
  let its = [];
  let used = 0;
  let tm = 0;
  starry.el.style.transition = '';
  await new Promise(resolve =>
    scene.loop((dt, T) => {
      tm += dt;
      const l = scene.level();
      const on = l > 0.07;
      if (on) {
        used += dt;
        quiet = 0;
      } else quiet += dt;
      // voice lifts him; after a long silence he hovers by himself, so a quiet child can go on
      const lift = on ? 92 + l * 40 : quiet > 6 ? (y < 62 ? 120 : -30) : -62;
      v = clamp(v + lift * dt, -46, 52);
      y += v * dt;
      if (y < 34) {
        y = 34;
        v = 26;
        Sound.boing();
      }
      if (y > top) {
        y = top;
        v = 0;
      }
      starry.at(26, y);
      starry.mood(on ? 'joy' : y < 45 ? 'wow' : 'big');
      starry.el.style.rotate = clamp(-v * 0.5, -18, 18) + 'deg';
      if ((sp -= dt) < 0) {
        sp = random(0.8, 1.3);
        const bad = Math.random() < 0.2;
        const e = scene.prop(112, clamp(y + random(-26, 34), 42, top + 6), bad ? 15 : 12, bad ? th[2] : pickOne(th[1]));
        its.push({ e, bad, x: 112, y: e.y });
      }
      // things fly past from right to left: treats give sparkles, the others only a sneeze
      its = its.filter(i => {
        i.x -= (25 + gameLevel()) * dt;
        i.e.at(i.x, i.y + Math.sin(T * 3 + i.y) * 2);
        if (Math.abs(i.x - 26) < 13 && Math.abs(i.y - y - 9) < 16) {
          if (i.bad) {
            Sound.sneeze();
            starry.mood('wow');
            v = -20;
            scene.burst(26, y + 10, ['💨'], 4);
          } else {
            got++;
            scene.spark(i.x, i.y, 1);
          }
          i.e.remove();
          return false;
        }
        if (i.x < -12) {
          i.e.remove();
          return false;
        }
        return true;
      });
      if (got >= need || tm > 110) {
        resolve();
        return false;
      }
    })
  );
  its.forEach(i => i.e.remove());
  scene.unbtn();
  Sound.duck(1);
  if (used > 1) {
    me.voices = (me.voices || 0) + 1;
    save();
  }
  starry.el.style.rotate = '';
  starry.at(50, 70, 600 / speed()).do('love', 'spin');
  Sound.win();
  scene.burst(50, 90, 0, 24);
  await scene.host(
    Label('Wheee! Your voice made me fly!', 'वाह! तुम्हारी आवाज़ से मैं उड़ा!', 'ವ್ಹೀ! ನಿನ್ನ ಧ್ವನಿಯಿಂದ ನಾನು ಹಾರಿದೆ!'),
    'love',
    null,
    'cheer'
  );
});
