/*
  JUMP ROPE. The child asks to join in, then taps to jump over the rope.
*/
addGame('rope', 'F', '🤸', Label('Jump rope', 'रस्सी कूद', 'ಹಗ್ಗ ಜಿಗಿತ'), async (scene, turn) => {
  const [i, j] = someClassmates(2);
  const a = scene.kid(i, 10, 48, 22);
  const b = scene.kid(j, 90, 48, 22);
  const child = scene.me(50, 20, 24);
  child.at(50, 28);
  a.pose('five');
  b.pose('five');
  const svg = make('div', {
    c: 'rope',
    html: `<svg viewBox="0 0 100 80" preserveAspectRatio="none">
      <path fill="none" stroke="#ff4d6d" stroke-width="1.800" stroke-linecap="round"/>
    </svg>`
  });
  scene.el.append(svg);
  const path = svg.querySelector('path');
  let ph = 0;
  let sp = 0;
  let hgt = 0;
  let vy = 0;
  let n = 0;
  let hit = 0;
  let m2 = null;
  // the rope is one curve that swings in front of and behind the child
  const draw = () => {
    const s = Math.cos(ph);
    path.setAttribute('d', `M14 40Q50 ${40 + s * 66} 86 40`);
    svg.style.zIndex = Math.sin(ph) > 0 ? 230 : 420;
  };
  const go = scene.loop(dt => {
    ph += sp * dt;
    draw();
  });
  await scene.host(
    Label('They have a rope! Let us ask to play!', 'उनके पास रस्सी है! चलो पूछें!', 'ಅವರ ಹತ್ತಿರ ಹಗ್ಗ ಇದೆ! ಕೇಳೋಣ!'),
    'big',
    null,
    'listen'
  );
  await scene.talk(SPOKEN.play);
  a.mood('joy');
  await a.say(SPOKEN.come);
  await child.walk(50, 46, 500);
  Sound.music('fun');
  const hot = make('div', { c: 'fill hit' });
  scene.el.append(hot);
  await scene.host(
    Label('Tap to jump when the rope comes!', 'रस्सी आए तो दबाकर कूदो!', 'ಹಗ್ಗ ಬಂದಾಗ ಒತ್ತಿ ಜಿಗಿ!'),
    'joy',
    null,
    'jump'
  );
  const need = 14 + gameLevel() * 2;
  ph = Math.PI;
  sp = 2.6;
  hot.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (hgt <= 0.5) {
      vy = 78;
      Sound.tap();
    }
  });
  const cnt = make('div', { c: 'cnt' }, '0');
  scene.el.append(cnt);
  let was = 0;
  await new Promise(resolve =>
    scene.loop(dt => {
      const q = ((ph % 6.283) + 6.283) % 6.283;
      if (window.__auto && hgt <= 0.5 && q > 5.6 && q < 6) vy = 78;
      vy -= 190 * dt;
      hgt = Math.max(0, hgt + vy * dt);
      if (hgt === 0) vy = 0;
      child.at(50, 46 + hgt);
      child.do(hit > 0 ? 'wow' : 'big', hgt > 1 ? 'arms' : '');
      if (hit > 0) {
        hit -= dt;
        if (hit <= 0) {
          sp = 2.6;
          ph = Math.PI;
        }
        return;
      }
      // the rope is passing the feet now
      if (was > 5 && q < 1.2) {
        if (hgt > 2.5) {
          n++;
          cnt.textContent = n;
          cnt.classList.remove('bump');
          void cnt.offsetWidth;
          cnt.classList.add('bump');
          scene.spark(50, 90, 1);
          sp = Math.min(3.9, 2.6 + n * 0.07);
          if (n % 4 === 0) {
            a.do('joy', 'five');
            b.do('joy', 'five');
          }
          if (n >= need) {
            resolve();
            return false;
          }
        } else {
          scene.miss++;
          hit = 1.3;
          sp = 0;
          ph = 0;
          Sound.boing();
          child.do('joy', 'shake');
          a.mood('joy');
          b.mood('joy');
          scene.burst(50, 56, ['😂', '⭐'], 6);
        }
      }
      was = q;
    })
  );
  hot.remove();
  sp = 0;
  go();
  svg.remove();
  [a, b, child].forEach(z => z.do('joy', 'cheer'));
  Sound.win();
  scene.burst(50, 90, 0, 24);
  await a.say(SPOKEN.hf);
});
