/*
  ADDING AND TAKING AWAY with snacks, up to 20.
*/
addLesson('sum', 12, 0, '➕', Label('Snack sums', 'नाश्ते के सवाल', 'ತಿಂಡಿ ಲೆಕ್ಕ'), r => {
  if (r == null)
    return {
      hello: Label(
        'Friends keep giving me snacks! How many now?',
        'दोस्त नाश्ता देते जा रहे हैं! अब कितने हुए?',
        'ಸ್ನೇಹಿತರು ತಿಂಡಿ ಕೊಡ್ತಾನೇ ಇದ್ದಾರೆ! ಈಗ ಎಷ್ಟು?'
      )
    };
  const level = gameLevel();
  const sub = level > 1 && r % 2 === 1;
  const mx = Math.min(20, 5 + level * 2);
  const e = pickOne(['🍪', '🥭', '🍓', '🍌']);
  let a;
  let b;
  let x;
  if (sub) {
    a = randomInt(3, mx);
    b = randomInt(1, a - 1);
    x = a - b;
  } else {
    x = randomInt(2, mx);
    a = randomInt(1, x - 1);
    b = x - a;
  }
  const op = numbersNear(x, 0, 20, 3);
  return {
    show: [
      make(
        'div',
        { c: 'sumr' },
        make(
          'div',
          { c: 'pile' },
          Array.from({ length: a }, (_, i) => emoji(e, sub && i >= x ? 'gone' : ''))
        ),
        sub ? null : make('b', {}, '+'),
        sub
          ? null
          : make(
              'div',
              { c: 'pile' },
              Array.from({ length: b }, () => emoji(e))
            )
      ),
      make('div', { c: 'wd' }, `${a} ${sub ? '−' : '+'} ${b} = ?`)
    ],
    ask: sub
      ? Label(
          'I had {a} and ate {b}. How many are left?',
          '{a} थे, {b} खा लिए। कितने बचे?',
          '{a} ಇತ್ತು, {b} ತಿಂದೆ. ಎಷ್ಟು ಉಳಿಯಿತು?'
        )
      : Label('{a} and {b} more. How many altogether?', '{a} और {b}। कुल कितने?', '{a} ಮತ್ತು {b}. ಒಟ್ಟು ಎಷ್ಟು?'),
    o: { a: String(a), b: String(b) },
    opts: op.map(numberTile),
    good: op.indexOf(x),
    guess: plainWord(String(op.find(v => v !== x))),
    tell: SAY_IT,
    to: { w: String(x) },
    done: q => {
      q.lastChild.textContent = q.lastChild.textContent.replace('?', x);
    }
  };
});
