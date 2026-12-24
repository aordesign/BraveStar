/*
  PLACES: the backgrounds. Each is drawn 400 wide and 860 high and sits on the bottom edge of the screen.
  People stand between y = 700 and y = 760.
*/
/* ===================== places. viewBox 400 x 860, bottom-anchored; people stand on y = 700..760 ===================== */
const cloud = (
  x,
  y,
  s,
  c
) => `<g class="cl ${c || ''}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 30q-22 0-20-18 2-16 20-14 6-22 30-20 20 2 24 20 20-6 28 10 6 22-16 22z" fill="#fff" opacity=".92"/>
    </g>`;
const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-7 0l3-70h8l3 70z" fill="#8a5a3a"/>
    <g class="leaf"><circle cy="-96" r="42" fill="${c || '#4fb56a'}"/><circle cx="-28" cy="-78" r="28" fill="${shade(c || '#4fb56a', 0.92)}"/><circle cx="28" cy="-78" r="28" fill="${shade(c || '#4fb56a', 0.92)}"/>
      <circle cx="-12" cy="-108" r="14" fill="#fff" opacity=".14"/>
    </g>
    </g>`;
const sky = (
  a,
  b,
  id = 'sk' + ++uid
) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    </defs><rect y="-400" width="400" height="1260" fill="url(#${id})"/>`;
const room = (w, f, d) =>
  `<rect y="-400" width="400" height="1040" fill="${w}"/><rect y="640" width="400" height="220" fill="${f}"/><path d="M0 640h400v12H0z" fill="${d}"/>`;
const windowPane = (x, y) => `<g transform="translate(${x} ${y})">
    <rect x="-6" y="-6" width="92" height="112" rx="8" fill="#fff"/>
    <rect width="80" height="100" fill="#aee0ff"/>
    <circle cx="58" cy="26" r="12" fill="#ffe27a"/>
    <path d="M0 74q22-20 44-6t36-8v40H0z" fill="#8fd58a"/>
    <path d="M40 0v100M0 50h80" stroke="#fff" stroke-width="5"/>
    </g>`;
const flags = (y, n) => {
  let s = `<path d="M0 ${y}q200 46 400 0" fill="none" stroke="#fff" stroke-width="3"/>`;
  for (let i = 0; i < 11; i++) {
    const x = 14 + i * 36;
    const yy = y + 46 * (1 - Math.pow((x + 8 - 200) / 200, 2)) * 0.5;
    s += `<path class="flg" style="transform-origin:${x + 10}px ${yy}px" d="M${x} ${yy}h22l-11 24z" fill="${['#ff4d6d', '#ffb300', '#22a06b', '#4f8df7', '#8e5bd0'][i % 5]}"/>`;
  }
  return s;
};
// one drawing for each place in the story
const PLACES = {
  gate: () =>
    sky('#7cc8ff', '#e6f6ff') +
    cloud(40, 250, 1.1) +
    cloud(260, 190, 0.9, 'b') +
    `<circle cx="340" cy="150" r="36" fill="#ffe27a"/>
    <path d="M0 560q100-60 200-20t200-20v340H0z" fill="#9bdc8f"/>
    <g transform="translate(200 640)">
      <rect x="-130" y="-190" width="260" height="190" fill="#ffd9a0"/>
      <path d="M-148-186h296l-34-56h-228z" fill="#e4574f"/>
      <rect x="-26" y="-92" width="52" height="92" rx="26" fill="#8a4b2a"/>
      <g fill="#8fd3ff" stroke="#fff" stroke-width="6">
        <rect x="-106" y="-150" width="46" height="46"/>
        <rect x="60" y="-150" width="46" height="46"/>
        <rect x="-106" y="-76" width="46" height="46"/>
        <rect x="60" y="-76" width="46" height="46"/>
      </g>
      <circle cy="-154" r="22" fill="#fff" stroke="#e4574f" stroke-width="6"/>
      <path d="M0-166v12l9 6" stroke="#333" stroke-width="4" fill="none"/>
    </g>` +
    tree(34, 660, 1.1) +
    tree(368, 664, 1.2, '#5cc07a') +
    `<path d="M150 640h100l110 220H40z" fill="#f3d9b1"/>
    <path d="M0 700h40V600H0zM360 700h40V600h-40z" fill="#c96b4a"/>
    <path d="M0 600h44v-10H0zM356 600h44v-10h-44z" fill="#a9523a"/>`,
  class: () =>
    room('#fff0d2', '#e5bd8e', '#cf9f6c') +
    `<g fill="#d7a877" opacity=".5"><path d="M0 700h400v5H0zM0 770h400v6H0z"/></g>` +
    windowPane(14, 340) +
    `<rect x="120" y="330" width="256" height="160" rx="8" fill="#a8713f"/>
    <rect x="132" y="342" width="232" height="136" fill="#2f7d5b"/>
    <path d="M150 470h40" stroke="#fff" stroke-width="6"/>
    <g transform="translate(20 480)">
      <rect width="78" height="60" rx="4" fill="#fff"/>
      <circle cx="24" cy="26" r="13" fill="#ff7aa8"/>
      <path d="M44 46l14-26 14 26z" fill="#5fb0ff"/>
    </g>
    <path d="M20 230h360" stroke="#fff" stroke-width="3"/>` +
    flags(218) +
    `<g transform="translate(330 600)">
      <rect x="-6" width="60" height="44" rx="4" fill="#c98a4b"/>
      <path d="M4 0q20-60 40 0" fill="#5fb865"/>
    </g>`,
  park: () =>
    sky('#8bd4ff', '#eafaff') +
    `<circle cx="66" cy="180" r="34" fill="#ffe27a"/>` +
    cloud(230, 210, 1.1) +
    cloud(90, 300, 0.8, 'b') +
    `<path d="M0 540q110-70 220-20t180-30v370H0z" fill="#b5e8a3"/><path d="M0 620q130-40 400-6v246H0z" fill="#8fd67f"/>` +
    tree(48, 640, 1.35) +
    `<g transform="translate(300 640)">
      <path d="M-50 0v-150h50V0M-50-60h50M-50-100h50M-50-30h50" stroke="#7a86c9" stroke-width="9" fill="none"/>
      <path d="M0-150q40 20 62 90t44 64" stroke="#ff7a5c" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M-62-150h74l-37-34z" fill="#ffb300"/>
    </g>
    <g transform="translate(170 640)">
      <path d="M-54 0l22-140 22 140M54 0L32-140 10 0M-32-140h64" stroke="#e4574f" stroke-width="8" fill="none" stroke-linecap="round"/>
      <g class="swg" style="transform-origin:0px -140px">
        <path d="M-10-140v90M12-140v90" stroke="#666" stroke-width="3"/>
        <rect x="-18" y="-52" width="38" height="8" rx="4" fill="#ffb300"/>
      </g>
    </g>`,
  canteen: () =>
    room('#ffe3d3', '#d9e6f2', '#b9cde0') +
    windowPane(290, 330) +
    `<g transform="translate(20 330)">
      <rect width="230" height="110" rx="12" fill="#e4574f"/>
      <rect x="12" y="12" width="206" height="86" rx="6" fill="#fff7ea"/>
      <g font-size="38" class="emo">
        <text x="26" y="70">🍎</text>
        <text x="76" y="70">🥪</text>
        <text x="126" y="70">🥭</text>
        <text x="172" y="70">🥛</text>
      </g>
    </g>
    <path d="M0 520h400v18H0z" fill="#c98a4b"/>
    <path d="M12 538h376v102H12z" fill="#e8b57c"/>
    <g fill="#d79d60">
      <path d="M40 556h90v66H40zM156 556h90v66h-90zM272 556h90v66h-90z"/>
    </g>`,
  music: () =>
    room('#e6dcff', '#c9a37a', '#a9825a') +
    windowPane(20, 330) +
    `<g transform="translate(140 470)">
      <rect width="230" height="170" rx="10" fill="#5a2f22"/>
      <rect x="10" y="62" width="210" height="34" fill="#fff"/><path d="${Array.from({ length: 12 }, (_, i) => `M${26 + i * 17} 62v34`).join('')}" stroke="#999" stroke-width="2"/>
      <g fill="#222">${[20, 37, 71, 88, 105, 139, 156, 190].map(x => `<rect x="${x + 6}" y="62" width="10" height="21"/>`).join('')}</g>
    </g>
    <g fill="#7c5cff" opacity=".6" font-size="54">
      <text x="150" y="400" class="fl1">♪</text>
      <text x="250" y="350" class="fl2">♫</text>
      <text x="330" y="420" class="fl1">♩</text>
    </g>`,
  garden: () =>
    sky('#a4e0ff', '#f2fbe9') +
    cloud(60, 220, 1) +
    cloud(280, 300, 0.8, 'b') +
    `<path d="M0 560q100-50 200-10t200-10v320H0z" fill="#a9e29a"/>` +
    tree(350, 630, 1.4, '#46a862') +
    tree(30, 640, 1.1, '#5cc07a') +
    `<path d="M0 640h400v220H0z" fill="#8ed27c"/>${Array.from(
      { length: 14 },
      (_, i) => `<g transform="translate(${16 + i * 28} ${636 - (i % 3) * 8})">
    <path d="M0 0v26" stroke="#3a9d55" stroke-width="4"/><g class="leaf" fill="${['#ff5ca8', '#ffb300', '#8e5bd0', '#ff7043'][i % 4]}">
    <circle cx="-7" r="7"/>
    <circle cx="7" r="7"/>
    <circle cy="-7" r="7"/>
    <circle cy="7" r="7"/>
    <circle r="5" fill="#fff3b0"/>
    </g>
    </g>`
    ).join('')}<g class="bfly" font-size="30"><text class="emo">🦋</text></g>`,
  art: () =>
    room('#d9f2ee', '#efe2c8', '#d9c7a2') +
    `<g transform="translate(24 320)">
      <rect width="160" height="120" fill="#fff" stroke="#f2b705" stroke-width="8"/>
      <path d="M4 90q40-60 76-20t76-10v56H4z" fill="#7ccf8a"/>
      <circle cx="120" cy="34" r="16" fill="#ff8a3d"/>
    </g>
    <g transform="translate(222 300)">
      <rect width="140" height="150" fill="#fff" stroke="#4f8df7" stroke-width="8"/>
      <circle cx="70" cy="66" r="32" fill="#ffd24a"/>
      <path d="M56 70q14 16 28 0" stroke="#7a4b00" stroke-width="5" fill="none"/>
      <circle cx="60" cy="58" r="4"/>
      <circle cx="80" cy="58" r="4"/>
      <path d="M24 126h92" stroke="#e0458f" stroke-width="10" stroke-linecap="round"/>
    </g>
    <path d="M0 540h400v20H0z" fill="#b98350"/>
    <g transform="translate(40 540)">${['#ff4d6d', '#ffb300', '#22a06b', '#4f8df7', '#8e5bd0'].map((c, i) => `<path d="M${i * 66}-34h34l-4 34h-26z" fill="${c}"/><ellipse cx="${17 + i * 66}" cy="-34" rx="17" ry="5" fill="${shade(c, 1.25)}"/>`).join('')}</g>`,
  sports: () =>
    sky('#6fc3ff', '#dff4ff') +
    flags(200) +
    cloud(220, 300, 0.9) +
    `<path d="M0 560h400v300H0z" fill="#7ecb72"/>
    <path d="M0 660h400v200H0z" fill="#e27a55"/>
    <path d="M0 700h400M0 750h400M0 806h400" stroke="#fff" stroke-width="5"/>
    <g transform="translate(20 560)">${[0, 1, 2]
      .map(
        r =>
          `<rect y="${-40 - r * 34}" x="${r * 10}" width="${360 - r * 20}" height="34" fill="${['#c9d6ea', '#b4c5de', '#9fb4d2'][r]}"/>${Array.from(
            { length: 11 - r },
            (
              _,
              i
            ) => `<g class="fan" style="animation-delay:${((i * 7 + r * 3) % 9) * -0.11}s"><circle cx="${26 + r * 14 + i * 32}" cy="${-46 - r * 34}" r="11" fill="${SKIN_TONES[(i + r) % 5]}"/><path d="M${15 + r * 14 + i * 32} ${-48 - r * 34}q11-18 22 0z" fill="#2d1b14"/>
    </g>`
          ).join('')}`
      )
      .join('')}</g>`,
  library: () =>
    room('#f6e2c4', '#b98d64', '#9b7149') +
    [0, 1, 2]
      .map(
        r => `<g transform="translate(14 ${300 + r * 112})">
    <rect width="372" height="104" fill="#8a5a36"/>
    <rect x="8" y="8" width="356" height="86" fill="#6d4427"/>${Array.from({ length: 17 }, (_, i) => {
      const h = 56 + ((i * 7 + r * 11) % 24);
      const c = ['#e4574f', '#ffb300', '#4f8df7', '#22a06b', '#8e5bd0', '#ff7ab6'][(i * 5 + r * 2) % 6];
      return `<rect x="${12 + i * 20.6}" y="${94 - h}" width="17" height="${h}" rx="2" fill="${c}"/><path d="M${14 + i * 20.6} ${104 - h}h13" stroke="#fff" stroke-width="3" opacity=".6"/>`;
    }).join('')}</g>`
      )
      .join(''),
  zoo: () =>
    sky('#93dcff', '#eefbe6') +
    `<circle cx="330" cy="170" r="34" fill="#ffe27a"/>` +
    cloud(60, 230, 1) +
    `<path d="M0 520q90-80 200-20t200-30v390H0z" fill="#b9e3a0"/>` +
    tree(40, 620, 1.5, '#3f9d5d') +
    tree(366, 616, 1.3, '#57b56f') +
    `<g transform="translate(200 600)">
      <path d="M-110 0v-170h26V0zM84 0v-170h26V0z" fill="#a9713f"/>
      <path d="M-130-170h260v-46q-130-34-260 0z" fill="#2f9e6b"/>
      <g font-size="40" class="emo">
        <text x="-108" y="-180">🦁</text>
        <text x="-50" y="-190">🐘</text>
        <text x="10" y="-190">🐵</text>
        <text x="66" y="-180">🦜</text>
      </g>
    </g>
    <path d="M0 630h400v230H0z" fill="#f0d9a8"/>`,
  space: () =>
    sky('#1b1464', '#5b3fb8') +
    `<g fill="#fff">${Array.from({ length: 46 }, (_, i) => `<circle class="tw" style="animation-delay:${-i * 0.13}s" cx="${(i * 89) % 400}" cy="${60 + ((i * 53) % 480)}" r="${1 + (i % 3)}"/>`).join('')}</g>
    <g transform="translate(310 240)">
      <circle r="44" fill="#ff9f68"/>
      <ellipse rx="76" ry="15" fill="none" stroke="#ffe0a8" stroke-width="8" transform="rotate(-16)"/>
    </g>
    <circle cx="70" cy="330" r="24" fill="#6fd3e8"/>
    <path d="M0 620q90-50 200-24t200-20v284H0z" fill="#b7a7e6"/>
    <g fill="#9c8ad6">
      <ellipse cx="80" cy="700" rx="40" ry="12"/>
      <ellipse cx="320" cy="680" rx="30" ry="9"/>
      <ellipse cx="210" cy="800" rx="50" ry="14"/>
    </g>`,
  stage: () => `<rect y="-400" width="400" height="1060" fill="#4a1d57"/>
    <g class="beam" style="transform-origin:60px 160px">
      <path d="M60 160l60 480h120z" fill="#fff6c9" opacity=".2"/>
    </g>
    <g class="beam b" style="transform-origin:340px 160px">
      <path d="M340 160l-60 480H160z" fill="#ffd1f0" opacity=".2"/>
    </g><path d="M0-400h400v590${Array.from({ length: 10 }, () => 'q-20 34-40 0').join('')}z" fill="#c2273f"/>
    <path d="M0 170h66q-4 280-46 480H0zM400 170h-66q4 280 46 480h20z" fill="#d8344d"/>
    <path d="M20 180q0 270-14 460M44 180q0 270-24 460M380 180q0 270 14 460M356 180q0 270 24 460" stroke="#a81d35" stroke-width="5" fill="none"/>
    <path d="M0 640h400v220H0z" fill="#c98f5a"/>
    <path d="M0 640h400v14H0z" fill="#a56f3f"/>
    <path d="M0 700h400M0 760h400" stroke="#b37c49" stroke-width="4"/>
    <g>${Array.from({ length: 9 }, (_, i) => `<circle class="tw" style="animation-delay:${-i * 0.3}s" cx="${24 + i * 44}" cy="652" r="7" fill="#ffe27a"/>`).join('')}</g>`,
  night: () =>
    sky('#0f1b4c', '#3e4fa3') +
    `<g fill="#fff">${Array.from({ length: 40 }, (_, i) => `<circle class="tw" style="animation-delay:${-i * 0.17}s" cx="${(i * 97) % 400}" cy="${50 + ((i * 61) % 460)}" r="${1 + (i % 3)}"/>`).join('')}</g>
    <circle cx="318" cy="210" r="42" fill="#fff3c4"/>
    <circle cx="302" cy="200" r="38" fill="#24357a"/>
    <path d="M0 600q100-50 200-16t200-16v292H0z" fill="#2b4a7f"/>
    <path d="M0 650h400v210H0z" fill="#23406f"/>`,
  sea: () =>
    sky('#36b9e6', '#0b6fa8') +
    `<g fill="#fff" opacity=".5">${Array.from({ length: 16 }, (_, i) => `<circle class="bubl" style="animation-delay:${-i * 0.7}s" cx="${(i * 71) % 400}" cy="820" r="${4 + (i % 5)}"/>`).join('')}</g>
    <path d="M0 700q100-30 200 0t200-6v166H0z" fill="#f2d79b"/>
    <g class="weed" stroke-width="12" stroke-linecap="round" fill="none">
      <path d="M40 760q-20-50 0-90t0-90" stroke="#2f9e6b"/>
      <path d="M356 760q20-50 0-90t4-70" stroke="#22a06b"/>
    </g>
    <g font-size="34" class="emo">
      <text x="300" y="750">🐚</text>
      <text x="90" y="780">🪸</text>
    </g>`
};
// floor colour, continued below the drawing on long screens
const FLOOR = {
  gate: '#f3d9b1',
  class: '#e5bd8e',
  park: '#8fd67f',
  canteen: '#d9e6f2',
  music: '#c9a37a',
  garden: '#8ed27c',
  art: '#efe2c8',
  sports: '#e27a55',
  library: '#b98d64',
  zoo: '#f0d9a8',
  space: '#b7a7e6',
  stage: '#c98f5a',
  night: '#23406f',
  sea: '#f2d79b'
};
function drawPlace(k) {
  const g =
    k === 'gate'
      ? '<rect y="855" width="400" height="500" fill="#9bdc8f"/><path d="M40 855h320l250 500H-210z" fill="#f3d9b1"/>'
      : `<rect y="855" width="400" height="500" fill="${FLOOR[k]}"/>`;
  return `<svg class="bg" viewBox="0 0 400 860" preserveAspectRatio="xMidYMax slice">${(PLACES[k] || PLACES.park)()}${g}</svg>`;
}
