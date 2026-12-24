/*
  SNACK SHOP. First the child is the shopkeeper and listens to what friends want; then the child asks for something.
*/
addGame('shop', 'S', '🛒', Label('Snack shop', 'खाने की दुकान', 'ತಿಂಡಿ ಅಂಗಡಿ'), async (scene, turn) => {
  scene.bg('canteen');
  const items = shuffle(FOODS).slice(0, 3 + Math.min(1, Math.floor(gameLevel() / 4)));
  const tiles = () => items.map(i => emoji(i.e, 'oe'));
  const child = scene.me(50, 80, 24);
  child.z = 100;
  child.at(50, 67);
  const ct = scene.prop(
    50,
    46,
    100,
    `<svg viewBox="0 0 400 120" style="width:1em">
      <path d="M0 0h400v22H0z" fill="#c98a4b"/>
      <path d="M0 22h400v98H0z" fill="#e8b57c"/>
      <path d="M0 22q20 26 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v-6H0z" fill="#ff4d6d"/>
    </svg>`
  );
  ct.style.zIndex = 150;
  await scene.host(
    Label('You are the shopkeeper! Who is hungry?', 'आज दुकानदार तुम हो! किसे भूख लगी है?', 'ಇವತ್ತು ನೀನೇ ಅಂಗಡಿಯವ! ಯಾರಿಗೆ ಹಸಿವು?'),
    'big',
    null,
    'wave'
  );
  // a wrong snack is funny: the friend shakes his or her head and asks again
  for (const i of someClassmates(4 + Math.min(2, Math.floor(gameLevel() / 4)))) {
    const friend = scene.kid(i, 125, 38, 24);
    const it = pickOne(items);
    friend.el.style.zIndex = 300;
    await friend.walk(76, 38, 700);
    friend.do('big', 'wave');
    await friend.say(SPOKEN.want, { w: it.w }, 1);
    let ok = false;
    while (!ok) {
      const j = await scene.pick(tiles(), [items.indexOf(it)]);
      if (items[j] === it) ok = true;
      else {
        Sound.boing();
        const o = scene.prop(50, 80, 14, items[j].e);
        o.style.zIndex = 400;
        o.at(friend.x, 74, 350);
        friend.do('wow', 'shake');
        await scene.wait(500);
        o.at(friend.x - 60, 130, 500);
        friend.do('joy', 'nose');
        await friend.say(SPOKEN.want, { w: it.w }, 1);
        o.remove();
      }
    }
    scene.el.querySelectorAll('.bub').forEach(x => x.remove());
    const o = scene.prop(50, 80, 15, it.e);
    o.style.zIndex = 400;
    o.at(friend.x, 70, 380);
    await scene.wait(420);
    friend.do('joy', 'jump');
    scene.spark(friend.x, 76, 2);
    await friend.say(pickOne([SPOKEN.yum, SPOKEN.thanks]));
    o.remove();
    friend.walk(-24, 38, 1000).then(() => friend.gone());
    await scene.wait(350);
  }
  // now they change places
  const shopkeeper = scene.adult('shop', 50, 48, 32);
  shopkeeper.z = 100;
  shopkeeper.at(50, 54);
  child.z = 300;
  child.at(50, 38).walk(22, 36, 500);
  await scene.host(
    Label(
      'Now you are hungry! Ask for something yummy!',
      'अब तुम्हें भूख लगी है! कुछ बढ़िया माँगो!',
      'ಈಗ ನಿನಗೆ ಹಸಿವು! ರುಚಿಯಾದದ್ದು ಕೇಳು!'
    ),
    'joy',
    null,
    'listen'
  );
  for (let round = 0; round < 3; round++) {
    shopkeeper.do('big', 'wave');
    await shopkeeper.say(SPOKEN.what);
    shopkeeper.do('smile', '');
    const it = items[await scene.pick(tiles())];
    const how = await scene.talk(SPOKEN.please, { o: { w: it.w } });
    shopkeeper.do('joy', 'thumb');
    const o = scene.prop(50, 84, 17, it.e);
    o.style.zIndex = 420;
    o.at(child.x, 70, 500);
    await scene.wait(520);
    child.do('joy', 'jump');
    scene.spark(child.x, 80, 4);
    Sound.good();
    if (!round) await scene.yay(how);
    await scene.wait(500);
    o.remove();
    child.do('smile', '');
  }
  scene.burst(40, 80);
  Sound.win();
  await scene.wait(900);
});
