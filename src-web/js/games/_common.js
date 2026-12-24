/*
  THE GAMES. Every file in the folders below holds one game:

    addGame(id, kind, picture, title, async (scene, turn) => { ... })

  kind: V = voice, S = with friends, F = action, C = classic, L = learning.
  turn: how often this game has been played before, used to bring something new each time.
  gameLevel(): 0 (first try) to 12. It rises when a game goes easily and falls when it is hard.

  Rules for every game: it ends happily whatever the child does; there are no lives, no wrong-answer buzzers and no
  race against a clock; a silent child is helped and never stuck.
*/
// in drawing units, 4 per u

/* ===================== the games. cat: V = voice, S = with friends, F = action =====================
   Every game ends happily whatever the child does. There are no wrong buzzers, lives or timers to beat. */
// friends first; children who are not friends yet fill the gaps without a name
const someClassmates = n => {
  const a = shuffle([...Array(12).keys()].filter(hasMet));
  const b = shuffle([...Array(12).keys()].filter(i => !hasMet(i)));
  const nw = friendsMet() - 1;
  if (nw >= 0 && me.day - FRIEND_DAY[nw] < 5) a.sort((x, y) => (y === nw) - (x === nw));
  return shuffle(a.concat(b).slice(0, n));
};
// all games by id
const GAMES = {};
const addGame = (id, cat, ic, t, run) => {
  GAMES[id] = { id, cat, ic, t, run };
};
