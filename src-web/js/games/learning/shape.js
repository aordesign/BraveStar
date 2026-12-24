/*
  SHAPES: finding a shape by its name, or naming the shape of a thing.
*/
const shapeTile = (n, col) =>
  make('div', {
    c: 'shp',
    html: `<svg viewBox="0 0 100 100"><g fill="${col}" stroke="${shade(col, 0.75)}" stroke-width="4" stroke-linejoin="round">${{ circle: '<circle cx="50" cy="50" r="42"/>', square: '<rect x="12" y="12" width="76" height="76"/>', triangle: '<path d="M50 8l44 80H6z"/>', rectangle: '<rect x="4" y="24" width="92" height="52"/>', star: `<path d="${starPath(50, 53, 46, 20)}"/>`, heart: '<path d="M50 90C-6 48 16 6 50 32 84 6 106 48 50 90z"/>' }[n]}</g></svg>`
  });
const SHAPE_THINGS = {
  circle: '⚽🍪🕐',
  square: '🎁🧇',
  triangle: '🍕⛺',
  rectangle: '🚪📱✉️',
  star: '⭐',
  heart: '❤️'
};
addLesson('shape', 2, 4, '🔺', Label('Shape hunt', 'आकार ढूँढो', 'ಆಕಾರ ಹುಡುಕು'), r => {
  if (r == null)
    return {
      hello: Label('I only know one shape: me!', 'मुझे बस एक आकार पता है: मेरा अपना!', 'ನನಗೆ ಒಂದೇ ಆಕಾರ ಗೊತ್ತು: ನನ್ನದು!')
    };
  const op = shuffle(SHAPES).slice(0, gameLevel() > 2 ? 4 : 3);
  const x = pickOne(op);
  const cs = shuffle(['#ff5ca8', '#4f8df7', '#ffb300', '#22a06b']);
  if (r % 2 && SHAPE_THINGS[x[0]].length) {
    const it = pickOne([...new Intl.Segmenter().segment(SHAPE_THINGS[x[0]])].map(q => q.segment));
    return {
      show: emoji(it, 'bp'),
      ask: Label('What shape is this?', 'यह कौन-सा आकार है?', 'ಇದು ಯಾವ ಆಕಾರ?'),
      opts: op.map((s, i) => shapeTile(s[0], cs[i])),
      good: op.indexOf(x),
      guess: op.find(s => s !== x)[1],
      tell: SAY_IT,
      to: { w: x[1] }
    };
  }
  return {
    show: make('div', { c: 'wd' }, x[1][me.sp]),
    say: x[1][me.sp],
    ask: Label('Which one is the {a}?', '{a} कौन-सा है?', '{a} ಯಾವುದು?'),
    o: { a: x[1] },
    opts: op.map((s, i) => shapeTile(s[0], cs[i])),
    good: op.indexOf(x),
    tell: SAY_IT,
    to: { w: x[1] }
  };
});
