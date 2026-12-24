/*
  CLASSIC GAMES, played with a classmate or against a cheeky monkey.
*/
/* ===================== well-loved games, now played with classmates. cat C ===================== */
const MY_TURN = Phrase('My turn!', 'मेरी बारी!', 'Meri baari!', 'ನನ್ನ ಸರದಿ!', 'Nanna saradi!');
const GOOD_GAME = Phrase('Good game!', 'बढ़िया खेल!', 'Badhiya khel!', 'ಒಳ್ಳೆ ಆಟ!', 'Olle aata!');
// who plays: usually a friend, sometimes a cheeky monkey against the child and Starry together
const pickOpponent = (scene, k, x, y, w) => {
  if (k % 3 === 2) {
    const a = scene.beast('monkey', x, y, w);
    a.name = Label('monkey', 'बंदर', 'ಕೋತಿ');
    a.mk = 1;
    return a;
  }
  const i = someClassmates(1)[0];
  return scene.kid(i, x, y, w);
};
// a round picture of a player, used as a playing piece
const faceToken = (a, k) =>
  make(
    'div',
    { c: 'hd2 tkn' },
    miniCharacter(
      k === 'me'
        ? drawPerson(Object.assign({}, me.L, { chair: 0 }))
        : a.mk
          ? drawPerson({ animal: 'monkey', top: '#ff4d6d' })
          : drawPerson(Object.assign({}, classmate(a.i).L, { chair: 0 })),
      'big'
    )
  );
