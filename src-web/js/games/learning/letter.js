/*
  LETTERS: which picture starts with this letter, and later which letter a picture starts with.
*/
const STARTS_WITH = Label('Which one starts with {a}?', '{a} से क्या शुरू होता है?', '{a} ದಿಂದ ಯಾವುದು ಶುರು?');
addLesson('letter', 3, 0, '🔤', Label('Letter friends', 'अक्षर दोस्त', 'ಅಕ್ಷರ ಗೆಳೆಯರು'), r => {
  if (r == null)
    return {
      hello: Label(
        'What are these funny marks? Teach me letters!',
        'ये अजीब निशान क्या हैं? अक्षर सिखाओ!',
        'ಈ ವಿಚಿತ್ರ ಗುರುತುಗಳೇನು? ಅಕ್ಷರ ಕಲಿಸು!'
      )
    };
  const B = LETTERS[me.sp];
  const x = pickOne(B);
  const ot = shuffle(B.filter(y => y[0] !== x[0] && y[1] !== x[1])).slice(0, gameLevel() > 3 ? 3 : 2);
  const op = shuffle([x, ...ot]);
  if (gameLevel() > 2 && r % 2)
    return {
      show: make('div', { c: 'eq' }, emoji(x[1], 'bp')),
      say: x[2],
      ask: Label('Which letter does this start with?', 'यह किस अक्षर से शुरू होता है?', 'ಇದು ಯಾವ ಅಕ್ಷರದಿಂದ ಶುರು?'),
      opts: op.map(y => numberTile(y[0])),
      good: op.indexOf(x),
      tell: SAY_IT,
      to: { w: plainWord(x[2]) }
    };
  return {
    show: make('div', { c: 'let' }, x[0]),
    ask: STARTS_WITH,
    o: { a: plainWord(x[0]) },
    opts: op.map(y => pictureTile(y[1])),
    good: op.indexOf(x),
    guess: plainWord(ot[0][2]),
    tell: SAY_IT,
    to: { w: plainWord(x[2]) },
    done: b =>
      b.replaceChildren(
        make('div', { c: 'let' }, x[0]),
        make('div', { c: 'eq' }, emoji(x[1], 'bp'), make('b', {}, x[2]))
      )
  };
});
