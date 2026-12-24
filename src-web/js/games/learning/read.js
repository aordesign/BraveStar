/*
  READING a word and finding its picture.
*/
addLesson('read', 46, 6, '📖', Label('Read for Starry', 'स्टारी के लिए पढ़ो', 'ಸ್ಟಾರಿಗಾಗಿ ಓದು'), r => {
  if (r == null)
    return {
      hello: Label(
        'I see a word, but it will not talk to me!',
        'एक शब्द है, पर वह मुझसे बोलता नहीं!',
        'ಒಂದು ಪದ ಇದೆ, ಆದರೆ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲ್ಲ!'
      )
    };
  const B = WORD_PIECES[me.sp].filter(w => w[0].length <= (me.sp === 'en' ? 3 : 2) + Math.floor(gameLevel() / 2));
  const op = shuffle(B).slice(0, 3);
  const x = op[0];
  const o2 = shuffle(op);
  const nice = me.sp === 'en' ? x[0].join('').toLowerCase() : x[0].join('');
  return {
    show: make('div', { c: 'let w' }, x[0].join('')),
    ask: Label('Read it for me! Which picture is it?', 'मेरे लिए पढ़ो! यह कौन-सा चित्र है?', 'ನನಗಾಗಿ ಓದು! ಯಾವ ಚಿತ್ರ?'),
    opts: o2.map(y => pictureTile(y[1])),
    good: o2.indexOf(x),
    tell: SAY_IT,
    to: { w: nice }
  };
});
