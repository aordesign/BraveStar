/*
  PLAY CORNER: any game already known, after the day's games and for a limited time.
*/
/* ===================== the play corner opens after the day's games, for a set time ===================== */
function showPlayCorner() {
  const left = cornerSecondsLeft();
  if (!left) return showHome();
  const ids = Object.keys(GAMES).filter(g => UNLOCK_DAY[g] < Math.max(2, me.day));
  page('corner', {
    title: '🎡 ' + wordFor('corner'),
    back: showHome,
    c: 'fun',
    body: [
      make(
        'div',
        { c: 'tbar' },
        make('i', { style: `width:${(left / (me.lim * 60)) * 100}%` }),
        make('span', {}, '⏳ ' + wordFor('left', { m: Math.max(1, Math.ceil(left / 60)) }))
      ),
      make(
        'div',
        { c: 'cgrid' },
        ids
          .sort((a, b) => 'CFSVL'.indexOf(GAMES[a].cat) - 'CFSVL'.indexOf(GAMES[b].cat))
          .map(g =>
            make(
              'button',
              {
                'data-g': g,
                on: () => {
                  Sound.pop();
                  playCornerGame(g);
                }
              },
              emoji(GAMES[g].ic),
              make('b', {}, wordFor(GAMES[g].t))
            )
          )
      )
    ]
  });
  Sound.music('home');
}
async function playCornerGame(id) {
  if (settings.mic) await Mic.start();
  pageName = 'day';
  onBack = goHome;
  // counts the seconds that are really played; a running game may always be finished
  const tm = setInterval(() => {
    if (pageName !== 'day') return clearInterval(tm);
    if (!document.hidden) {
      cornerSecondsLeft();
      me.pc.s++;
      if (me.pc.s % 5 === 0) save();
    }
  }, 1000 / speed());
  const k = (me.pn[id] = (me.pn[id] || 0) + 1);
  save();
  const r = await runGame(id, k, chapterOf(Math.min(120, me.day)), null);
  clearInterval(tm);
  if (r == null) return;
  save();
  if (cornerSecondsLeft()) return showPlayCorner();
  showHome();
}
