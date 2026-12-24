/*
  A SAVED CHILD, and what each short name means.

    name, sayAs     the name, and how the voice should say it
    ui, sp          language of instructions, language of practice
    teacher, tns    maam or sir; real names of the eight teachers
    L, cls          looks of the child; looks and real names (cn) of the 12 classmates
    day, step       day in the story (1 to 121), games finished today (0 to 8)
    last            date on which a day was last finished
    st, accs, acc   stickers, things Starry owns, the thing he is wearing
    lv, learn       level of each game; results of each learning topic
    hp, hw          how the child last helped Starry; which brave words come next
    lim, pc, pn     play corner: minutes a day, used today, turns of each game
  Do not rename these: they are in the memory of phones that already have the game.
*/
/* ===================== a saved child. norm() brings children saved by the first version up to date ===================== */
// adds whatever an older version of the game did not save yet
function updateSavedChild(p) {
  const D = {
    sayAs: '',
    ui: 'en',
    sp: 'en',
    teacher: 'maam',
    day: 1,
    step: 0,
    last: '',
    st: [],
    accs: [],
    acc: '',
    voices: 0,
    lv: {},
    learn: {},
    hp: '',
    hw: 0,
    lim: 15,
    pc: { d: '', s: 0 },
    pn: {}
  };
  for (const k in D) if (p[k] == null) p[k] = JSON.parse(JSON.stringify(D[k]));
  if (!Array.isArray(p.tns)) p.tns = TEACHERS.map((_, i) => (i ? '' : p.tn || ''));
  if (!p.L) p.L = { hair: 'side', skin: 2, top: '#4f8df7' };
  if (p.L.g == null) p.L.g = GIRL_HAIR.has(p.L.hair) ? 1 : 0;
  p.cls = CAST.map((c, i) => {
    const m = (p.cls && p.cls[i]) || { L: Object.assign({}, c.L), cn: '' };
    if (m.L.g == null) m.L.g = GIRL_HAIR.has(m.L.hair) ? 1 : 0;
    return m;
  });
  if (p.v !== 2) {
    p.v = 2;
    p.step = 0;
  }
  delete p.real;
  delete p.tn;
  return p;
}
players = players.filter(p => p && p.name).map(updateSavedChild);
