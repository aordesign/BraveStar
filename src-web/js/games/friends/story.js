/*
  SILLY STORIES. The child chooses who, where and what, watches the story and then tells it.
*/
addGame('story', 'S', '📖', Label('Silly stories', 'मज़ेदार कहानियाँ', 'ತಮಾಷೆ ಕಥೆಗಳು'), async (scene, turn) => {
  const child = scene.me(20, 40, 24);
  await scene.host(
    Label('Let us make a silly story! You choose!', 'चलो मज़ेदार कहानी बनाएँ! तुम चुनो!', 'ತಮಾಷೆ ಕಥೆ ಮಾಡೋಣ! ನೀನು ಆರಿಸು!'),
    'joy',
    null,
    'clap'
  );
  for (let round = 0; round < 3; round++) {
    const L3 = x => ({ en: x[2], hi: x[3], kn: x[4] });
    const sl = make('div', { c: 'slots' }, make('i', {}, '❔'), make('i', {}, '❔'), make('i', {}, '❔'));
    scene.el.append(sl);
    const ch = [];
    for (const [j, key] of ['who', 'where', 'what'].entries()) {
      const op = shuffle(STORY_PARTS[key]).slice(0, 3);
      if (!j || round)
        await scene.host(
          [
            Label('Who is it?', 'कौन है?', 'ಯಾರು?'),
            Label('Where?', 'कहाँ?', 'ಎಲ್ಲಿ?'),
            Label('What happened?', 'क्या हुआ?', 'ಏನಾಯಿತು?')
          ][j],
          'think',
          null,
          'think'
        );
      const i = await scene.pick(op.map(x => emoji(x[1], 'oe')));
      ch.push(op[i]);
      sl.children[j].textContent = op[i][1];
      sl.children[j].classList.add('in');
      scene.spark(30 + j * 20, 100, 1);
    }
    const [a, b, d] = ch;
    const line = {};
    for (const L of ['en', 'hi', 'kn'])
      line[L] = ['en', 'hi', 'kn'].indexOf(L) === 0 ? `${a[2]} ${b[2]} ${d[2]}` : `${L3(a)[L]} ${L3(b)[L]} ${L3(d)[L]}`;
    await scene.wait(400);
    sl.remove();
    Sound.whoosh();
    scene.bg(b[0]);
    const z = scene.beast(a[0], 125, 46, 36);
    scene.speak({ text: line[me.sp], lang: me.sp, pitch: 1.4 });
    await z.walk(62, 46, 1500);
    z.do(d[0] === 'nap' ? 'sleep' : 'joy', d[0]);
    if (d[0] === 'shake') {
      Sound.sneeze();
      scene.burst(62, 90, ['🍌', '💨', '⭐'], 20);
    } else if (d[0] === 'nap') Sound.snore();
    else Sound.boing();
    child.do('joy', 'jump');
    await scene.wait(1500);
    await scene.host(Label('Now you tell it!', 'अब तुम सुनाओ!', 'ಈಗ ನೀನು ಹೇಳು!'), 'big', null, 'listen');
    child.do('big', '');
    const how = await scene.talk(line, { need: 1.1 });
    z.do('joy', 'cheer');
    child.do('joy', 'cheer');
    scene.spark(60, 100, 4);
    Sound.clap();
    if (!round) await scene.yay(how);
    await scene.wait(700);
    child.do('smile', '');
    z.at(130, 46, 500 / speed());
    await scene.wait(500);
    z.gone();
  }
  Sound.win();
  scene.burst(50, 100, 0, 22);
  await scene.wait(800);
});
