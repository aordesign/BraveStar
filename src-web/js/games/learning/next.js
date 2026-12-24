/*
  NUMBER TRAIN: which number is missing. Steps of 2, 5 and 10 and counting back come with the levels.
*/
addLesson('next', 6, 3, '🚂', Label('Number train', 'अंकों की रेल', 'ಅಂಕಿಗಳ ರೈಲು'), r => {
  if (r == null)
    return {
      hello: Label('Oh no! A number fell off the train!', 'अरे! रेल से एक अंक गिर गया!', 'ಅಯ್ಯೋ! ರೈಲಿನಿಂದ ಒಂದು ಅಂಕಿ ಬಿದ್ದುಹೋಯಿತು!')
    };
  const level = gameLevel();
  const step = level < 3 ? 1 : pickOne(level < 6 ? [1, 2] : [2, 5, 10]);
  const back = level > 4 && r % 3 === 2;
  const a = back ? randomInt(8, 20) : step * randomInt(1, level < 2 ? 6 : 9);
  const s = [0, 1, 2, 3].map(i => (back ? a - i : a + i * step));
  const hole = level < 1 ? 3 : randomInt(1, 3);
  const x = s[hole];
  const op = numbersNear(x, 0, 99, 3);
  return {
    show: make(
      'div',
      { c: 'trn' },
      emoji('🚂'),
      s.map((v, i) => make('span', { c: i === hole ? 'q' : '' }, i === hole ? '?' : String(v)))
    ),
    ask: Label('Which number is missing?', 'कौन-सा अंक गायब है?', 'ಯಾವ ಅಂಕಿ ಕಾಣೆಯಾಗಿದೆ?'),
    opts: op.map(numberTile),
    good: op.indexOf(x),
    guess: plainWord(String(op.find(v => v !== x))),
    tell: SAY_IT,
    to: { w: String(x) },
    done: b => {
      const q = b.querySelector('.q');
      if (q) {
        q.textContent = x;
        q.className = 'in';
      }
    }
  };
});
