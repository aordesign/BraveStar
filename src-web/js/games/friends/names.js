/*
  WHO IS WHO? Three children say their names, swap places, and the child finds the one who is called and says hello.
*/
addGame('names', 'S', '🙌', Label('Who is who?', 'कौन है कौन?', 'ಯಾರು ಯಾರು?'), async (scene, turn) => {
  const ids = someClassmates(3);
  const friends = ids.map((i, j) => scene.kid(i, -20, 46, 25));
  await scene.host(
    Label('Our friends are coming!', 'हमारे दोस्त आ रहे हैं!', 'ನಮ್ಮ ಸ್ನೇಹಿತರು ಬರುತ್ತಿದ್ದಾರೆ!'),
    'joy',
    null,
    'wave'
  );
  for (let j = 0; j < 3; j++) {
    await friends[j].walk(80 - j * 30, 46, 900);
    friends[j].do('big', 'wave');
    await friends[j].say(SPOKEN.hi, { f: friends[j].name });
    const e = scene.prop(friends[j].x, 88, 11, CAST[ids[j]].k);
    Sound.pop();
    if (turn % 2) await friends[j].say(SPOKEN.like, { w: CAST[ids[j]].like });
    else await scene.wait(500);
    e.remove();
    friends[j].do('smile', '');
  }
  let xs = [20, 50, 80];
  scene.el.classList.add('notag');
  // the children spin and swap places; more swaps at higher levels
  for (let round = 0; round < 4; round++) {
    Sound.whoosh();
    friends.forEach(a => a.pose('spin'));
    for (let q = 0; q < 2 + Math.min(3, gameLevel()); q++) {
      xs = shuffle(xs);
      friends.forEach((a, j) => a.at(xs[j], 46 + (j - 1) * 3, 330 / speed()));
      Sound.swish();
      await scene.wait(360);
    }
    friends.forEach(a => a.pose(''));
    const w = round % 3;
    const a = friends[w];
    let done = false;
    // a wrong child laughs and says "not me!"
    const got = new Promise(resolve =>
      friends.forEach(b => {
        const hit = make('div', { c: 'hot' });
        b.el.append(hit);
        b.hit = hit;
        scene.tapOn(
          hit,
          () => {
            if (done) return;
            if (b === a) {
              done = true;
              resolve();
            } else {
              scene.miss++;
              Sound.boing();
              b.do('joy', 'shake');
              b.say(SPOKEN.notme).then(() => b.do('smile', ''));
            }
          },
          b === a
        );
      })
    );
    await scene.host(Label('Where is {f}?', '{f} कहाँ है?', '{f} ಎಲ್ಲಿ?'), 'think', { f: a.name }, 'think');
    await got;
    friends.forEach(b => b.hit.remove());
    a.do('joy', 'jump');
    scene.spark(a.x, 80, 3);
    Sound.good();
    const how = await scene.talk(SPOKEN.hif, { o: { f: a.name } });
    a.do('big', 'wave');
    await a.say(SPOKEN.hin);
    if (round === 0) await scene.yay(how);
    a.do('smile', '');
  }
});
