/*
  THE MAP of 120 days, the STICKER BOOK, and DRESS UP for Starry.
*/
/* ===================== map, stickers, dress up ===================== */
function showMap() {
  const step = 17;
  const y = d => (120 - d) * step + 20;
  const x = d => 50 + Math.sin(d * 0.72) * 30;
  let g = '';
  let pth = '';
  for (let d = 1; d <= 120; d++) pth += (d === 1 ? 'M' : 'L') + x(d).toFixed(1) + ' ' + y(d);
  const HH = 120 * step + 40;
  const cols = [
    '#bfe8ff',
    '#ffe9bf',
    '#c9efb8',
    '#ffd9cc',
    '#e3d6ff',
    '#cdf0c8',
    '#cdeee8',
    '#d6ecff',
    '#f3dfc0',
    '#d9f0b8',
    '#cfc4f5',
    '#ffd0e0'
  ];
  CHAPTERS.forEach((C, i) => {
    const y0 = y(i * 10 + 10) - step / 2;
    g += `<rect y="${y0}" width="100" height="${step * 10}" fill="${cols[i]}"/>`;
  });
  g += `<path d="${pth}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="${pth}" fill="none" stroke="#e2b04a" stroke-width="1" stroke-dasharray="2 2"/>`;
  const box = make(
    'div',
    { c: 'mapb', style: `aspect-ratio:100/${HH}` },
    make('div', { html: `<svg viewBox="0 0 100 ${HH}" style="display:block;width:100%">${g}</svg>` })
  );
  CHAPTERS.forEach((C, i) =>
    box.append(
      make(
        'div',
        { c: 'mch', style: `top:${((y(i * 10 + 1) + 5) / HH) * 100}%;${x(i * 10 + 1) > 50 ? 'left:3%' : 'right:3%'}` },
        emoji(C.ic),
        wordFor(C.t)
      )
    )
  );
  let here;
  for (let d = 1; d <= 120; d++) {
    const done = d < me.day;
    const now = d === me.day;
    const n = make(
      'div',
      {
        c: 'nd ' + (done ? 'dn' : now ? 'nw' : '') + (d % 10 === 0 ? ' big' : ''),
        style: `left:${x(d)}%;top:${(y(d) / HH) * 100}%`
      },
      done ? emoji(STICKERS[d - 1]) : String(d)
    );
    if (now) {
      n.append(miniCharacter(drawStarry(me.acc), 'big', 'wave', 'star mk'));
      here = n;
    }
    box.append(n);
  }
  page('map', { title: wordFor('map'), back: showHome, c: 'fun', body: [box] });
  requestAnimationFrame(() => {
    const e = here || box.lastChild;
    if (e) e.scrollIntoView({ block: 'center' });
  });
}
function showStickers() {
  page('stick', {
    title: `${wordFor('stick')} · ${me.st.length}/120`,
    back: showHome,
    c: 'fun',
    body: [
      make(
        'div',
        { c: 'stk' },
        STICKERS.map((e, i) => {
          const got = me.st.includes(i + 1);
          return make(
            got ? 'button' : 'div',
            {
              c: got ? 'got' : '',
              on: got
                ? ev => {
                    Sound.pop();
                    const b = ev.currentTarget;
                    b.classList.remove('bnc');
                    void b.offsetWidth;
                    b.classList.add('bnc');
                  }
                : null
            },
            got ? emoji(e) : String(i + 1)
          );
        })
      )
    ]
  });
}
function showDressUp() {
  const s = miniCharacter(drawStarry(me.acc), 'joy', 'dance', 'star');
  const pv = make('div', { c: 'pv st1' }, s);
  const ms = ['joy', 'love', 'wow', 'big'];
  const ps = ['spin', 'cheer', 'dance', 'jump', 'thumb'];
  let k = 0;
  const all = ['', ...CHAPTERS.map(c => c.acc)];
  const row = make('div', { c: 'dres' });
  const draw = () => {
    s.innerHTML = drawStarry(me.acc);
    row.replaceChildren(
      ...all.map((a, i) => {
        const ok = !a || me.accs.includes(a);
        return make(
          'button',
          {
            c: (me.acc === a ? 'on' : '') + (ok ? '' : ' lk'),
            on: () => {
              if (!ok) {
                Sound.oops();
                s.dataset.m = 'wink';
                s.dataset.p = 'think';
                return;
              }
              me.acc = a;
              save();
              s.dataset.m = cycle(ms, k);
              s.dataset.p = cycle(ps, k++);
              Sound.good();
              draw();
            }
          },
          ok
            ? miniCharacter(drawStarry(a), 'smile', '', 'star')
            : make('span', {}, '🔒 ' + wordFor('day', { d: i * 10 }))
        );
      })
    );
  };
  draw();
  page('dress', {
    title: wordFor('dress'),
    back: showHome,
    c: 'fun',
    body: [
      make(
        'button',
        {
          c: 'mebtn',
          'data-a': 'look',
          on: () => {
            Sound.tap();
            showLook(showDressUp);
          }
        },
        faceTile(me.L),
        make('b', {}, '🎨 ' + wordFor('change'))
      ),
      make('div', { c: 'card' }, make('h2', {}, '⭐ ' + STARRY[uiLang()]), pv, row)
    ]
  });
}
