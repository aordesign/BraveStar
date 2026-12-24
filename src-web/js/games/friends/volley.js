/*
  CHAT BALL. A ball flies between two children and brings a question with it. Every third time the child asks.
*/
addGame('volley', 'S', '🏐', Label('Chat Ball', 'बातों की गेंद', 'ಮಾತಿನ ಚೆಂಡು'), async (scene, turn) => {
  const child = scene.me(18, 48, 26);
  const friend = scene.kid(cycle([...Array(friendsMet()).keys()], turn * 5 + 1), 82, 48, 26);
  const b = scene.prop(50, 70, 15, '🏐');
  b.style.zIndex = 500;
  // throws the ball in a high curve
  const arc = async to => {
    const x0 = b.x;
    const x1 = to.x;
    const y0 = b.y;
    Sound.boing();
    await new Promise(r => {
      let T = 0;
      scene.loop(dt => {
        T += dt / 0.85;
        if (T >= 1) {
          b.at(x1, to.y + 28);
          r();
          return false;
        }
        b.at(x0 + (x1 - x0) * T, y0 + (to.y + 28 - y0) * T + Math.sin(T * Math.PI) * 38);
        b.style.rotate = T * 400 + 'deg';
      });
    });
    to.pose('five');
    setTimeout(() => to.pose(''), 300);
  };
  await scene.host(
    Label(
      '{f} throws a question. Catch it and answer!',
      '{f} की ओर से सवाल आ रहा है। पकड़ो और जवाब दो!',
      '{f} ಪ್ರಶ್ನೆ ಎಸೆಯುತ್ತದೆ. ಹಿಡಿದು ಉತ್ತರಿಸು!'
    ),
    'big',
    { f: friend.name },
    'five'
  );
  await arc(friend);
  const RN = 6 + Math.min(2, Math.floor(gameLevel() / 3));
  const qs = shuffle(CHAT).slice(0, RN);
  for (let round = 0; round < RN; round++) {
    const q = qs[round];
    const mine = round % 3 === 2;
    const tile = ([e, w]) => [emoji(e, 'oe'), make('b', {}, w[me.sp])];
    if (!mine) {
      friend.do('big', '');
      await friend.say(q.q, null, 1);
      await arc(child);
      child.mood('think');
      const i = await scene.pick(q.k.map(tile));
      scene.el.querySelectorAll('.bub').forEach(x => x.remove());
      const [e, w] = q.k[i];
      const big = scene.prop(child.x, 96, 16, e);
      const how = await scene.talk(SPOKEN.i, { o: { w }, need: 0.6 });
      child.do('joy', 'jump');
      big.at(friend.x, 96, 500);
      scene.spark(50, 90, 3);
      friend.do('joy', 'clap');
      await friend.say(pickOne([SPOKEN.me, SPOKEN.told]));
      big.remove();
      if (!round) await scene.yay(how);
      child.do('smile', '');
      friend.do('smile', '');
    } else {
      await scene.host(
        Label('Your turn! You ask {f}!', 'अब तुम {f} से पूछो!', 'ಈಗ ನೀನು {f} ಗೆ ಕೇಳು!'),
        'wink',
        { f: friend.name },
        'wave'
      );
      await scene.talk(q.q, { need: 0.7 });
      await arc(friend);
      friend.do('think', 'think');
      await scene.wait(900);
      const [e, w] = pickOne(q.k);
      const big = scene.prop(friend.x, 96, 16, e);
      Sound.pop();
      friend.do('joy', 'jump');
      await friend.say(SPOKEN.i, { w });
      big.remove();
      scene.spark(friend.x, 90, 3);
      friend.do('smile', '');
    }
  }
  Sound.win();
  child.do('joy', 'cheer');
  friend.do('joy', 'cheer');
  scene.burst(50, 90);
  await scene.wait(1200);
});
