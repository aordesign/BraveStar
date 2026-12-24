/*
  JIGSAW. The picture shows the child, Starry and a friend.
*/
/* ---------- jigsaw: the picture is the child's own class ---------- */
function classPhoto(k) {
  const P1 = Object.keys(PLACES);
  const pl = cycle(['park', 'garden', 'sea', 'zoo', 'space', 'class', 'gate', 'night', 'sports', 'canteen'], k);
  const put = (s, x, y, w, vb) => s.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * vb}" `);
  const friends = someClassmates(2);
  const ppl =
    put(drawPerson(Object.assign({}, me.L)), 4, 178, 142, 1.49) +
    put(drawStarry(me.acc), 112, 170, 178, 1.07) +
    put(drawPerson(classmate(friends[0]).L), 256, 176, 142, 1.49) +
    cycle(
      [
        ['🎈', '🌈', '🦋'],
        ['🪁', '☀️', '🐦'],
        ['🚁', '🎉', '🦜'],
        ['🐝', '🎨', '🎈']
      ],
      k
    )
      .map(
        (e, i) =>
          `<text x="${66 + i * 134}" y="${96 + (i % 2) * 34}" font-size="74" text-anchor="middle" class="emo">${e}</text>`
      )
      .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="800" height="800">
      <style>.m,.ey,.tear,.sweat,.thumb,.tk{display:none}.m-big,.ey.open,.m-big *{display:inline}.emo{font-family:"Noto Color Emoji",sans-serif}</style>
      <svg y="-300" width="400" height="860" viewBox="0 0 400 860">${PLACES[pl]()}<rect y="855" width="400" height="60" fill="${FLOOR[pl]}"/></svg>${ppl}</svg>`;
}
addGame('jigsaw', 'C', '🧩', Label('Class jigsaw', 'कक्षा की पहेली', 'ತರಗತಿಯ ಜಿಗ್‌ಸಾ'), async (scene, turn) => {
  scene.el.classList.add('solo');
  const level = gameLevel();
  // from 4 up to 20 pieces
  const [cols, rows] = [
    [2, 2],
    [3, 2],
    [3, 3],
    [3, 3],
    [4, 3],
    [4, 4],
    [5, 4]
  ][Math.min(6, Math.floor(level / 1.5))];
  const B = Math.min(78, fitStage.H - 92);
  const bx = (100 - B) / 2;
  const by = fitStage.H - 50 - B + 8;
  const K = Math.min(devicePixelRatio || 1, 2) * fitStage.u;
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(classPhoto(turn));
  await img.decode().catch(() => {});
  if (!scene.alive) return new Promise(() => {});
  await scene.host(
    Label(
      'Our class photo fell to bits! Drag the pieces!',
      'हमारी कक्षा की फ़ोटो टूट गई! टुकड़े खींचो!',
      'ನಮ್ಮ ತರಗತಿ ಫೋಟೋ ಚೂರಾಯಿತು! ತುಂಡುಗಳನ್ನು ಎಳೆ!'
    ),
    'shy'
  );
  const pw = B / cols;
  const ph = B / rows;
  const s = Math.min(pw, ph);
  const M = s * 0.36;
  const box = make('div', { c: 'jig' });
  scene.el.append(box);
  const src = document.createElement('canvas');
  src.width = src.height = Math.round(B * K);
  const sx = src.getContext('2d');
  try {
    sx.drawImage(img, 0, 0, src.width, src.height);
  } catch (e) {}
  const bd = document.createElement('canvas');
  bd.className = 'jb';
  bd.width = bd.height = src.width;
  const put = (e, x, y, w, hh) => {
    e.style.cssText += `;left:calc(var(--u)*${x});bottom:calc(var(--u)*${y});width:calc(var(--u)*${w});height:calc(var(--u)*${hh})`;
  };
  put(bd, bx, by, B, B);
  box.append(bd);
  const hE = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (Math.random() < 0.5 ? 1 : -1)));
  const vE = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (Math.random() < 0.5 ? 1 : -1)));
  // one side of a piece: straight at the border, otherwise with a knob outwards or inwards
  const edge = (P2, A, Z, dir) => {
    if (!dir) return P2.lineTo(Z[0], Z[1]);
    const dx = Z[0] - A[0];
    const dy = Z[1] - A[1];
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const nx = uy;
    const ny = -ux;
    const S = s * K;
    const pt = (u, v) => {
      const al = len / 2 + (u - 0.5) * S;
      const of = v * S * dir;
      return [A[0] + ux * al + nx * of, A[1] + uy * al + ny * of];
    };
    P2.lineTo(...pt(0.35, 0));
    P2.bezierCurveTo(...pt(0.4, 0), ...pt(0.42, 0.05), ...pt(0.38, 0.12));
    P2.bezierCurveTo(...pt(0.33, 0.22), ...pt(0.42, 0.3), ...pt(0.5, 0.3));
    P2.bezierCurveTo(...pt(0.58, 0.3), ...pt(0.67, 0.22), ...pt(0.62, 0.12));
    P2.bezierCurveTo(...pt(0.58, 0.05), ...pt(0.6, 0), ...pt(0.65, 0));
    P2.lineTo(Z[0], Z[1]);
  };
  const mk = K2 => (r, q) => {
    const P2 = new Path2D();
    const a = M * K;
    const w = pw * K;
    const hh = ph * K;
    const TL1 = [a, a];
    const TR = [a + w, a];
    const BR = [a + w, a + hh];
    const BL = [a, a + hh];
    P2.moveTo(a, a);
    edge(P2, TL1, TR, r ? -hE[r - 1][q] : 0);
    edge(P2, TR, BR, q < cols - 1 ? vE[r][q] : 0);
    edge(P2, BR, BL, r < rows - 1 ? hE[r][q] : 0);
    edge(P2, BL, TL1, q ? -vE[r][q - 1] : 0);
    P2.closePath();
    return P2;
  };
  const path = mk();
  const bc = bd.getContext('2d');
  bc.fillStyle = '#fff';
  bc.fillRect(0, 0, bd.width, bd.height);
  bc.globalAlpha = 0.28;
  bc.drawImage(src, 0, 0);
  bc.globalAlpha = 1;
  bc.strokeStyle = '#6d4df288';
  bc.lineWidth = 2;
  bc.setLineDash([7, 6]);
  const ps = [];
  for (let round = 0; round < rows; round++)
    for (let q = 0; q < cols; q++) {
      const cv = document.createElement('canvas');
      const P2 = path(round, q);
      cv.className = 'jp';
      cv.width = Math.round((pw + 2 * M) * K);
      cv.height = Math.round((ph + 2 * M) * K);
      const g = cv.getContext('2d');
      g.save();
      g.clip(P2);
      g.drawImage(src, (M - q * pw) * K, (M - round * ph) * K);
      g.restore();
      g.strokeStyle = '#fff';
      g.lineWidth = 3;
      g.stroke(P2);
      g.strokeStyle = '#0004';
      g.lineWidth = 1;
      g.stroke(P2);
      bc.save();
      bc.translate((q * pw - M) * K, (round * ph - M) * K);
      bc.stroke(P2);
      bc.restore();
      const tx = bx + q * pw - M;
      const ty = by + B - (round + 1) * ph - M;
      ps.push({ cv, tx, ty, x: tx, y: ty });
    }
  // the loose pieces are spread below the picture
  const nn = ps.length;
  const per = Math.min(nn, nn > 9 ? 5 : nn > 4 ? 4 : 4);
  const lines = Math.ceil(nn / per);
  shuffle(ps).forEach((p, i) => {
    const cx = (((i % per) + 0.5) * 100) / per;
    const cy = by - 10 - (Math.floor(i / per) + 0.5) * ((by - 12) / lines);
    p.x = clamp(cx - pw / 2 - M, -M * 0.6, 100 - pw - M * 1.4);
    p.y = clamp(cy - ph / 2 - M, -M * 0.5, 200);
    put(p.cv, p.x, p.y, pw + 2 * M, ph + 2 * M);
    box.append(p.cv);
  });
  let left = nn;
  let z = 5;
  const mv = p => {
    p.cv.style.left = `calc(var(--u)*${p.x})`;
    p.cv.style.bottom = `calc(var(--u)*${p.y})`;
  };
  await new Promise(resolve =>
    ps.forEach(p => {
      p.cv.dataset.go = 1;
      let d = null;
      // close enough counts: the piece slides into its place
      const snap = () => {
        p.x = p.tx;
        p.y = p.ty;
        p.ok = true;
        delete p.cv.dataset.go;
        p.cv.classList.add('ok');
        mv(p);
        Sound.ding(nn - left);
        scene.spark(p.tx + M + pw / 2, p.ty + M + ph / 2, 1);
        if (!--left) resolve();
      };
      p.cv.addEventListener('pointerdown', e => {
        if (p.ok) return;
        e.preventDefault();
        if (window.__auto) return snap();
        d = [e.clientX, e.clientY, p.x, p.y];
        p.cv.style.zIndex = ++z;
        p.cv.classList.add('lift');
        Sound.tap();
        try {
          p.cv.setPointerCapture(e.pointerId);
        } catch (_) {}
      });
      p.cv.addEventListener('pointermove', e => {
        if (!d) return;
        p.x = d[2] + (e.clientX - d[0]) / fitStage.u;
        p.y = d[3] - (e.clientY - d[1]) / fitStage.u;
        mv(p);
      });
      const up = () => {
        if (!d) return;
        d = null;
        p.cv.classList.remove('lift');
        if (Math.hypot(p.x - p.tx, p.y - p.ty) < s * 0.5) snap();
      };
      p.cv.addEventListener('pointerup', up);
      p.cv.addEventListener('pointercancel', up);
    })
  );
  bc.setLineDash([]);
  bc.globalAlpha = 1;
  bc.drawImage(src, 0, 0);
  ps.forEach(p => p.cv.remove());
  bd.classList.add('fin');
  Sound.win();
  scene.burst(50, 100, 0, 30);
  const starry = scene.star(24, 6, 34);
  const child = scene.me(74, 6, 28);
  starry.do('love', 'jump');
  child.do('joy', 'cheer');
  await scene.host(
    Label('It is us! We look great together!', 'यह तो हम हैं! साथ में कितने अच्छे लगते हैं!', 'ಇದು ನಾವೇ! ಜೊತೆಯಾಗಿ ಎಷ್ಟು ಚೆನ್ನಾಗಿದ್ದೇವೆ!'),
    'love'
  );
  await scene.wait(1200);
});
