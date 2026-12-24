/*
  RUPEE COINS. The child pays the exact price. With too much, the coins come back and we start again.
*/
/* shopping with rupee coins */
TOPICS.coins = { ic: '🪙', t: Label('Rupee coins', 'रुपये के सिक्के', 'ರೂಪಾಯಿ ನಾಣ್ಯ'), day: 20, by: 7 };
addGame('coins', 'L', '🪙', Label('Pay with coins', 'सिक्कों से ख़रीदो', 'ನಾಣ್ಯದಿಂದ ಕೊಳ್ಳು'), async (scene, turn) => {
  const board = setUpBoard(scene, 7);
  await starSays(
    scene,
    board,
    Label(
      'In the sky we pay with sparkles. How does it work here?',
      'आसमान में हम चमक से ख़रीदते हैं। यहाँ कैसे?',
      'ಆಕಾಶದಲ್ಲಿ ಹೊಳಪಿನಿಂದ ಕೊಳ್ಳುತ್ತೇವೆ. ಇಲ್ಲಿ ಹೇಗೆ?'
    ),
    null,
    'shy',
    'think'
  );
  for (let round = 0; round < 5; round++) {
    const it = pickOne(FOODS);
    const pr = randomInt(2, 5 + gameLevel() * 2);
    const pay = make('div', { c: 'pays' });
    let tot = 0;
    let bad = 0;
    const tt = make('b', {}, '₹0');
    board.b.replaceChildren(
      make('div', { c: 'eq' }, emoji(it.e, 'bp sm'), make('b', {}, '₹' + pr)),
      pay,
      make('div', { c: 'wd' }, tt)
    );
    await starSays(
      scene,
      board,
      Label(
        'This costs {a} rupees. Which coins do I give?',
        'यह {a} रुपये का है। कौन-से सिक्के दूँ?',
        'ಇದಕ್ಕೆ {a} ರೂಪಾಯಿ. ಯಾವ ನಾಣ್ಯ ಕೊಡಲಿ?'
      ),
      { a: String(pr) },
      'think',
      'think'
    );
    // one coin after another until the price is reached
    while (tot !== pr) {
      const cs = [1, 2, 5, 10].slice(0, pr > 9 ? 4 : 3);
      const i = await scene.pick(
        cs.map(v => make('i', { c: 'coin c' + v }, '₹' + v)),
        cs.map((v, j) => (v <= pr - tot ? j : -1)).filter(j => j >= 0),
        'four'
      );
      tot += cs[i];
      pay.append(make('i', { c: 'coin s c' + cs[i] }, String(cs[i])));
      tt.textContent = '₹' + tot;
      if (tot > pr) {
        bad++;
        Sound.boing();
        await starSays(
          scene,
          board,
          Label('Oops, too many! Let us start again.', 'अरे, ज़्यादा हो गए! फिर से करें।', 'ಅಯ್ಯೋ, ಹೆಚ್ಚಾಯಿತು! ಮತ್ತೆ ಮಾಡೋಣ.'),
          null,
          'wow',
          'nose'
        );
        tot = 0;
        pay.replaceChildren();
        tt.textContent = '₹0';
      }
    }
    recordResult('coins', bad);
    scene.spark(50, 100, 2);
    board.m.do('joy', 'jump');
    Sound.good();
    if (round % 2) {
      scene.txt.classList.add('fade');
      await scene.talk(SPOKEN.please, { o: { w: it.w }, need: 0.6 });
    }
    await starSays(scene, board, cycle(TEACHING_LINES.right, round + turn), null, 'love', 'clap');
    board.m.do('smile', '');
  }
  save();
  Sound.win();
  scene.burst(50, 90);
  await scene.wait(1100);
});
