/*
  PEOPLE AND ANIMALS, all drawn in code as SVG.

  drawPerson(look) returns one picture. Every person shares the same skeleton of groups: .bod (whole body),
  .tor (upper body), .head, .arm.L, .arm.R, .fore (forearm), .leg.L, .leg.R. All moods and all poses are drawn or
  possible at once; css/characters.css shows the right ones from two attributes on the element around the picture:
    data-m   mood:  smile big joy love wow sad shy angry think sleep wink
    data-p   pose:  wave up cheer jump clap spin dance walk nose think listen thumb five arms hold ...
  So a character changes its face or moves without being drawn again.
*/
/* ===================== characters: one rig, many looks. All drawn in code. ===================== */
const SKIN_TONES = ['#f3c9a0', '#e0a878', '#c98a5e', '#a86b42', '#7d4c2e'];
// makes a colour darker (k below 1) or lighter (k above 1)
const shade = (c, k) => {
  const n = parseInt(c.slice(1), 16);
  const f = v => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((f(n >> 16) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).padStart(6, '0');
};
const HAIR_NAMES = ['short', 'side', 'curly', 'spiky', 'patka', 'braids', 'pony', 'bob', 'long', 'bun', 'puffs'];
// hairstyles shown first for a girl; they also mean a dress when an old saved look does not say girl or boy
const GIRL_HAIR = new Set(['braids', 'pony', 'bob', 'long', 'bun', 'puffs']);
// gives every picture its own ids, since colours inside an SVG are found by id
let uid = 0;
// every mouth; the mood decides which one is visible
function mouths(x, y, k) {
  const M = (n, s) => `<g class="m m-${n}">${s}</g>`;
  const l = 'fill="none" stroke="#6b2a20" stroke-width="' + 3.4 * k + '" stroke-linecap="round"';
  return (
    `<g transform="translate(${x} ${y}) scale(${k})">` +
    M('smile', `<path d="M-13-2q13 14 26 0" ${l}/>`) +
    M(
      'big',
      `<path d="M-17-5q17-4 34 0 0 22-17 22T-17-5z" fill="#7a1f2b"/>
    <path d="M-14-4.500q14-3 28 0l-1 5q-13-2-26 0z" fill="#fff"/>
    <path d="M-9 12q9-9 18 0-4 5-9 5t-9-5z" fill="#ff7d8e"/>`
    ) +
    M('o', `<ellipse cy="4" rx="7" ry="9" fill="#7a1f2b"/>`) +
    M('sad', `<path d="M-11 7q11-11 22 0" ${l}/>`) +
    M('flat', `<path d="M-9 3q5-4 9 0t9 0" ${l}/>`) +
    M(
      'talk',
      `<g class="tk">
      <path d="M-12-2q12-3 24 0 0 16-12 16T-12-2z" fill="#7a1f2b"/>
      <path d="M-7 9q7-6 14 0-3 4-7 4t-7-4z" fill="#ff7d8e"/>
    </g>`
    ) +
    '</g>'
  );
}
// open, laughing and closed eyes
function eyes(cx, y, gap, k, iris, skin) {
  const E = x => `<g transform="translate(${x} ${y}) scale(${k})">
    <ellipse rx="12.500" ry="14" fill="#fff"/>
    <g class="iris"><circle cy="1" r="9.600" fill="${iris}"/>
      <circle cy="1" r="5.600" fill="#1c0f0b"/>
      <circle cx="3.500" cy="-3.500" r="3.400" fill="#fff"/>
      <circle cx="-3.500" cy="5" r="1.700" fill="#fff" opacity=".85"/>
    </g>
    <path d="M-14-6Q0-20 14-6" fill="none" stroke="#2a1712" stroke-width="3.800" stroke-linecap="round"/>
    </g>`;
  const A = (x, d) =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="${d}" fill="none" stroke="#2a1712" stroke-width="4" stroke-linecap="round"/>`;
  return `<g class="ey open"><g class="blink" style="transform-origin:${cx}px ${y}px">${E(cx - gap)}${E(cx + gap)}</g>
    </g>
    <g class="ey joy">${A(cx - gap, 'M-11 3Q0-12 11 3')}${A(cx + gap, 'M-11 3Q0-12 11 3')}</g>
    <g class="ey shut">${A(cx - gap, 'M-11-1Q0 9 11-1')}${A(cx + gap, 'M-11-1Q0 9 11-1')}</g>`;
}
// each hairstyle has a part behind the head and a part in front of it. h = hair colour, c = ribbon colour
const HAIR_DRAWINGS = {
  // [behind head, over head]. Head is an ellipse at 100,92 (57 x 53)
  short: h => [
    '',
    `<path d="M43 88Q38 34 100 32t57 56q-6-16-18-24-30 12-62-2-16 6-20 16-8 4-14 10z" fill="${h}"/>
    <path d="M62 50q16-12 38-11" stroke="#fff" stroke-width="5" opacity=".16" fill="none" stroke-linecap="round"/>`
  ],
  side: h => [
    '',
    `<path d="M43 92Q34 32 98 30q62 0 59 62-5-18-14-28-34 6-66-14-12 16-22 22-8 8-12 20z" fill="${h}"/>
    <path d="M78 40q20-8 40 0" stroke="#fff" stroke-width="5" opacity=".16" fill="none" stroke-linecap="round"/>`
  ],
  curly: h => [
    `<g fill="${h}"><circle cx="48" cy="80" r="17"/><circle cx="152" cy="80" r="17"/></g>`,
    `<g fill="${h}">
    <circle cx="54" cy="58" r="18"/>
    <circle cx="74" cy="42" r="19"/>
    <circle cx="100" cy="36" r="20"/>
    <circle cx="126" cy="42" r="19"/>
    <circle cx="146" cy="58" r="18"/>
    <circle cx="84" cy="54" r="14"/>
    <circle cx="114" cy="54" r="14"/>
    </g>
    <g fill="#fff" opacity=".12">
      <circle cx="76" cy="36" r="7"/>
      <circle cx="104" cy="29" r="7"/>
    </g>`
  ],
  spiky: h => [
    '',
    `<path d="M42 90Q36 62 48 50l-6-16 20 6 6-20 18 14 14-20 12 20 20-14 4 20 20-6-6 18q12 14 8 38-6-16-16-24l-12 8-10-12-14 12-14-14-14 14-10-12-12 10q-8 6-16 18z" fill="${h}"/>`
  ],
  patka: (h, c) => [
    '',
    `<path d="M42 86Q42 34 100 32t58 54Q130 62 100 62T42 86z" fill="${c}"/><circle cx="100" cy="24" r="15" fill="${c}"/><path d="M86 34q14 7 28 0" stroke="${shade(c, 0.78)}" stroke-width="4" fill="none"/><path d="M50 74q22-20 50-20t50 20" stroke="${shade(c, 0.82)}" stroke-width="3" fill="none"/>`
  ],
  braids: (h, c) => [
    `<path d="M40 96Q34 30 100 30t60 66l-6 20H46z" fill="${h}"/>` +
      [
        [44, 1],
        [156, -1]
      ]
        .map(
          ([
            x,
            s
          ]) => `<g class="sway" style="transform-origin:${x}px 112px"><g fill="${h}"><ellipse cx="${x - 2 * s}" cy="120" rx="11" ry="10"/><ellipse cx="${x - 4 * s}" cy="136" rx="10.500" ry="10"/><ellipse cx="${x - 5 * s}" cy="152" rx="9.500" ry="9"/><path d="M${x - 11 * s} 164l6 16 6-16z"/>
    </g><path d="M${x - 5 * s} 160l-13-8v14zM${x - 5 * s} 160l13-8v14z" fill="${c}"/><circle cx="${x - 5 * s}" cy="160" r="4" fill="${shade(c, 0.8)}"/>
    </g>`
        )
        .join(''),
    `<path d="M43 92Q36 32 100 31t57 61q-10-32-57-44-47 12-57 44z" fill="${h}"/><path d="M100 31v18" stroke="${shade(h, 1.7)}" stroke-width="2.500"/>`
  ],
  pony: (h, c) => [
    `<g class="sway" style="transform-origin:140px 40px"><path d="M134 34q46-10 44 40-2 30-18 36 6-30-6-44-8-14-22-18z" fill="${h}"/></g><path d="M42 98Q36 30 100 30t58 68z" fill="${h}"/>`,
    `<path d="M43 90Q38 32 100 31t57 59q-8-22-26-30-30 16-62 4-18 8-26 26z" fill="${h}"/><circle cx="142" cy="42" r="8" fill="${c}"/>`
  ],
  bob: (h, c) => [
    `<path d="M36 128Q28 30 100 29t64 99q-12 8-24 2V80H60v50q-12 6-24-2z" fill="${h}"/>`,
    `<path d="M43 92Q38 32 100 31t57 61q-4-16-12-26-44-10-90 0-8 10-12 26z" fill="${h}"/><path d="M47 60Q100 34 153 60" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`
  ],
  long: (h, c) => [
    `<path d="M34 176Q26 28 100 28t66 148q-14 8-26 0V84H60v92q-12 8-26 0z" fill="${h}"/>`,
    `<path d="M43 94Q36 32 100 31t57 63q-6-22-20-32-20 2-37-14-17 16-37 14-14 10-20 32z" fill="${h}"/>
    <g transform="translate(142 56)">
      <circle r="5" fill="#ffd54f"/><g fill="${c}">
      <circle cx="-7" r="5"/>
      <circle cx="7" r="5"/>
      <circle cy="-7" r="5"/>
      <circle cy="7" r="5"/>
    </g>
    <circle r="4" fill="#ffd54f"/>
    </g>`
  ],
  bun: (h, c) => [
    `<circle cx="100" cy="24" r="20" fill="${h}"/><path d="M42 98Q36 30 100 30t58 68z" fill="${h}"/>`,
    `<path d="M43 90Q38 32 100 31t57 59q-10-26-57-34-47 8-57 34z" fill="${h}"/><path d="M84 36q16 7 32 0" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`
  ],
  puffs: (h, c) => [
    `<g fill="${h}">
    <circle cx="42" cy="48" r="25"/>
    <circle cx="158" cy="48" r="25"/>
    </g><path d="M42 98Q36 32 100 32t58 66z" fill="${h}"/>`,
    `<path d="M43 88Q40 33 100 32t57 56q-10-28-57-32-47 4-57 32z" fill="${h}"/><circle cx="58" cy="54" r="7" fill="${c}"/><circle cx="142" cy="54" r="7" fill="${c}"/>`
  ]
};
// [fur, belly, ears behind the head, extra marks on the face]
const ANIMALS = {
  bear: [
    '#a9744f',
    '#f2d3b0',
    c => `<circle cx="54" cy="50" r="19" fill="${c}"/><circle cx="146" cy="50" r="19" fill="${c}"/>
    <circle cx="54" cy="50" r="10" fill="#f2b8a0"/>
    <circle cx="146" cy="50" r="10" fill="#f2b8a0"/>`
  ],
  lion: [
    '#f5b041',
    '#fde3b0',
    c => {
      let s = '';
      for (let i = 0; i < 14; i++) {
        const a = (i * Math.PI) / 7;
        s += `<circle cx="${(100 + Math.cos(a) * 62).toFixed(1)}" cy="${(92 + Math.sin(a) * 58).toFixed(1)}" r="20" fill="${i % 2 ? '#c0641c' : '#d2762a'}"/>`;
      }
      return s;
    },
    c => `<circle cx="58" cy="52" r="13" fill="${c}"/><circle cx="142" cy="52" r="13" fill="${c}"/>`
  ],
  cat: [
    '#f39a4a',
    '#ffe9d2',
    c => `<path d="M46 74L44 22l40 24zM154 74l2-52-40 24z" fill="${c}"/>
    <path d="M53 60l-2-26 22 14zM147 60l2-26-22 14z" fill="#f8b7b0"/>`,
    () => `<path d="M86 40l4 14M100 38v16M114 40l-4 14" stroke="#c96a1c" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 104l-20-4M50 112l-20 4M150 104l20-4M150 112l20 4" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`
  ],
  mouse: [
    '#a9b4c4',
    '#eef2f7',
    c => `<circle cx="46" cy="44" r="29" fill="${c}"/><circle cx="154" cy="44" r="29" fill="${c}"/>
    <circle cx="46" cy="44" r="18" fill="#f8b7c4"/>
    <circle cx="154" cy="44" r="18" fill="#f8b7c4"/>`
  ],
  rabbit: [
    '#f4f0ee',
    '#ffffff',
    c => `<ellipse cx="74" cy="10" rx="15" ry="42" fill="${c}" transform="rotate(-8 74 40)"/><ellipse cx="126" cy="10" rx="15" ry="42" fill="${c}" transform="rotate(8 126 40)"/>
    <ellipse cx="74" cy="12" rx="7" ry="30" fill="#f8b7c4" transform="rotate(-8 74 40)"/>
    <ellipse cx="126" cy="12" rx="7" ry="30" fill="#f8b7c4" transform="rotate(8 126 40)"/>`
  ],
  monkey: [
    '#8a5a3a',
    '#f0cfa6',
    c => `<circle cx="42" cy="92" r="20" fill="${c}"/><circle cx="158" cy="92" r="20" fill="${c}"/>
    <circle cx="42" cy="92" r="11" fill="#f0cfa6"/>
    <circle cx="158" cy="92" r="11" fill="#f0cfa6"/>`,
    () => '<path d="M52 92Q52 58 80 62q20 4 20 14 0-10 20-14 28-4 28 30-2 30-48 34-46-4-48-34z" fill="#f0cfa6"/>'
  ],
  elephant: [
    '#93a5bd',
    '#c3cfdf',
    c => `<path d="M52 60Q2 40 4 92q4 44 50 34zM148 60q50-20 48 32-4 44-50 34z" fill="${c}"/>
    <path d="M48 72Q18 62 18 92q4 26 30 22zM152 72q30-10 30 20-4 26-30 22z" fill="#f3b9c3"/>`
  ],
  owl: [
    '#8d6e63',
    '#ffe6c4',
    c => `<path d="M50 62l-6-34 32 14zM150 62l6-34-32 14z" fill="${c}"/>`,
    () => '<circle cx="77" cy="94" r="24" fill="#ffe6c4"/><circle cx="123" cy="94" r="24" fill="#ffe6c4"/>'
  ]
};
// A wheelchair seen from the front, with the child sitting in it. It is drawn behind the body, so the arms and
// the clothes cover it naturally. Order, back to front: backrest, big wheels, seat, both legs, footrest, front wheels.
function drawWheelchair(skin, shoe) {
  const FRAME = '#4a5578';
  const bigWheel = x => `
    <g transform="translate(${x} 236)">
      <ellipse rx="17" ry="46" fill="#e8edf8" stroke="#2f3650" stroke-width="8"/>
      <ellipse rx="10" ry="36" fill="none" stroke="#9aa6c4" stroke-width="3"/>
      <path d="M0-36V36M-9-18L9 18M9-18L-9 18" stroke="#9aa6c4" stroke-width="2.5"/>
      <ellipse rx="4" ry="6" fill="${FRAME}"/>
    </g>`;
  const smallWheel = x => `
    <path d="M${x} 252v14" stroke="${FRAME}" stroke-width="5"/>
    <ellipse cx="${x}" cy="273" rx="6" ry="10" fill="#e8edf8" stroke="#2f3650" stroke-width="5"/>`;
  // knee, shin, white sock and shoe; the thigh points at us, so only the round knee is seen
  const sittingLeg = side => {
    const x = 100 + side * 14;
    return `
    <path d="M${x} 226v28" stroke="${skin}" stroke-width="17" stroke-linecap="round"/>
    <path d="M${x - 8.5} 240h17v14h-17z" fill="#fff"/>
    <ellipse cx="${x}" cy="225" rx="12" ry="10" fill="${skin}"/>
    <path d="M${x - 11} 266q-2-15 11-16 14 0 ${side > 0 ? 17 : 12} 12 1 4-4 4z" fill="${shoe}"/>`;
  };
  return `<g class="chair">
    <path d="M60 150v76M140 150v76" stroke="${FRAME}" stroke-width="8" stroke-linecap="round"/>
    <path d="M52 150h12M136 150h12" stroke="#2f3650" stroke-width="10" stroke-linecap="round"/>
    <rect x="58" y="160" width="84" height="66" rx="12" fill="#5b6790"/>
    ${bigWheel(48)}${bigWheel(152)}
    <rect x="58" y="214" width="84" height="16" rx="7" fill="#454f75"/>
    <path d="M74 228v42M126 228v42" stroke="${FRAME}" stroke-width="5"/>
    ${smallWheel(70)}${smallWheel(130)}
    ${sittingLeg(-1)}${sittingLeg(1)}
    <rect x="72" y="266" width="56" height="8" rx="4" fill="#2f3650"/>
  </g>`;
}

/* look: {hair, hc, skin, top, bot, glasses, chair, animal, adult:'maam'|'sir'|'shop'|'didi', cap} */
function drawPerson(L) {
  const A = L.animal && ANIMALS[L.animal];
  const ad = L.adult;
  const id = 'p' + ++uid;
  const sk = A ? A[0] : SKIN_TONES[L.skin == null ? 2 : L.skin];
  const sd = shade(sk, 0.84);
  const top = L.top || '#4f8df7';
  const td = shade(top, 0.82);
  const hc = L.hc || '#2d1b14';
  const girl = !ad && !A && (L.g != null ? !!L.g : GIRL_HAIR.has(L.hair));
  const hair = A ? ['', ''] : HAIR_DRAWINGS[L.hair || 'short'](hc, L.rib || '#ff4d6d');
  // grown-ups have a longer body
  const Y = ad ? 62 : 0; // adults: longer body
  const sh = 154;
  const el1 = ad ? 38 : 27;
  const fo = ad ? 34 : 25;
  const aw = ad ? 17 : 17;
  const ax = ad ? 32 : 28;
  const arm = (s, c) => {
    const x = 100 + s * ax;
    const slv = A ? sk : ad === 'maam' ? shade(top, 0.7) : top;
    return `<g class="arm ${c}" style="transform-origin:${x}px ${sh}px"><path d="M${x} ${sh}v${el1}" stroke="${A ? sk : sk}" stroke-width="${aw - 3}" stroke-linecap="round"/><path d="M${x} ${sh}v${ad === 'sir' || ad === 'shop' ? el1 : el1 * 0.62}" stroke="${slv}" stroke-width="${aw + 2}" stroke-linecap="round"/><g class="fore" style="transform-origin:${x}px ${sh + el1}px"><path d="M${x} ${sh + el1}v${fo}" stroke="${ad === 'sir' ? top : sk}" stroke-width="${aw - 3}" stroke-linecap="round"/><circle cx="${x}" cy="${sh + el1 + fo + 3}" r="${aw * 0.6}" fill="${sk}"/><path d="M${x - s * 6} ${sh + el1 + fo - 2}l${-s * 5} 5" stroke="${sk}" stroke-width="6.500" stroke-linecap="round"/>${ad === 'maam' ? `<path d="M${x - 8} ${sh + el1 + fo - 9}h16M${x - 8} ${sh + el1 + fo - 14}h16" stroke="#ffd54f" stroke-width="3"/>` : ''}</g>
    </g>`;
  };
  const leg = (s, c) => {
    const x = 100 + s * 14;
    const y0 = 204 + Y * 0.55;
    const y1 = 268 + Y;
    const cloth = ad === 'sir' || ad === 'shop' ? L.bot || '#3b4a7a' : null;
    return `<g class="leg ${c}" style="transform-origin:${x}px ${y0}px"><path d="M${x} ${y0}V${y1}" stroke="${cloth || sk}" stroke-width="${ad ? 21 : 17}" stroke-linecap="round"/>${!A && !ad ? `<path d="M${x - 8.5} ${y1 - 13}h17v13h-17z" fill="#fff"/>` : ''}<path d="M${x - 11} ${y1 + 12}q-2-15 11-16 14 0 ${s > 0 ? 17 : 12} 12 1 4-4 4z" fill="${A ? shade(sk, 0.7) : L.shoe || '#3a2a4a'}"/>
    </g>`;
  };
  // the clothes: saree, shirt, shopkeeper's apron, animal scarf, girl's dress or boy's uniform
  let body = '';
  if (ad === 'maam')
    body = `<path d="M70 146q30-14 60 0l8 62-4 116H66l-4-116z" fill="${top}"/>
    <path d="M66 312h68l1 12H65z" fill="#ffd54f"/><path d="M74 147q26-9 52 0l-3 34H77z" fill="${shade(top, 0.7)}"/><path d="M128 142q14 6 10 30L80 236l-14 88-2-90Q96 196 118 146z" fill="${shade(top, 1.18)}"/>
    <path d="M128 142q8 4 9 12L78 230l-13 84" fill="none" stroke="#ffd54f" stroke-width="5"/><path d="M134 156q16 36 10 120l-12 2q2-70-8-106z" fill="${shade(top, 1.18)}"/>
    <path d="M144 268l-13 3" stroke="#ffd54f" stroke-width="6"/>`;
  else if (ad)
    body = `<path d="M68 148q32-12 64 0l3 92H65z" fill="${top}"/>${
      ad === 'shop'
        ? `<path d="M78 164h44l8 92H70z" fill="#fff"/>
    <path d="M78 164l6-22M122 164l-6-22" stroke="#fff" stroke-width="6"/>
    <rect x="84" y="204" width="32" height="18" rx="4" fill="#ffe0e6"/>`
        : `<path d="M88 144l12 14 12-14-12-5z" fill="#fff"/><path d="M96 158h8l5 44-9 9-9-9z" fill="${L.rib || '#c0392b'}"/>
    <path d="M66 236h68v9H66z" fill="#2b2233"/>`
    }`;
  else if (A)
    body = `<path d="M70 150q30-14 60 0 14 40 2 68-32 12-64 0-12-28 2-68z" fill="${sk}"/><ellipse cx="100" cy="188" rx="23" ry="28" fill="${A[1]}"/>${L.top ? `<path d="M72 148q28 14 56 0l4 13q-32 14-64 0z" fill="${top}"/><path d="M120 160l14 22-20-6z" fill="${td}"/>` : ''}`;
  else if (girl)
    body = `<path d="M74 146q26-10 52 0l2 26H72z" fill="#fff"/><path d="M76 158l-14 66q38 14 76 0l-14-66q-24 10-48 0z" fill="${top}"/><path d="M80 146h9v18h-9zM111 146h9v18h-9z" fill="${top}"/><path d="M62 224q38 14 76 0l-2-10q-36 13-72 0z" fill="${td}"/><path d="M75 174q25 9 50 0l1 6q-26 9-52 0z" fill="${td}"/>
    <path d="M88 143l12 11 12-11" fill="none" stroke="#dfe6f2" stroke-width="5" stroke-linejoin="round"/>`;
  else
    body = `<path d="M66 194h68l4 32h-32l-6-14-6 14H62z" fill="${L.bot || '#36467a'}"/><path d="M70 148q30-12 60 0l4 50q-34 9-68 0z" fill="${top}"/>
    <path d="M87 144l13 13 13-13" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="100" cy="170" r="2.600" fill="#fff"/>
    <circle cx="100" cy="184" r="2.600" fill="#fff"/><path d="M66 188q34 9 68 0l.6 10q-34 9-69 0z" fill="${td}"/>`;
  const face =
    A && L.animal === 'elephant'
      ? `<path d="M88 104q12-6 24 0 4 26-2 42-2 12 10 10l2 10q-26 6-26-20 0-24-8-42z" fill="${shade(sk, 0.92)}"/><path d="M91 118h18M92 128h17M92 138h16" stroke="${sd}" stroke-width="2.500"/>`
      : A
        ? `<ellipse cx="100" cy="114" rx="25" ry="19" fill="${A[1]}"/><path d="M92 101h16q0 9-8 10-8-1-8-10z" fill="${L.animal === 'owl' ? '#f39c12' : '#3a2420'}"/>`
        : `<path d="M96 104q4 5 9 1" fill="none" stroke="${shade(sk, 0.7)}" stroke-width="3" stroke-linecap="round"/>`;
  const my = A ? (L.animal === 'elephant' ? 120 : 118) : 116;
  const mx = A && L.animal === 'elephant' ? 128 : 100;
  const head = `<g class="head" style="transform-origin:100px 140px">
      <g class="hd">${A ? A[2](sk) : hair[0]}${A ? '' : `<circle cx="44" cy="98" r="11" fill="${sk}"/><circle cx="156" cy="98" r="11" fill="${sk}"/><circle cx="44" cy="99" r="5.500" fill="${sd}"/><circle cx="156" cy="99" r="5.500" fill="${sd}"/>`}<path d="M43 88Q42 38 100 38t57 50q0 34-24 48-14 9-33 9t-33-9Q43 122 43 88z" fill="${sk}"/>${A && A[3] ? A[3](sk) : ''}${girl || ad === 'maam' ? '<circle cx="44" cy="112" r="3.500" fill="#ffd54f"/><circle cx="156" cy="112" r="3.500" fill="#ffd54f"/>' : ''}<g class="ck">
          <ellipse cx="62" cy="113" rx="10" ry="6.500" fill="#ff6b6b" opacity=".34"/>
          <ellipse cx="138" cy="113" rx="10" ry="6.500" fill="#ff6b6b" opacity=".34"/>
        </g>${eyes(100, 94, 24, 0.92, A ? '#3a2420' : '#5a3118')}<g class="br" stroke="${A ? shade(sk, 0.6) : shade(hc, 0.9)}" stroke-width="4.500" stroke-linecap="round" fill="none">
        <path class="bl" d="M64 73q11-7 22-2"/>
        <path class="bR" d="M114 71q11-5 22 2"/>
      </g>${face}<g>${mouths(mx, my, A && L.animal !== 'elephant' ? 0.72 : 0.92)}</g>${ad === 'sir' ? `<path d="M80 111q10-9 20-3 10-6 20 3-10 5-20 1-10 4-20-1z" fill="${hc}"/>` : ''}${ad === 'maam' ? '<circle cx="100" cy="66" r="4.500" fill="#d3263f"/>' : ''}${A ? '' : hair[1]}${
        L.glasses
          ? `<g fill="#fff" fill-opacity=".18" stroke="#374151" stroke-width="4">
      <circle cx="76" cy="95" r="19"/>
      <circle cx="124" cy="95" r="19"/>
      <path d="M95 93q5-4 10 0" fill="none"/>
    </g>`
          : ''
      }${L.cap ? `<path d="M44 70Q48 26 100 26t56 44q-56-16-112 0z" fill="${L.cap}"/><path d="M130 58q40 0 48 16-30 0-50-4z" fill="${shade(L.cap, 0.8)}"/>` : ''}<path class="tear" d="M66 112q-7 11 0 14 7-3 0-14z" fill="#6cc5ff"/>
    </g>
    </g>`;
  const H = 290 + Y;
  return `<svg viewBox="-10 -34 220 ${H + 38}" class="pp ${ad ? 'adult' : ''} ${L.chair ? 'whl' : ''}"><ellipse class="shd" cx="100" cy="${H - 8}" rx="${ad ? 52 : 46}" ry="8" fill="#000" opacity=".16"/><g class="bod" style="transform-origin:100px ${H - 10}px">${ad === 'maam' ? leg(-1, 'L').replace(/stroke="[^"]+"/, 'stroke="none"') + leg(1, 'R').replace(/stroke="[^"]+"/, 'stroke="none"') : L.chair ? drawWheelchair(sk, L.shoe || '#3a2a4a') : leg(-1, 'L') + leg(1, 'R')}<g class="tor" style="transform-origin:100px 204px"><path d="M88 134h24v20H88z" fill="${sd}"/>${arm(-1, 'L')}${body}${arm(1, 'R')}${head}</g>
    </g>
    </svg>`;
}
