/*
  THE GROWING WORLD on the home screen: one new thing for every day played, 120 in all.

  The first day of a chapter adds a landmark; the other nine add small things around it. Land that has not been
  reached is hidden by clouds. The drawing is 1600 wide, which is four phone screens.
*/
/* ===================== the world that grows: one new thing for every day played ===================== */
const emojiSvg = (e, s) => `<text font-size="${s}" text-anchor="middle" class="emo">${e}</text>`;
const LANDMARKS = [
  // the big building of each chapter
  () => `<rect x="-54" y="-86" width="108" height="86" fill="#ffd9a0"/>
    <path d="M-62-84h124l-16-28h-92z" fill="#e4574f"/>
    <rect x="-12" y="-42" width="24" height="42" rx="12" fill="#8a4b2a"/>
    <g fill="#8fd3ff" stroke="#fff" stroke-width="3">
      <rect x="-44" y="-68" width="20" height="20"/>
      <rect x="24" y="-68" width="20" height="20"/>
    </g>
    <circle cy="-97" r="9" fill="#fff" stroke="#c43f38" stroke-width="3"/>
    <path d="M0-102v5l4 3" stroke="#333" stroke-width="2" fill="none"/>`,
  () =>
    `<rect x="-52" y="-100" width="104" height="100" fill="#9fd0ff"/>
    <path d="M-58-100h116v-10h-116z" fill="#4f7fe0"/>
    <g fill="#fff8d6" stroke="#fff" stroke-width="3">` +
    [-40, -12, 16].map(x => [-90, -56].map(y => `<rect x="${x}" y="${y}" width="22" height="22"/>`).join('')).join('') +
    '</g><rect x="-11" y="-28" width="22" height="28" fill="#36467a"/>',
  () => `<path d="M-46 0v-74h26V0M-46-30h26M-46-52h26" stroke="#7a86c9" stroke-width="6" fill="none"/>
    <path d="M-20-74q24 8 34 44t26 30" stroke="#ff7a5c" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M-54-74h42l-21-20z" fill="#ffb300"/>`,
  () =>
    `<path d="M-48 0v-60h96V0z" fill="#ffe8cf"/>
    <path d="M-56-58h112l-10-26h-92z" fill="#ff4d6d"/>
    <path d="M-36-84l-4 26M-12-84l-2 26M12-84l2 26M36-84l4 26" stroke="#fff" stroke-width="8"/>
    <rect x="-36" y="-42" width="44" height="24" fill="#7a4a2a"/>
    <g transform="translate(26 -14)">` +
    emojiSvg('🥪', 24) +
    '</g>',
  () =>
    `<path d="M-50 0a50 62 0 0 1 100 0z" fill="#b99cf5"/>
    <path d="M-30 0a30 40 0 0 1 60 0z" fill="#5b3a9c"/>
    <g transform="translate(0 -14)">` +
    emojiSvg('🎹', 28) +
    '</g><g transform="translate(0 -74)">' +
    emojiSvg('🎵', 24) +
    '</g>',
  () =>
    `<path d="M-54 0v-46q54-60 108 0V0z" fill="#d4f7e8" stroke="#3fb38a" stroke-width="5"/>
    <path d="M-18-72V0M18-72V0M-54-40h108" stroke="#3fb38a" stroke-width="4"/>
    <g transform="translate(-34 -6)">` +
    emojiSvg('🌷', 22) +
    '</g><g transform="translate(0 -6)">' +
    emojiSvg('🌻', 26) +
    '</g><g transform="translate(34 -6)">' +
    emojiSvg('🌺', 22) +
    '</g>',
  () =>
    '<rect x="-48" y="-78" width="96" height="78" fill="#fff"/><g>' +
    ['#ff4d6d', '#ffb300', '#22a06b', '#4f8df7', '#8e5bd0']
      .map((c, i) => `<circle cx="${-34 + i * 17}" cy="${-56 + (i % 2) * 24}" r="12" fill="${c}"/>`)
      .join('') +
    '</g><path d="M-56-78h112l-56-30z" fill="#17a2b8"/><rect x="-10" y="-26" width="20" height="26" fill="#e0458f"/>',
  () =>
    `<path d="M-60 0h120l-12-20h-96z" fill="#e27a55"/>
    <path d="M-44-20v-56h88v56M-44-76l-10 14M44-76l10 14" stroke="#fff" stroke-width="6" fill="none"/>
    <path d="M-44-60h88M-44-42h88M-22-76v56M0-76v56M22-76v56" stroke="#ffffff99" stroke-width="1.500"/>
    <g transform="translate(16 -2)">` +
    emojiSvg('⚽', 20) +
    '</g>',
  () =>
    '<rect x="-32" y="-128" width="64" height="128" fill="#c98a5a"/><path d="M-40-126h80l-40-34z" fill="#7a4a2a"/><g>' +
    [0, 1, 2]
      .map(r =>
        ['#e4574f', '#ffb300', '#4f8df7', '#22a06b']
          .map((c, i) => `<rect x="${-24 + i * 12}" y="${-112 + r * 28}" width="10" height="22" fill="${c}"/>`)
          .join('')
      )
      .join('') +
    '</g><rect x="-10" y="-24" width="20" height="24" fill="#4a2c18"/>',
  () =>
    `<path d="M-56 0v-76h14V0zM42 0v-76h14V0z" fill="#a9713f"/>
    <path d="M-64-74h128v-24q-64-18-128 0z" fill="#2f9e6b"/>
    <g transform="translate(-28 -80)">` +
    emojiSvg('🦁', 22) +
    '</g><g transform="translate(0 -82)">' +
    emojiSvg('🐘', 22) +
    '</g><g transform="translate(28 -80)">' +
    emojiSvg('🐵', 22) +
    '</g><g transform="translate(0 -4)">' +
    emojiSvg('🦒', 46) +
    '</g>',
  () =>
    `<path d="M-52 0a52 56 0 0 1 104 0z" fill="#6f7fe8"/>
    <path d="M8-54l26-26 12 12-26 26z" fill="#d8def7"/>
    <circle cx="-18" cy="-22" r="8" fill="#ffe27a"/>
    <g transform="translate(-44 -44)">` +
    emojiSvg('🚀', 50) +
    '</g>',
  () =>
    `<path d="M-60 0v-88q60-44 120 0V0z" fill="#c2355f"/>
    <path d="M-44 0v-74q44-30 88 0V0z" fill="#4a1d57"/>
    <path d="M-44-74q0 50-14 74h26q6-40 4-86zM44-74q0 50 14 74H32q-6-40-4-86z" fill="#e4587d"/>
    <g transform="translate(0 -14)">` +
    emojiSvg('🎤', 26) +
    '</g><path d="' +
    starPath(0, -112, 16, 8) +
    '" fill="#ffd54f"/>'
];
const SMALL_ITEMS = {
  tree: () => tree(0, 0, 0.62),
  pine: () =>
    '<path d="M-3 0v-14h6V0z" fill="#8a5a3a"/><path d="M0-78l24 34h-12l18 30h-60l18-30h-12z" fill="#3f9d5d"/>',
  lamp: () =>
    '<path d="M-2 0v-58h4V0z" fill="#5c6b8a"/><circle cy="-64" r="10" fill="#fff3b0" stroke="#5c6b8a" stroke-width="3"/>',
  bench: () =>
    '<path d="M-24-20h48v6h-48zM-24-32h48v6h-48zM-18-14V0M18-14V0" fill="#c98a4b" stroke="#8a5a3a" stroke-width="3"/>',
  bed: () =>
    '<path d="M-28 0q28-14 56 0z" fill="#7a4a2a"/>' +
    ['#ff5ca8', '#ffb300', '#8e5bd0', '#ff7043']
      .map(
        (c, i) =>
          `<g class="leaf"><path d="M${-18 + i * 12} -4v-14" stroke="#3a9d55" stroke-width="3"/><circle cx="${-18 + i * 12}" cy="-20" r="7" fill="${c}"/><circle cx="${-18 + i * 12}" cy="-20" r="3" fill="#fff3b0"/></g>`
      )
      .join(''),
  pond: () =>
    `<ellipse rx="42" ry="13" fill="#7ccdf5"/>
    <ellipse cx="-8" cy="-2" rx="20" ry="4" fill="#c9ecff"/>
    <g transform="translate(6 2)">` +
    emojiSvg('🦆', 20) +
    '</g>',
  flag: () => `<path d="M-2 0v-86h4V0z" fill="#8a94ad"/>
    <path class="flg" style="transform-origin:2px -76px" d="M2-86l34 10-34 12z" fill="#ff4d6d"/>`,
  swing: () => `<path d="M-28 0l10-56 10 56M28 0L18-56 8 0M-18-56h36" stroke="#e4574f" stroke-width="4" fill="none"/>
    <g class="swg" style="transform-origin:0px -56px">
      <path d="M-6-56v38M6-56v38" stroke="#666" stroke-width="2"/>
      <rect x="-9" y="-20" width="18" height="4" fill="#ffb300"/>
    </g>`,
  bridge: () => `<path d="M-34 0q34-34 68 0" fill="none" stroke="#a9713f" stroke-width="9"/>
    <path d="M-34-12q34-34 68 0" fill="none" stroke="#c98a4b" stroke-width="4"/>`,
  hut: () => `<rect x="-20" y="-32" width="40" height="32" fill="#ffe0a8"/>
    <path d="M-27-30h54L0-56z" fill="#8e5bd0"/>
    <rect x="-6" y="-18" width="12" height="18" fill="#8a4b2a"/>`
};
// the nine small things of each chapter: a name from SMALL_ITEMS, or an emoji
const TOWN_ITEMS = [
  ['tree', 'bed', '🐕', 'lamp', 'bench', '🚲', 'flag', '🐿️', '🎈'],
  ['pine', '🪴', 'bed', '🐈', 'lamp', '📚', 'tree', '🔔', 'bench'],
  ['swing', 'tree', '🪁', '🐇', 'bench', '⛱️', 'bed', '🛴', 'lamp'],
  ['🥕', 'bench', '🐓', 'tree', '🍉', 'lamp', '🧺', 'bed', '🍦'],
  ['🥁', 'pine', '🎷', 'lamp', '🐦', 'bed', '🎻', 'tree', '🪇'],
  ['pond', '🐸', 'tree', '🦋', 'bed', 'bridge', '🐝', '🍄', '🐢'],
  ['🎨', 'bed', '🌈', 'tree', '🖼️', 'lamp', '🦚', 'hut', '🪅'],
  ['🏀', 'flag', '🏏', 'tree', '🏆', 'bench', '🎯', '🛹', 'lamp'],
  ['🦉', 'pine', 'lamp', 'bench', '🐌', '🗺️', 'tree', '🕯️', 'bed'],
  ['🦓', 'tree', '🦜', '🐫', 'pond', '🦘', 'pine', '🐊', '🦩'],
  ['🛸', 'lamp', '🔭', '👽', 'hut', '🛰️', '🪐', '🤖', '☄️'],
  ['🎪', 'bed', '🎡', 'lamp', '🎠', 'flag', '🎆', 'tree', '🎉']
];
// n = days finished; fresh = let the newest thing drop from the sky
function drawTown(n, fresh) {
  let g =
    '<path d="M0 560' +
    Array.from({ length: 8 }, (_, i) => `q50 ${i % 2 ? 26 : -46} 100 ${i % 2 ? 14 : -10}t100 ${i % 2 ? -14 : 10}`).join(
      ''
    ) +
    `V900H0z" fill="#b5e8a3"/>
    <path d="M0 636q200-22 400 0t400 0 400 0 400 0v700H0z" fill="#8fd67f"/>
    <path d="M0 742q200-30 400 0t400 0 400 0 400 0v46q-200 30-400 0t-400 0-400 0-400 0z" fill="#f0d9a8"/>`;
  const it = [];
  for (let d = 1; d <= Math.min(n, 120); d++) {
    const ch = Math.floor((d - 1) / 10);
    const q = (d - 1) % 10;
    const x0 = 68 + ch * 133;
    const nw = fresh && d === n ? ' class="it newit"' : ' class="it"';
    if (!q)
      it.push([
        655,
        `<g transform="translate(${x0} 655)"><g${nw}><g transform="scale(1.120)">${LANDMARKS[ch]()}</g></g></g>`
      ]);
    else {
      const k = TOWN_ITEMS[ch][q - 1];
      const x = x0 + [-52, 48, -26, 56, 12, -58, 30, -8, 58][q - 1];
      const y = [664, 668, 700, 704, 716, 712, 690, 726, 730][q - 1];
      it.push([
        y,
        `<g transform="translate(${x} ${y})"><g${nw}>${SMALL_ITEMS[k] ? SMALL_ITEMS[k]() : emojiSvg(k, 34)}</g></g>`
      ]);
    }
  }
  // things further down are nearer, so they are drawn last
  it.sort((a, b) => a[0] - b[0]);
  g += it.map(x => x[1]).join('');
  const c = Math.ceil(Math.max(1, n) / 10);
  if (c < 12)
    g += `<g opacity=".92">${Array.from({ length: 12 - c }, (_, i) => cloud(c * 133 + 10 + i * 133, 590 + (i % 2) * 40, 2.1) + `<text x="${c * 133 + 72 + i * 133}" y="${650 + (i % 2) * 40}" font-size="34" text-anchor="middle" font-weight="900" fill="#9db4d6">?</text>`).join('')}</g>`;
  return `<svg viewBox="0 0 1600 860" style="display:block;width:100%;overflow:visible"><g>${cloud(120, 250, 1.2)}${cloud(480, 330, 1, 'b')}${cloud(900, 260, 1.3)}${cloud(1300, 320, 1.1, 'b')}</g>${g}</svg>`;
}
const townItemX = d => 68 + Math.floor((Math.max(1, d) - 1) / 10) * 133;
