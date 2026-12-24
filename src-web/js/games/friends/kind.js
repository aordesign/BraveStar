/*
  CHEER THEM UP. A friend is sad. The child chooses what could help and says something kind.
*/
addGame('kind', 'S', '💛', Label('Cheer them up', 'हँसाओ सबको', 'ಖುಷಿಪಡಿಸು'), async (scene, turn) => {
  const child = scene.me(22, 44, 26);
  const ids = someClassmates(3);
  for (let round = 0; round < 3; round++) {
    const [mood, best, x, p] = cycle(SAD_FRIENDS, turn * 3 + round);
    const friend = scene.kid(ids[round], 125, 44, 30);
    friend.mood(mood);
    await friend.walk(74, 44, 1100);
    friend.pose('slump');
    await scene.host(x, 'sad', { f: friend.name }, 'think');
    let ok = false;
    const rest = shuffle(['🥁', '🧦', '🥔', '🪣']).slice(0, 2);
    const op = shuffle([best, ...rest]);
    while (!ok) {
      const j = await scene.pick(
        op.map(e => emoji(e, 'oe')),
        [op.indexOf(best)]
      );
      const e = op[j];
      const o = scene.prop(child.x, 80, 16, e);
      child.pose('five');
      o.at(friend.x, 96, 500);
      await scene.wait(550);
      if (e === best) {
        ok = true;
        const how = await scene.talk(p, {
          on: (l, q) => {
            friend.mood(q > 0.8 ? 'big' : q > 0.4 ? 'smile' : mood);
          }
        });
        friend.do('joy', 'jump');
        scene.burst(friend.x, 96, ['💛', '💖', '⭐'], 14);
        scene.spark(friend.x, 90, 5);
        Sound.good();
        await friend.say(SPOKEN.feel);
        if (!round) await scene.yay(how);
      } else {
        Sound.boing();
        friend.do('wow', '');
        o.at(friend.x, 62, 400);
        await scene.wait(500);
        friend.do('joy', 'shake');
        await scene.host(
          Label('Hee hee! What else could help?', 'ही ही! और क्या मदद करेगा?', 'ಹಿ ಹಿ! ಬೇರೆ ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ?'),
          'wink',
          null,
          'think'
        );
        friend.do(mood, 'slump');
      }
      o.remove();
      child.pose('');
    }
    friend.do('joy', 'dance');
    child.do('joy', 'dance');
    await scene.wait(1100);
    child.do('smile', '');
    friend.walk(125, 44, 800).then(() => friend.gone());
    await scene.wait(400);
  }
  Sound.win();
  scene.burst(50, 90);
  await scene.wait(900);
});
