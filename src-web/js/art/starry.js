/*
  STARRY: a star with arms, legs and a red bandana. Uses the same groups, moods and poses as people.js.
*/
/* ===================== Starry: arms, legs, red bandana, many expressions ===================== */
// the outline of a five-pointed star: centre, outer and inner radius
function starPath(cx, cy, R, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1);
  }
  return d + 'Z';
}
// acc = the thing Starry is wearing, won at the end of a chapter
function drawStarry(acc) {
  const id = 's' + ++uid;
  const S = starPath(100, 108, 76, 47);
  const j = 'stroke-linejoin="round"';
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="10.500" fill="#fff" stroke="#e9d9c0" stroke-width="2"/>`;
  const arm = (s, c) => {
    const x = 100 + s * 50;
    return `<g class="arm ${c}" style="transform-origin:${x}px 124px"><path d="M${x} 124v24" stroke="#f7a81b" stroke-width="13" stroke-linecap="round"/><g class="fore" style="transform-origin:${x}px 148px"><path d="M${x} 148v20" stroke="#f7a81b" stroke-width="12" stroke-linecap="round"/>${hand(x, 173)}<path class="thumb" d="M${x} 166v-14" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    </g>
    </g>`;
  };
  const leg = (s, c) => {
    const x = 100 + s * 28;
    return `<g class="leg ${c}" style="transform-origin:${x}px 172px"><path d="M${x} 172v34" stroke="#f7a81b" stroke-width="14" stroke-linecap="round"/><path d="M${x - 12} 218q-1-15 12-15t${s > 0 ? 18 : 14} 12q0 5-5 5h-17q-4 0-4-2z" fill="#e23b3b"/><path d="M${x - 11} 219h${s > 0 ? 28 : 24}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  };
  const eye = x => `<g transform="translate(${x} 106)">
    <ellipse rx="12" ry="14.500" fill="#3b2016"/>
    <circle cx="4" cy="-5" r="4.800" fill="#fff"/>
    <circle cx="-4" cy="6" r="2.400" fill="#fff"/>
    </g>`;
  const ln = 'fill="none" stroke="#3b2016" stroke-width="5" stroke-linecap="round"';
  const ACC = {
    guitar: `<g transform="translate(116 150) rotate(-24)">
      <ellipse rx="22" ry="17" fill="#c0702c"/>
      <ellipse cx="22" rx="15" ry="13" fill="#c0702c"/>
      <circle cx="8" r="6" fill="#4a2510"/>
      <path d="M34 0h42" stroke="#6b3a17" stroke-width="7"/>
    </g>`,
    glasses: `<g fill="#ff5ca8" fill-opacity=".35" stroke="#ff2e88" stroke-width="5">
      <path d="M56 94h36v14q-2 12-18 12T56 108zM108 94h36v14q-2 12-18 12t-18-12z"/>
      <path d="M92 98h16" />
    </g>`,
    cape: '',
    medal: `<path d="M84 140l16 18 16-18" fill="none" stroke="#2f80ed" stroke-width="6"/>
    <circle cx="100" cy="164" r="12" fill="#ffd54f" stroke="#d99a00" stroke-width="3"/>`,
    bow: '<path d="M100 148l-20-11v22zM100 148l20-11v22z" fill="#2f80ed"/><circle cx="100" cy="148" r="6" fill="#1c5fbd"/>',
    flower: `<g transform="translate(60 74)">
      <g fill="#ff7ab6">
        <circle cx="-8" r="7"/>
        <circle cx="8" r="7"/>
        <circle cy="-8" r="7"/>
        <circle cy="8" r="7"/>
      </g>
      <circle r="5" fill="#ffe082"/>
    </g>`,
    scarf:
      '<path d="M62 142q38 20 76 0l3 13q-41 20-82 0z" fill="#22a06b"/><path d="M122 154l12 34-16-3z" fill="#178055"/>',
    bag: `<path d="M60 124q40 34 82 10" fill="none" stroke="#8a4b20" stroke-width="5"/>
    <rect x="118" y="130" width="34" height="28" rx="7" fill="#b5652b"/>
    <path d="M118 140h34" stroke="#8a4b20" stroke-width="4"/>`,
    brush: `<g transform="translate(146 74) rotate(28)">
      <path d="M0 0v34" stroke="#b5652b" stroke-width="6"/>
      <path d="M-6 0q6-24 12 0z" fill="#2f80ed"/>
    </g>`,
    antenna: `<path d="M70 62Q54 40 62 26M130 62q16-22 8-36" fill="none" stroke="#7c5cff" stroke-width="5"/>
    <circle cx="62" cy="24" r="8" fill="#7c5cff"/>
    <circle cx="138" cy="24" r="8" fill="#7c5cff"/>`,
    wand:
      '<g transform="translate(152 66)"><path d="M0 0l-8 40" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="' +
      starPath(1, -6, 15, 7) +
      '" fill="#fff59d" stroke="#ffb300" stroke-width="3"/></g>',
    crown:
      '<path d="M78 40l4-26 12 12 7-18 7 18 12-12 3 26q-22 9-45 0z" fill="#ffd54f" stroke="#e0a000" stroke-width="3" ' +
      j +
      '/>'
  };
  return `<svg viewBox="-12 -8 224 240" class="st">
      <defs><radialGradient id="${id}g" cx=".4" cy=".35" r=".8">
        <stop offset="0" stop-color="#ffe98a"/>
        <stop offset=".6" stop-color="#ffd043"/>
        <stop offset="1" stop-color="#fbb21f"/>
      </radialGradient><clipPath id="${id}c">
      <path d="M40 40Q100 62 160 40V68Q100 94 40 68z"/>
    </clipPath>
    </defs>
    <ellipse class="shd" cx="100" cy="222" rx="48" ry="7" fill="#000" opacity=".16"/>
    <g class="bod" style="transform-origin:100px 218px">${acc === 'cape' ? '<path class="sway" style="transform-origin:100px 90px" d="M58 96q-34 60-36 104 20 12 40 2 18 12 38 2 20 10 38-2 20 10 40-2-2-44-36-104z" fill="#2f80ed"/>' : ''}${leg(-1, 'L')}${leg(1, 'R')}<g class="tor" style="transform-origin:100px 180px">${arm(-1, 'L')}<path d="${S}" fill="#f29a12" stroke="#f29a12" stroke-width="21" ${j}/><path d="${S}" fill="url(#${id}g)" stroke="url(#${id}g)" stroke-width="13" ${j}/>
<g clip-path="url(#${id}c)"><path d="${S}" fill="#e02d3c" stroke="#e02d3c" stroke-width="22" ${j}/>
        <path d="M40 60Q100 86 160 60v12Q100 98 40 72z" fill="#b51d2c" opacity=".75"/>
        <g fill="#fff">
          <circle cx="100" cy="61" r="4"/>
          <circle cx="84" cy="57" r="3.600"/>
          <circle cx="116" cy="57" r="3.600"/>
          <circle cx="92" cy="72" r="3.400"/>
          <circle cx="109" cy="72" r="3.400"/>
          <circle cx="74" cy="66" r="3.200"/>
          <circle cx="126" cy="66" r="3.200"/>
        </g>
      </g>
<g class="tails" style="transform-origin:141px 70px">
        <path d="M138 70q22-14 40-8-8 8-6 16-18 4-34-2z" fill="#e02d3c"/>
        <path d="M138 72q18 4 28 24-10-2-16 4-12-10-16-24z" fill="#c4232f"/>
        <circle cx="139" cy="71" r="8" fill="#b51d2c"/>
      </g>
<g class="ck">
        <ellipse cx="60" cy="123" rx="9" ry="6" fill="#ff7a59" opacity=".55"/>
        <ellipse cx="140" cy="123" rx="9" ry="6" fill="#ff7a59" opacity=".55"/>
      </g>
<g class="ey open">
        <g class="blink" style="transform-origin:100px 106px">${eye(78)}${eye(122)}</g>
      </g>
      <g class="ey joy"><path d="M66 109q12-17 24 0M110 109q12-17 24 0" ${ln}/></g>
      <g class="ey shut"><path d="M66 105q12 10 24 0M110 105q12 10 24 0" ${ln}/></g>
      <g class="ey wink">${eye(78)}<path d="M110 109q12-15 24 0" ${ln}/></g>
      <g class="ey love">${[78, 122].map(x => `<path transform="translate(${x} 104) scale(1.150)" d="M0 12C-22-4-10-17 0-7 10-17 22-4 0 12z" fill="#ff2e5f"/>`).join('')}</g>
      <g class="ey wide">${[78, 122].map(x => `<circle cx="${x}" cy="105" r="15" fill="#fff" stroke="#3b2016" stroke-width="3"/><circle cx="${x}" cy="106" r="7.500" fill="#3b2016"/><circle cx="${x + 3}" cy="102" r="2.600" fill="#fff"/>`).join('')}</g>
<g class="br" ${ln}>
      <path class="bl" d="M66 86q10-7 20-2"/>
      <path class="bR" d="M114 84q10-5 20 2"/>
    </g>${mouths(100, 129, 1)}<path class="tear" d="M62 122q-7 11 0 14 7-3 0-14z" fill="#6cc5ff"/>
    <path class="sweat" d="M148 92q-8 13 0 17 8-4 0-17z" fill="#8bd3ff"/>${ACC[acc] || ''}${arm(1, 'R')}</g>
    </g>
    </svg>`;
}
