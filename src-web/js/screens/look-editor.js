/*
  THE LOOK EDITOR, for the child and for classmates.
*/
const CLOTH_COLOURS = ['#4f8df7', '#ff8a3d', '#22a06b', '#e0458f', '#8e5bd0', '#f2b705', '#e4574f', '#17a2b8'];
const HAIR_COLOURS = ['#2d1b14', '#4a2c1a', '#7a4524'];
const hairIcon = c =>
  `<svg viewBox="0 0 40 40"><path d="M6 24C4 8 14 4 20 4s16 4 14 20c-2-8-6-11-14-11S8 16 6 24z" fill="${c}"/></svg>`;
const shirtIcon = c =>
  `<svg viewBox="0 0 40 40"><path d="M14 6 4 12l4 8 4-2v16h16V18l4 2 4-8-10-6q-6 6-12 0z" fill="${c}"/></svg>`;
const skinIcon = c => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${c}"/>
      <circle cx="15" cy="18" r="2.200" fill="#2b2560"/>
      <circle cx="25" cy="18" r="2.200" fill="#2b2560"/>
      <path d="M14 25q6 6 12 0" stroke="#2b2560" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`;
// every choice sits in its own named row, with the character always in view above
function lookEditor(L, on, who) {
  const box = make('div', { c: 'edit' });
  const rows = make('div', { c: 'rows' });
  const pv = make('div', { c: 'pv stick' });
  const poses = ['wave', 'jump', 'cheer', 'thumb', 'dance', 'clap'];
  let k = 0;
  // shows the change on the character at once, each time in another pose
  const draw = () => {
    pv.replaceChildren(miniCharacter(drawPerson(L), 'joy', cycle(poses, k++), L.chair ? 'whl' : ''));
    rowsDraw();
    on();
  };
  const set1 = o => () => {
    Object.assign(L, o);
    Sound.pop();
    draw();
  };
  const row = (id, ic, kids) =>
    make(
      'div',
      { c: 'card erow', 'data-row': id },
      make(
        'h2',
        {},
        typeof ic === 'string' && ic.startsWith('<') ? make('i', { html: ic }) : emoji(ic),
        wordFor(id === 'top' ? 'cloth' : id)
      ),
      make('div', { c: 'eopt' }, kids)
    );
  const cir = (on1, o, svg, lab) =>
    make('button', { c: 'pick1 ' + (on1 ? 'on' : ''), 'aria-label': lab, html: svg, on: set1(o) });
  function rowsDraw() {
    const hs = L.g ? [...HAIR_NAMES].sort((a, b) => GIRL_HAIR.has(b) - GIRL_HAIR.has(a)) : HAIR_NAMES;
    const hc = L.hc || HAIR_COLOURS[0];
    rows.replaceChildren(
      ...[
        who
          ? make(
              'div',
              { c: 'card erow', 'data-row': 'who' },
              choiceRow(
                [
                  [1, '👧 ' + wordFor('girl')],
                  [0, '👦 ' + wordFor('boy')]
                ],
                L.g ? 1 : 0,
                g => {
                  L.g = g;
                  if (g !== (GIRL_HAIR.has(L.hair) ? 1 : 0)) L.hair = g ? 'braids' : 'side';
                  draw();
                }
              )
            )
          : null,
        row(
          'hair',
          hairIcon(hc),
          hs.map(x =>
            make(
              'button',
              { c: 'hd1 ' + (L.hair === x ? 'on' : ''), 'aria-label': x, on: set1({ hair: x }) },
              miniCharacter(drawPerson(Object.assign({}, L, { hair: x, chair: 0, cap: 0, glasses: 0 })))
            )
          )
        ),
        row(
          'haircol',
          hairIcon('#7a4524'),
          HAIR_COLOURS.concat(L.hc && !HAIR_COLOURS.includes(L.hc) ? [L.hc] : []).map(x =>
            cir(hc === x, { hc: x }, hairIcon(x), x)
          )
        ),
        row(
          'skin',
          '🙂',
          SKIN_TONES.map((x, i) => cir((L.skin == null ? 2 : L.skin) === i, { skin: i }, skinIcon(x), x))
        ),
        row(
          'top',
          shirtIcon(L.top || '#4f8df7'),
          CLOTH_COLOURS.map(x =>
            cir(L.top === x, { top: x, rib: x === '#ff8a3d' ? '#22a06b' : '#ff4d6d' }, shirtIcon(x), x)
          )
        ),
        row(
          'extra',
          '👓',
          [
            ['👓', 'glasses', 1],
            ['🧢', 'cap', '#ff4d6d'],
            ['🦽', 'chair', 1]
          ].map(([e, key, v]) =>
            make(
              'button',
              { c: 'pick1 ' + (L[key] ? 'on' : ''), 'aria-label': key, on: set1({ [key]: L[key] ? 0 : v }) },
              emoji(e)
            )
          )
        )
      ].filter(Boolean)
    );
  }
  box.append(pv, rows);
  draw();
  return box;
}
function showLook(then, back) {
  page('look', {
    title: wordFor('look'),
    back: back || then,
    c: 'fun',
    body: [lookEditor(me.L, save, !back)],
    foot: [button(wordFor('done'), then, 'g')]
  });
}
