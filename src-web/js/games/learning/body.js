/*
  PARTS OF THE BODY and what they are for.
*/
addLesson('body', 9, 1, '👃', Label('My body', 'मेरा शरीर', 'ನನ್ನ ದೇಹ'), r => {
  if (r == null)
    return {
      hello: Label(
        'Stars have no ears! What are those for?',
        'तारों के कान नहीं होते! ये किस काम के हैं?',
        'ನಕ್ಷತ್ರಗಳಿಗೆ ಕಿವಿ ಇಲ್ಲ! ಇದು ಯಾತಕ್ಕೆ?'
      )
    };
  const op = shuffle(BODY_PARTS).slice(0, 3);
  const x = op[0];
  const o2 = shuffle(op);
  return {
    show: make('div', { c: 'eq' }, emoji('❔', 'bp')),
    ask: x[2],
    opts: o2.map(y => pictureWithWord(y[0], y[1][me.sp])),
    good: o2.indexOf(x),
    guess: op[1][1],
    tell: SAY_IT,
    to: { w: x[1] },
    done: b => b.replaceChildren(emoji(x[0], 'bp'))
  };
});
