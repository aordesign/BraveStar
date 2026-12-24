/*
  FIND THE PAIRS. Friends' faces are among the pictures.
*/
addGame('memory', 'C', '🃏', Label('Find the pairs', 'जोड़ी ढूँढो', 'ಜೋಡಿ ಹುಡುಕು'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const level = gameLevel();
  const n = [4, 6, 6, 8, 8, 10, 10][Math.min(6, level)];
  const friends = [...Array(12).keys()].filter(hasMet).slice(-4);
  const pool = [
    ...friends.map(i => ({
      id: 'f' + i,
      el: () =>
        make('div', { c: 'hd2' }, miniCharacter(drawPerson(Object.assign({}, classmate(i).L, { chair: 0 })), 'big')),
      say: () => ({ text: realName(i)[me.sp], lang: me.sp, pitch: 1.4 })
    })),
    ...shuffle(THINGS).map(t => ({
      id: t.e,
      el: () => emoji(t.e),
      say: () => ({ text: t.w[me.sp], lang: me.sp, pitch: 1.4 })
    }))
  ].slice(0, n);
  const cards = shuffle([...pool, ...pool]);
  const starry = scene.star(14, 4, 24);
  const child = scene.me(88, 4, 20);
  await scene.host(
    Label('Two cards look the same. Find the twins!', 'दो पत्ते एक जैसे हैं। जुड़वाँ ढूँढो!', 'ಎರಡು ಕಾರ್ಡ್ ಒಂದೇ ತರ. ಅವಳಿ ಹುಡುಕು!'),
    'big'
  );
  const g = make('div', { c: 'mem' + (n > 8 ? ' m5' : n < 5 ? ' m3' : '') });
  scene.el.append(g);
  let open = [];
  let left = n;
  let busy = false;
  await new Promise(resolve =>
    cards.forEach(cd => {
      const b = make(
        'button',
        { c: 'mc', 'data-go': 1 },
        make('span', { c: 'bk' }, '⭐'),
        make('span', { c: 'fr' }, cd.el())
      );
      cd = { cd, b };
      b.onclick = async () => {
        if (busy || b.classList.contains('up')) return;
        b.classList.add('up');
        Sound.swish();
        open.push(cd);
        if (open.length < 2) {
          Voice.say(cd.cd.say());
          if (window.__auto)
            g.querySelectorAll('.mc').forEach(x => {
              if (x.dataset.go && x._id !== cd.cd.id) x.dataset.w = 1;
            });
          return;
        }
        busy = true;
        const [p, q] = open;
        open = [];
        if (p.cd.id === q.cd.id) {
          [p, q].forEach(z => {
            z.b.classList.add('ok');
            delete z.b.dataset.go;
          });
          Sound.good();
          scene.spark(50, 90, 2);
          starry.do('joy', 'jump');
          child.do('joy', 'cheer');
          left--;
          await scene.wait(500);
          busy = false;
          if (!left) resolve();
        } else {
          await scene.wait(1000);
          [p, q].forEach(z => z.b.classList.remove('up'));
          starry.do('smile', '');
          busy = false;
        }
      };
      b._id = cd.cd.id;
      g.append(b);
    })
  );
  Sound.win();
  scene.burst(50, 90, 0, 24);
  await scene.wait(1200);
});
