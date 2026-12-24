/*
  COUNTING. The child taps things one by one, hears each number, and then says how many there are.
*/
/* counting: tap each thing; Starry has just counted them all wrong */
TOPICS.count = { ic: '🔢', t: Label('Counting', 'गिनती', 'ಎಣಿಕೆ'), day: 1, by: 3 };
addGame(
  'count',
  'L',
  '🔢',
  Label('Starry can’t count!', 'स्टारी को गिनना नहीं आता!', 'ಸ್ಟಾರಿಗೆ ಎಣಿಸಲು ಬರಲ್ಲ!'),
  async (scene, turn) => {
    const board = setUpBoard(scene, 3);
    await starSays(
      scene,
      board,
      Label(
        'I can count! One, two, five! Is that right?',
        'मुझे गिनती आती है! एक, दो, पाँच! सही है ना?',
        'ನನಗೆ ಎಣಿಸಲು ಬರುತ್ತದೆ! ಒಂದು, ಎರಡು, ಐದು! ಸರಿನಾ?'
      ),
      null,
      'joy',
      'arms'
    );
    board.m.do('joy', 'shake');
    for (let round = 0; round < 5; round++) {
      // from about 5 things on the first days up to 20
      const top = 5 + Math.min(15, gameLevel() * 2 + Math.floor(me.day / 12));
      const n = randomInt(Math.max(2, top - 5), top);
      const e = pickOne(['🍎', '⭐', '🐟', '🎈', '🐞', '🍓', '🚗', '🦆', '🌸', '🍪']);
      const box = make('div', { c: 'cnts' + (n > 10 ? ' sm' : '') });
      let got = 0;
      board.b.replaceChildren(box);
      board.m.do('think', '');
      await starSays(
        scene,
        board,
        Label('Tap them and count for me!', 'इन्हें दबाओ और गिनकर बताओ!', 'ಇವನ್ನು ಒತ್ತಿ ಎಣಿಸಿ ಹೇಳು!'),
        null,
        'think',
        'think'
      );
      await new Promise(resolve => {
        for (let i = 0; i < n; i++) {
          const b = make(
            'button',
            {
              'data-go': 1,
              on: () => {
                if (b.dataset.n) return;
                got++;
                b.dataset.n = got;
                delete b.dataset.go;
                b.append(make('i', {}, String(got)));
                Sound.ding(Math.min(7, got - 1));
                Voice.say({ text: String(got), lang: me.sp, pitch: 1.4 });
                if (got === n) setTimeout(resolve, 650 / speed());
              }
            },
            emoji(e)
          );
          box.append(b);
        }
      });
      await starSays(
        scene,
        board,
        Label('So how many are there?', 'तो कुल कितने हैं?', 'ಹಾಗಾದರೆ ಒಟ್ಟು ಎಷ್ಟು?'),
        null,
        'big',
        'listen'
      );
      const op = numbersNear(n, 1, 20, 3);
      let bad = 0;
      while (true) {
        const i = await scene.pick(op.map(numberTile), [op.indexOf(n)]);
        if (op[i] === n) break;
        bad++;
        Sound.boing();
        await starSays(scene, board, pickOne(TEACHING_LINES.no), null, 'wink', 'nose');
      }
      recordResult('count', bad);
      board.m.do('joy', 'jump');
      scene.spark(50, 100, 2);
      if (round % 2) {
        scene.txt.classList.add('fade');
        await scene.talk(SAY_IT, { o: { w: String(n) }, need: 0.5 });
      }
      await starSays(scene, board, cycle(TEACHING_LINES.right, round + turn), null, 'love', 'clap');
    }
    save();
    Sound.win();
    scene.burst(50, 90, 0, 24);
    await scene.wait(1200);
  }
);
