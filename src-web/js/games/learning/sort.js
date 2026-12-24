/*
  SORTING into two or three baskets.
*/
addLesson(
  'sort',
  13,
  1,
  '🧺',
  Label('Tidy up!', 'चलो सजाएँ!', 'ಜೋಡಿಸೋಣ!'),
  (() => {
    let S;
    return (r, k) => {
      if (r == null) {
        S = cycle(SORTS, k);
        return {
          hello: Label(
            'I put everything in the wrong place. Help!',
            'मैंने सब ग़लत जगह रख दिया। मदद करो!',
            'ಎಲ್ಲವನ್ನೂ ತಪ್ಪಾದ ಜಾಗದಲ್ಲಿ ಇಟ್ಟೆ. ಸಹಾಯ ಮಾಡು!'
          )
        };
      }
      const g = randomInt(0, S.b.length - 1);
      const e = pickOne(splitLetters(S.b[g][2]));
      return {
        show: emoji(e, 'bp'),
        ask: S.q,
        opts: S.b.map(b => pictureWithWord(b[0], b[1][me.sp])),
        good: g,
        guess: r % 4 === 0 ? S.b[(g + 1) % S.b.length][1] : null,
        tell: SAY_IT,
        to: { w: S.b[g][1] }
      };
    };
  })(),
  8
);
