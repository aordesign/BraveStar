/*
  COLOURS: finding one, and later mixing two.
*/
const colourBlob = c => make('span', { c: 'blob', style: 'background:' + c });
addLesson('colour', 1, 4, '🎨', Label('Colour helper', 'रंगों का मददगार', 'ಬಣ್ಣದ ಸಹಾಯಕ'), (r, k) => {
  if (r == null)
    return {
      hello: Label(
        'Down here you have colours! In the sky it is only dark.',
        'यहाँ कितने रंग हैं! आसमान में तो बस अँधेरा है।',
        'ಇಲ್ಲಿ ಎಷ್ಟು ಬಣ್ಣಗಳು! ಆಕಾಶದಲ್ಲಿ ಬರೀ ಕತ್ತಲೆ.'
      )
    };
  if (gameLevel() > 1 && r % 2) {
    const [a, b, x] = pickOne(COLOUR_MIXES);
    const op = shuffle([x, ...shuffle([...Array(7).keys()].filter(i => ![a, b, x].includes(i))).slice(0, 2)]);
    return {
      show: make(
        'div',
        { c: 'eq' },
        colourBlob(COLOURS[a][0]),
        make('b', {}, '+'),
        colourBlob(COLOURS[b][0]),
        make('b', {}, '= ?')
      ),
      ask: Label('Mix {a} and {b}. What do we get?', '{a} और {b} मिलाओ। क्या बनेगा?', '{a} ಮತ್ತು {b} ಬೆರೆಸಿ. ಏನಾಗುತ್ತದೆ?'),
      o: { a: COLOURS[a][1], b: COLOURS[b][1] },
      opts: op.map(i => colourBlob(COLOURS[i][0])),
      good: op.indexOf(x),
      tell: SAY_IT,
      to: { w: COLOURS[x][1] }
    };
  }
  const op = shuffle([...Array(8).keys()]).slice(0, gameLevel() > 3 ? 4 : 3);
  const x = pickOne(op);
  return {
    show: make('div', { c: 'eq' }, emoji('🖌️', 'bp'), make('b', {}, '?')),
    ask: Label('My friend wants {a}. Which one is {a}?', '{a} रंग चाहिए। {a} कौन-सा है?', '{a} ಬಣ್ಣ ಬೇಕು. {a} ಯಾವುದು?'),
    o: { a: COLOURS[x][1] },
    opts: op.map(i => colourBlob(COLOURS[i][0])),
    good: op.indexOf(x),
    tell: SAY_IT,
    to: { w: COLOURS[x][1] },
    done: b => b.replaceChildren(make('div', { c: 'eq' }, emoji('🖌️', 'bp'), colourBlob(COLOURS[x][0])))
  };
});
