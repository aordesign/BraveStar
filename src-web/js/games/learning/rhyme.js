/*
  RHYMES: which word sounds alike.
*/
addLesson('rhyme', 23, 2, '🎶', Label('Rhyme time', 'तुकबंदी', 'ಪ್ರಾಸ ಆಟ'), r => {
  if (r == null)
    return {
      hello: Label(
        'Some words sound like twins! Find them for me!',
        'कुछ शब्द जुड़वाँ जैसे लगते हैं! ढूँढो!',
        'ಕೆಲವು ಪದಗಳು ಅವಳಿ ತರ! ಹುಡುಕು!'
      )
    };
  const B = RHYMES[me.sp];
  const x = pickOne(B);
  const [a, b] = shuffle(x);
  const end = w => splitLetters(w).pop();
  const ot = shuffle(B.filter(y => y !== x && y.every(z => end(z[1]) !== end(a[1]))))
    .slice(0, 2)
    .map(y => pickOne(y));
  const op = shuffle([b, ...ot]);
  return {
    show: make('div', { c: 'eq' }, emoji(a[0], 'bp'), make('b', {}, a[1])),
    say: a[1],
    ask: Label('Which word sounds like this one?', 'इसके जैसा कौन-सा शब्द सुनाई देता है?', 'ಇದರ ಹಾಗೆ ಕೇಳಿಸುವ ಪದ ಯಾವುದು?'),
    opts: op.map(y => pictureWithWord(y[0], y[1])),
    good: op.indexOf(b),
    guess: plainWord(ot[0][1]),
    tell: Phrase('{a}, {b}!', '{a}, {b}!', '{a}, {b}!', '{a}, {b}!', '{a}, {b}!'),
    to: { a: a[1], b: b[1] }
  };
});
