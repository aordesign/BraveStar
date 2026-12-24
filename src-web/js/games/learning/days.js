/*
  DAYS OF THE WEEK: which day comes next.
*/
addLesson('days', 33, 7, '📅', Label('Days of the week', 'सप्ताह के दिन', 'ವಾರದ ದಿನಗಳು'), r => {
  if (r == null)
    return {
      hello: Label(
        'In the sky every day is the same! What are your days called?',
        'आसमान में सब दिन एक जैसे हैं! यहाँ दिनों के नाम क्या हैं?',
        'ಆಕಾಶದಲ್ಲಿ ಎಲ್ಲಾ ದಿನ ಒಂದೇ! ಇಲ್ಲಿ ದಿನಗಳ ಹೆಸರೇನು?'
      )
    };
  const i = randomInt(0, 6);
  const x = (i + 1) % 7;
  const D = DAYS[me.sp];
  const op = shuffle([x, ...shuffle([0, 1, 2, 3, 4, 5, 6].filter(j => j !== x && j !== i)).slice(0, 2)]);
  return {
    show: make(
      'div',
      { c: 'wk' },
      D.map((d, j) => make('span', { c: j === i ? 'on' : j === x ? 'q' : '' }, j === x ? '?' : d))
    ),
    say: D[i],
    ask: Label('Which day comes after {a}?', '{a} के बाद कौन-सा दिन आता है?', '{a} ಆದ ಮೇಲೆ ಯಾವ ದಿನ?'),
    o: { a: { en: DAYS.en[i], hi: DAYS.hi[i], kn: DAYS.kn[i] } },
    opts: op.map(j => make('b', {}, D[j])),
    cls: 'txt',
    good: op.indexOf(x),
    tell: SAY_IT,
    to: { w: D[x] },
    done: b => {
      const q = b.querySelector('.q');
      if (q) {
        q.textContent = D[x];
        q.className = 'in';
      }
    }
  };
});
