/*
  WHICH GAMES ON WHICH DAY.

  PLAN[day - 1] is a list of eight [game id, how often it was played before]. It is worked out once at the start and
  is always the same: a new game comes on its opening day, otherwise the one that was not played for the longest time.
*/
/* ===================== which games on which day: eight a day, two of them learning ===================== */
// the first day of each game
const UNLOCK_DAY = {
  wake: 1,
  fly: 1,
  roll: 4,
  stage: 10,
  door: 12,
  lion: 24,
  five: 1,
  dance: 2,
  says: 3,
  breathe: 5,
  rope: 9,
  hide: 1,
  volley: 5,
  shop: 7,
  rescue: 11,
  story: 15,
  quiz: 16,
  names: 18,
  kind: 22,
  bubbles: 1,
  catch: 1,
  memory: 2,
  feed: 3,
  jigsaw: 4,
  sounds: 6,
  ttt: 8,
  snakes: 11
};
for (const id in TOPICS) UNLOCK_DAY[id] = TOPICS[id].day;
const PLAN = (() => {
  const last = {};
  const cnt = {};
  const out = [];
  for (let d = 1; d <= 120; d++) {
    const fin = d % 10 === 0;
    const day = [];
    const pickOne = cat => {
      const av = Object.keys(UNLOCK_DAY).filter(
        g => GAMES[g].cat === cat && UNLOCK_DAY[g] <= d && !day.includes(g) && !(g === 'stage' && !fin && d % 10 > 7)
      );
      av.sort(
        (a, b) =>
          (UNLOCK_DAY[b] === d) - (UNLOCK_DAY[a] === d) ||
          (last[a] || 0) - (last[b] || 0) ||
          UNLOCK_DAY[a] - UNLOCK_DAY[b]
      );
      if (av[0]) {
        day.push(av[0]);
        last[av[0]] = d;
      }
      return av[0];
    };
    // the kinds of games alternate, and two of the eight are learning games
    const cats = d % 2 ? ['V', 'L', 'C', 'S', 'F', 'C', 'L', 'V'] : ['C', 'V', 'L', 'S', 'C', 'F', 'L', 'S'];
    if (fin) {
      cats.splice(7, 1);
      cats.forEach(pickOne);
      if (day.includes('stage')) day.splice(day.indexOf('stage'), 1);
      day.push('stage');
      last.stage = d;
      while (day.length < 8) {
        const n = pickOne('C');
        day.splice(day.indexOf('stage'), 1);
        day.push('stage');
        if (!n) break;
      }
    } else {
      cats.forEach(pickOne);
      for (const q of ['C', 'F', 'S', 'L', 'V']) if (day.length < 8) pickOne(q);
    }
    out.push(
      day.map(g => {
        cnt[g] = (cnt[g] || 0) + 1;
        return [g, cnt[g] - 1];
      })
    );
  }
  return out;
})();
