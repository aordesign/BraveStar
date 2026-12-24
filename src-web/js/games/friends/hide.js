/*
  PEEKABOO! Three classmates, a cat and a toy hide behind bushes. The child taps to find them and greets each one.
*/
addGame('hide', 'S', '👀', Label('Peekaboo!', 'छुपन-छुपाई', 'ಕಣ್ಣಾಮುಚ್ಚಾಲೆ'), async (scene, turn) => {
  const ids = someClassmates(3);
  const spots = shuffle([
    [17, 60],
    [50, 66],
    [83, 60],
    [30, 36],
    [70, 36]
  ]);
  const hid = [...ids, 'cat', 'ball'];
  const kinds = [
    ['#4fb56a', '#3f9d5d'],
    ['#ff8a5c', '#e4574f'],
    ['#6aa8ff', '#4f7fe0'],
    ['#ffc94a', '#eaa512'],
    ['#b58af0', '#8e5bd0']
  ];
  let left = 3;
  const line = [];
  const bush = (a, b) => `<svg viewBox="0 0 120 80" style="width:1em"><g fill="${b}">
      <circle cx="24" cy="54" r="24"/>
      <circle cx="96" cy="54" r="24"/>
      <circle cx="60" cy="40" r="34"/>
    </g><g fill="${a}">
    <circle cx="30" cy="50" r="19"/>
    <circle cx="90" cy="50" r="19"/>
    <circle cx="60" cy="38" r="28"/>
    </g><path d="M4 58h112v20H4z" fill="${b}"/>
    <g fill="#fff" opacity=".7">
      <circle cx="40" cy="40" r="4"/>
      <circle cx="76" cy="32" r="4"/>
      <circle cx="62" cy="54" r="4"/>
    </g>
    </svg>`;
  const box = make('div', { c: 'fill' });
  scene.el.append(box);
  let next;
  const O = spots.map(([x, y], j) => {
    const it = hid[j];
    const a =
      typeof it === 'number' ? scene.kid(it, x, y + 2, 21) : it === 'cat' ? scene.beast('cat', x, y + 2, 20) : null;
    if (a) {
      a.z = 200 - y;
      a.at(x, y - 12);
      a.el.style.zIndex = 200 - y;
      // only the top of the head shows behind the bush
      a.el.style.clipPath = 'inset(-40% -20% 62% -20%)';
    }
    const p = scene.prop(x, y - 6, 30, bush(...kinds[(j + turn) % 5]), 'bush');
    p.style.zIndex = 201 - y;
    return { x, y, a, p, it };
  });
  await scene.host(
    Label('They are hiding! Tap and find them!', 'सब छुप गए! ढूँढो और दबाओ!', 'ಎಲ್ಲರೂ ಅಡಗಿದ್ದಾರೆ! ಹುಡುಕಿ ಒತ್ತು!'),
    'think',
    null,
    'listen'
  );
  const w = scene.loop((dt, T) => {
    O.forEach((o, j) => {
      // now and then a bush wiggles, as a hint
      if (!o.open) o.p.style.rotate = Math.max(0, Math.sin(T * 2.4 + j * 1.7) - 0.75) * 26 + 'deg';
    });
  });
  let busy = false;
  await new Promise(resolve =>
    O.forEach(o =>
      scene.tapOn(o.p, async () => {
        if (busy || o.open) return;
        o.open = true;
        delete o.p.dataset.go;
        busy = true;
        o.p.style.rotate = '';
        Sound.swish();
        if (!o.a) {
          Sound.boing();
          const b = scene.prop(o.x, o.y + 10, 13, pickOne(['⚽', '🐸', '🎈', '🦋']));
          b.style.zIndex = 260;
          b.at(o.x, o.y + 26, 300);
          await scene.wait(500);
          b.at(pickOne([-20, 120]), 120, 700);
          busy = false;
          return;
        }
        o.a.el.style.clipPath = '';
        o.a.at(o.x, o.y + 12, 260 / speed()).do('joy', 'cheer');
        o.a.el.style.zIndex = 260;
        if (o.it === 'cat') {
          Sound.boing();
          await o.a.say(SPOKEN.boo);
          o.a.at(o.x, o.y - 12, 300 / speed());
          busy = false;
          return;
        }
        await o.a.say(pickOne([SPOKEN.boo, SPOKEN.found]));
        scene.spark(o.x, o.y + 30, 3);
        const how = await scene.talk(SPOKEN.hif, { o: { f: o.a.name } });
        o.a.do('big', 'wave');
        await o.a.say(SPOKEN.hin);
        o.a.at(18 + line.length * 32, 84, 500 / speed());
        o.a.pose('dance');
        line.push(o.a);
        if (line.length === 1) await scene.yay(how);
        busy = false;
        if (!--left) resolve();
      })
    )
  );
  w();
  line.forEach(a => a.do('joy', 'cheer'));
  scene.burst(50, 100);
  Sound.win();
  await scene.wait(1200);
});
