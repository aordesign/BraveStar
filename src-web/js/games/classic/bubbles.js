/*
  BUBBLE POP. Numbered bubbles float about and are popped in order.
*/
addGame('bubbles', 'C', '🫧', Label('Bubble pop', 'बुलबुले फोड़ो', 'ಗುಳ್ಳೆ ಒಡೆ'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const starry = scene.star(50, 2, 30);
  const level = gameLevel();
  const sets = 3;
  await scene.host(
    Label('Pop the bubbles in order: 1, 2, 3!', 'बुलबुले क्रम से फोड़ो: 1, 2, 3!', 'ಗುಳ್ಳೆಗಳನ್ನು ಕ್ರಮವಾಗಿ ಒಡೆ: 1, 2, 3!'),
    'big'
  );
  Sound.music('fun');
  for (let round = 0; round < sets; round++) {
    const n = Math.min(14, 6 + round + level);
    const step = level > 3 && round === 2 ? pickOne([2, 5, 10]) : 1;
    const seq = Array.from({ length: n }, (_, i) => (i + 1) * step);
    let nx = 0;
    const bs = seq.map((v, i) => {
      const b = make('div', { c: 'bub1', style: `--h:${(i * 47) % 360}` }, String(v));
      // a lower number lies on top, so the next bubble is never hidden
      b.style.zIndex = 340 - i;
      scene.el.append(b);
      return {
        b,
        v,
        x: random(12, 88),
        y: random(36, fitStage.H - 50),
        vx: random(-7, 7),
        vy: random(4, 10),
        on: true
      };
    });
    const pos = o => {
      o.b.style.transform = `translate(calc(var(--u)*${o.x} - 50%),calc(var(--u)*${-o.y} + 50%))`;
    };
    bs.forEach(pos);
    await new Promise(resolve => {
      const upd = () =>
        bs.forEach(o => {
          if (o.on && o.v === seq[nx]) o.b.dataset.go = 1;
          else delete o.b.dataset.go;
        });
      upd();
      bs.forEach(o =>
        o.b.addEventListener('pointerdown', e => {
          e.preventDefault();
          if (!o.on) return;
          if (o.v === seq[nx]) {
            o.on = false;
            Sound.pop();
            o.b.classList.add('pp1x');
            setTimeout(() => o.b.remove(), 220 / speed());
            Voice.say({ text: String(o.v), lang: me.sp, pitch: 1.4 });
            scene.spark(o.x, o.y, 1);
            starry.do('joy', nx % 2 ? 'cheer' : 'clap');
            nx++;
            upd();
            if (nx >= n) resolve();
          } else {
            scene.miss++;
            Sound.boing();
            o.b.classList.remove('wob');
            void o.b.offsetWidth;
            o.b.classList.add('wob');
          }
        })
      );
      scene.loop(dt => {
        if (nx >= n) return false;
        bs.forEach(o => {
          if (!o.on) return;
          o.x += o.vx * dt;
          o.y += o.vy * dt;
          if (o.x < 10 || o.x > 90) o.vx *= -1;
          o.x = clamp(o.x, 10, 90);
          if (o.y > fitStage.H - 44) {
            o.vy = -Math.abs(o.vy);
          }
          if (o.y < 34) o.vy = Math.abs(o.vy);
          pos(o);
        });
      });
    });
    scene.burst(50, 90, ['🫧', '⭐'], 14);
    Sound.good();
    if (round < sets - 1) await scene.host(cycle(CHEER, round + turn), 'joy');
  }
  Sound.win();
  await scene.wait(800);
});
