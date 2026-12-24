/*
  MORE OR LESS: two piles, and later two numbers.
*/
addLesson('more', 4, 3, '⚖️', Label('Who has more?', 'किसके पास ज़्यादा?', 'ಯಾರ ಹತ್ತಿರ ಹೆಚ್ಚು?'), r => {
  if (r == null)
    return { hello: Label('My tummy wants the bigger pile!', 'मेरे पेट को बड़ा ढेर चाहिए!', 'ನನ್ನ ಹೊಟ್ಟೆಗೆ ದೊಡ್ಡ ರಾಶಿ ಬೇಕು!') };
  const less = r % 3 === 2;
  const level = gameLevel();
  const a = level > 3 ? randomInt(10, 30 + level * 6) : randomInt(2, 7 + level);
  let b = a;
  while (b === a) b = level > 3 ? randomInt(10, 30 + level * 6) : randomInt(1, 8 + level);
  const op = [a, b];
  const w = less ? Math.min(a, b) : Math.max(a, b);
  const e = pickOne(['🍪', '🍓', '🥭', '🍬']);
  return {
    show: make('div', { c: 'eq' }, emoji(less ? '🐭' : '🐘', 'bp')),
    ask: less
      ? Label('Mouse eats little. Which has less?', 'चूहा कम खाता है। कम कहाँ है?', 'ಇಲಿ ಕಡಿಮೆ ತಿನ್ನುತ್ತದೆ. ಕಡಿಮೆ ಎಲ್ಲಿದೆ?')
      : Label('Elephant is hungry! Which has more?', 'हाथी को भूख लगी है! ज़्यादा कहाँ है?', 'ಆನೆಗೆ ಹಸಿವು! ಹೆಚ್ಚು ಎಲ್ಲಿದೆ?'),
    opts: op.map(n =>
      level > 3
        ? numberTile(n)
        : make(
            'div',
            { c: 'pile' },
            Array.from({ length: n }, () => emoji(e))
          )
    ),
    good: op.indexOf(w)
  };
});
