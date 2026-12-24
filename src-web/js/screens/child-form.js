/*
  A NEW CHILD, or changing one: name and languages, then girl or boy.
*/
/* ===================== who is playing: name and languages, then girl or boy, then the look ===================== */
let newChild = null;
function showChildForm(p) {
  const ed = !!p;
  const d = ed ? p : (newChild = newChild || { name: '', sayAs: '', sp: 'en', teacher: 'maam' });
  const L = ed ? p.ui : newChildLang;
  const U1 = k => (WORDS[k] || BASE_WORDS[k])[L];
  const re = () => {
    if (ed) save();
    showChildForm(p);
  };
  me = ed ? p : null;
  const nm = make('input', { type: 'text', id: 'nm', maxlength: 20, autocomplete: 'off', placeholder: U1('typename') });
  const sa = make('input', { type: 'text', id: 'sa', maxlength: 30, autocomplete: 'off' });
  let nv = d.name;
  nm.value = nv;
  sa.value = d.sayAs;
  nm.oninput = () => {
    nv = nm.value;
    if (!ed) d.name = nv;
  };
  sa.oninput = () => (d.sayAs = sa.value.trimStart());
  const er = make('div', { c: 'err', role: 'alert' });
  const f = (k, id) => make('label', { c: 'f', for: id }, U1(k));
  const ok = () => {
    const n = nv.replace(/\s+/g, ' ').trim();
    if (!n) {
      er.textContent = U1('needname');
      nm.focus();
      return false;
    }
    d.name = n;
    d.sayAs = d.sayAs.trim();
    return true;
  };
  const keepName = () => {
    const n = nv.replace(/\s+/g, ' ').trim();
    if (n) d.name = n;
  };
  const go = () => {
    if (!ok()) return;
    if (ed) {
      save();
      return showPlayers();
    }
    if (d.made) me = d.made;
    else {
      me = updateSavedChild({ id: Date.now().toString(36), name: d.name });
      d.made = me;
      players.push(me);
    }
    Object.assign(me, { name: d.name, sayAs: d.sayAs, ui: newChildLang, sp: d.sp, teacher: d.teacher });
    store.set('dui', newChildLang);
    save();
    showGirlOrBoy();
  };
  const back = ed
    ? () => {
        save();
        showPlayers();
      }
    : players.length
      ? () => {
          newChild = null;
          showPlayers();
        }
      : null;
  page('new', {
    title: ed ? U1('edit') : 'Brave Star',
    back,
    body: [
      ed
        ? make('div', { c: 'pv sm' }, miniCharacter(drawPerson(p.L), 'joy', 'wave', p.L.chair ? 'whl' : ''))
        : make('div', { c: 'logo' }, miniCharacter(drawStarry(), 'big', 'wave', 'star')),
      ed
        ? button(
            '🎨 ' + U1('change'),
            () => {
              keepName();
              save();
              showLook(() => showChildForm(p));
            },
            'w'
          )
        : null,
      make(
        'div',
        { c: 'card' },
        f('yourname', 'nm'),
        nm,
        er,
        f('uilang'),
        choiceRow(LANGUAGE_CHOICES, L, v => {
          keepName();
          if (ed) p.ui = v;
          else newChildLang = v;
          re();
        }),
        f('splang'),
        choiceRow(LANGUAGE_CHOICES, d.sp, v => {
          keepName();
          d.sp = v;
          re();
        }),
        make('p', { c: 'hint' }, U1('splanghint')),
        f('teacher'),
        choiceRow(
          ['maam', 'sir'].map(k => [k, TITLE[k][d.sp]]),
          d.teacher,
          v => {
            d.teacher = v;
            if (ed) save();
          }
        ),
        f('sayas', 'sa'),
        sa
      )
    ],
    foot: [button(U1(ed ? 'done' : 'go'), go, 'g')]
  });
}
const BOY_LOOK = { hair: 'side', skin: 2, top: '#4f8df7', g: 0 };
const GIRL_LOOK = { hair: 'braids', skin: 2, top: '#ff8a3d', rib: '#22a06b', g: 1 };
const girlOrBoyCards = (L, on) =>
  make(
    'div',
    { c: 'who' },
    [
      [1, 'girl', GIRL_LOOK],
      [0, 'boy', BOY_LOOK]
    ].map(([g, k, D]) =>
      make(
        'button',
        {
          c: L && L.g != null && !!L.g === !!g ? 'on' : '',
          'data-who': k,
          on: () => {
            Sound.pop();
            on(g);
          }
        },
        miniCharacter(drawPerson(Object.assign({}, D, L ? { skin: L.skin } : null)), 'joy', 'wave'),
        make('b', {}, wordFor(k))
      )
    )
  );
function showGirlOrBoy() {
  page('who', {
    title: wordFor('who'),
    back: () => showChildForm(),
    c: 'fun',
    body: [
      girlOrBoyCards(me.picked ? me.L : null, g => {
        if (!me.picked || !!me.L.g !== !!g) me.L = Object.assign({}, g ? GIRL_LOOK : BOY_LOOK);
        me.picked = 1;
        save();
        showLook(() => {
          newChild = null;
          askMicrophone(showHome);
        }, showGirlOrBoy);
      })
    ]
  });
}
