/*
  SNAKES AND LADDERS. The game is won only by landing exactly on the last square.
*/
/* ---------- snakes and ladders: you win only by landing exactly on the last square ---------- */
const SNAKE_BOARDS = {
  25: { lad: { 3: 11, 8: 16, 13: 22 }, snk: { 14: 4, 19: 7, 24: 17 } },
  36: { lad: { 2: 15, 7: 18, 11: 26, 20: 29 }, snk: { 16: 6, 25: 12, 31: 19, 35: 22 } }
};
addGame('snakes', 'C', '🎲', Label('Snakes and ladders', 'साँप-सीढ़ी', 'ಹಾವು ಏಣಿ'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const f = pickOpponent(scene, turn, 86, 4, 20);
  const child = scene.me(13, 4, 20);
  const N = gameLevel() > 4 ? 36 : 25;
  const n = Math.sqrt(N);
  const S = SNAKE_BOARDS[N];
  const B = Math.min(86, fitStage.H - 88);
  const bx = (100 - B) / 2;
  const by = fitStage.H - 42 - B;
  const cs = B / n;
  const bd = make('div', {
    c: 'snb',
    style: `left:calc(var(--u)*${bx});bottom:calc(var(--u)*${by});width:calc(var(--u)*${B});height:calc(var(--u)*${B})`
  });
  scene.el.append(bd);
  // squares run to and fro from the bottom, as on the real board
  const pos = q => {
    const r = Math.floor((q - 1) / n);
    const x = r % 2 ? n - 1 - ((q - 1) % n) : (q - 1) % n;
    return [x + 0.5, r + 0.5];
  };
  const CC = ['#fff3c4', '#d7f5dd', '#dbeafe', '#fde2e4', '#ede7f6'];
  let g = '';
  for (let q = 1; q <= N; q++) {
    const [x, y] = pos(q);
    g += `<rect x="${(x - 0.5) * 20}" y="${(n - y - 0.5) * 20}" width="20" height="20" fill="${q === N ? '#ffd043' : CC[(q + Math.floor((q - 1) / n)) % 5]}"/><text x="${(x - 0.5) * 20 + 1.5}" y="${(n - y - 0.5) * 20 + 5.5}" font-size="4.600" font-weight="800" fill="#0007">${q}</text>`;
  }
  const xy = q => {
    const [x, y] = pos(q);
    return [x * 20, (n - y) * 20];
  };
  {
    const [x, y] = xy(N);
    g += `<text x="${x + 1}" y="${y + 6}" font-size="12" text-anchor="middle" class="emo">🏆</text>`;
  }
  for (const a in S.lad) {
    const [x1, y1] = xy(+a);
    const [x2, y2] = xy(S.lad[a]);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const L = Math.hypot(dx, dy);
    const nx = (-dy / L) * 3;
    const ny = (dx / L) * 3;
    g += `<g stroke="#a9713f" stroke-width="1.600" stroke-linecap="round"><path d="M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}M${x1 - nx} ${y1 - ny}L${x2 - nx} ${y2 - ny}"/>${Array.from(
      { length: Math.floor(L / 6) },
      (_, i) => {
        const u = ((i + 0.7) * 6) / L;
        return `<path d="M${x1 + dx * u + nx} ${y1 + dy * u + ny}L${x1 + dx * u - nx} ${y1 + dy * u - ny}"/>`;
      }
    ).join('')}</g>`;
  }
  for (const a in S.snk) {
    const [x1, y1] = xy(+a);
    const [x2, y2] = xy(S.snk[a]);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const L = Math.hypot(dx, dy);
    const nx = (-dy / L) * 7;
    const ny = (dx / L) * 7;
    let d = `M${x1} ${y1}`;
    for (let i = 0; i < 4; i++) {
      const s = i % 2 ? -1 : 1;
      d += `Q${x1 + (dx * (i + 0.5)) / 4 + nx * s} ${y1 + (dy * (i + 0.5)) / 4 + ny * s} ${x1 + (dx * (i + 1)) / 4} ${y1 + (dy * (i + 1)) / 4}`;
    }
    const col = cycle(['#22a06b', '#8e5bd0', '#e4574f'], +a);
    g += `<path d="${d}" fill="none" stroke="${shade(col, 0.75)}" stroke-width="4.400" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="3.600" fill="${col}"/><circle cx="${x1 - 1.3}" cy="${y1 - 0.8}" r="1" fill="#fff"/><circle cx="${x1 + 1.3}" cy="${y1 - 0.8}" r="1" fill="#fff"/>`;
  }
  bd.innerHTML = `<svg viewBox="0 0 ${n * 20} ${n * 20}">${g}</svg>`;
  const pl = [
    { a: child, at: 0, t: faceToken(child, 'me') },
    { a: f, at: 0, t: faceToken(f) }
  ];
  const place1 = (p, i, ms) => {
    const [x, y] = p.at ? pos(p.at) : [-0.1 + i * 0.5, -0.45];
    p.t.style.transition = `left ${ms || 200}ms,bottom ${ms || 200}ms`;
    p.t.style.width = `calc(var(--u)*${cs * 0.62})`;
    p.t.style.left = `calc(var(--u)*${(x - 0.31 + (i ? 0.13 : -0.13)) * cs})`;
    p.t.style.bottom = `calc(var(--u)*${(y - 0.31 + (i ? -0.08 : 0.08)) * cs})`;
  };
  pl.forEach((p, i) => {
    bd.append(p.t);
    place1(p, i);
  });
  const dice = make('button', { c: 'die' }, make('span', {}));
  scene.el.append(dice);
  const face = v => {
    dice.firstChild.innerHTML = `<svg viewBox="0 0 60 60">${{
      1: [[30, 30]],
      2: [
        [17, 17],
        [43, 43]
      ],
      3: [
        [16, 16],
        [30, 30],
        [44, 44]
      ],
      4: [
        [17, 17],
        [43, 17],
        [17, 43],
        [43, 43]
      ],
      5: [
        [16, 16],
        [44, 16],
        [30, 30],
        [16, 44],
        [44, 44]
      ],
      6: [
        [17, 14],
        [17, 30],
        [17, 46],
        [43, 14],
        [43, 30],
        [43, 46]
      ]
    }[v]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#e02d3c"/>`)
      .join('')}</svg>`;
  };
  face(1);
  await scene.host(
    f.mk
      ? Label(
          'Race the monkey to the top! Tap the dice!',
          'बंदर से पहले ऊपर पहुँचो! पासा दबाओ!',
          'ಕೋತಿಗಿಂತ ಮೊದಲು ಮೇಲೆ ಹೋಗು! ದಾಳ ಒತ್ತು!'
        )
      : Label('Climb the ladders! Watch out for snakes!', 'सीढ़ी चढ़ो! साँप से बचो!', 'ಏಣಿ ಹತ್ತು! ಹಾವಿನಿಂದ ಎಚ್ಚರ!'),
    'big'
  );
  await scene.talk(MY_TURN, { need: 0.5 });
  let w = -1;
  let i = 0;
  while (w < 0) {
    const p = pl[i];
    p.a.do('big', 'wave');
    dice.classList.toggle('me', !i);
    if (!i) {
      dice.dataset.go = 1;
      await new Promise(resolve => {
        dice.onclick = () => {
          dice.onclick = null;
          delete dice.dataset.go;
          resolve();
        };
      });
    } else await scene.wait(600);
    const v = randomInt(1, 6);
    for (let q = 0; q < 6; q++) {
      face(randomInt(1, 6));
      Sound.tap();
      await scene.wait(80);
    }
    face(v);
    await scene.wait(300);
    p.a.do('smile', '');
    // the throw is too big, so the piece stays where it is
    if (p.at + v > N) {
      Sound.boing();
      p.t.classList.remove('wob');
      void p.t.offsetWidth;
      p.t.classList.add('wob');
      if (!i && !p.told) {
        p.told = 1;
        await scene.host(
          Label(
            'We need exactly {a} to land on the trophy!',
            'ट्रॉफ़ी पर पहुँचने के लिए ठीक {a} चाहिए!',
            'ಟ್ರೋಫಿ ತಲುಪಲು ಸರಿಯಾಗಿ {a} ಬೇಕು!'
          ),
          'wink',
          { a: String(N - p.at) }
        );
      } else await scene.wait(500);
      i = 1 - i;
      continue;
    }
    for (let q = 0; q < v; q++) {
      p.at++;
      place1(p, i);
      Sound.ding(Math.min(7, q));
      await scene.wait(230);
    }
    if (S.lad[p.at]) {
      p.at = S.lad[p.at];
      Sound.good();
      p.a.do('joy', 'jump');
      place1(p, i, 700);
      await scene.wait(900);
      if (!i) scene.spark(50, 90, 2);
    } else if (S.snk[p.at]) {
      p.at = S.snk[p.at];
      Sound.oops();
      p.a.do('wow', 'arms');
      place1(p, i, 700);
      await scene.wait(900);
      p.a.do('joy', 'shake');
      await scene.wait(350);
    }
    if (p.at === N) w = i;
    i = 1 - i;
  }
  if (!w) {
    child.do('joy', 'jump');
    f.do('joy', 'clap');
    scene.spark(50, 90, 6);
    scene.burst(50, 110, 0, 30);
    Sound.win();
    await f.say(GOOD_GAME);
  } else {
    f.do('joy', 'jump');
    child.do('big', 'clap');
    scene.spark(50, 90, 3);
    Sound.good();
    await scene.host(
      Label(
        '{f} got there first! Shall we say something nice?',
        '{f} पहले पहुँचा! कुछ अच्छा कहें?'.replace('पहले पहुँचा', 'की जीत'),
        '{f} ಮೊದಲು ತಲುಪಿತು! ಏನಾದರೂ ಚೆನ್ನಾಗಿ ಹೇಳೋಣವೇ?'
      ),
      'big',
      { f: f.name }
    );
    await scene.talk(GOOD_GAME, { need: 0.5 });
    f.do('love', 'clap');
    Sound.win();
  }
  await scene.wait(700);
});
