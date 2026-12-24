/*
  TELLING THE TIME, full hours.
*/
const clockFace = hr =>
  make('div', {
    c: 'clk',
    html: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="54" fill="#fff" stroke="#6d4df2" stroke-width="7"/>${Array.from(
        { length: 12 },
        (_, i) => {
          const a = ((i + 1) * Math.PI) / 6;
          return `<text x="${(60 + Math.sin(a) * 41).toFixed(1)}" y="${(65 - Math.cos(a) * 41).toFixed(1)}" font-size="13" font-weight="800" text-anchor="middle" fill="#2b2560">${i + 1}</text>`;
        }
      ).join(
        ''
      )}<path d="M60 60V24" stroke="#4f8df7" stroke-width="5" stroke-linecap="round"/><path d="M60 60V36" stroke="#ff4d6d" stroke-width="7" stroke-linecap="round" transform="rotate(${hr * 30} 60 60)"/>
      <circle cx="60" cy="60" r="5" fill="#2b2560"/>
    </svg>`
  });
addLesson('time', 36, 3, '⏰', Label('What time is it?', 'कितने बजे?', 'ಗಂಟೆ ಎಷ್ಟು?'), r => {
  if (r == null)
    return {
      hello: Label(
        'The red hand is short, like me! What does it say?',
        'लाल सुई मेरी तरह छोटी है! क्या बता रही है?',
        'ಕೆಂಪು ಮುಳ್ಳು ನನ್ನಂತೆ ಚಿಕ್ಕದು! ಏನು ಹೇಳುತ್ತಿದೆ?'
      )
    };
  const x = randomInt(1, 12);
  const op = numbersNear(x, 1, 12, 3);
  return {
    show: clockFace(x),
    ask: Label('Look at the short hand. What time is it?', 'छोटी सुई देखो। कितने बजे हैं?', 'ಚಿಕ್ಕ ಮುಳ್ಳು ನೋಡು. ಎಷ್ಟು ಗಂಟೆ?'),
    opts: op.map(numberTile),
    good: op.indexOf(x),
    guess: plainWord(String(op.find(v => v !== x))),
    tell: Phrase("{w} o'clock!", '{w} बजे!', '{w} baje!', '{w} ಗಂಟೆ!', '{w} gante!'),
    to: { w: String(x) }
  };
});
