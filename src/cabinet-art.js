// Tiny printed marquee illustrations. Only the selected one enters the DOM.
const cream = '#fff0b9', teal = '#6ef6d0', coral = '#ff674e', ink = '#101c32';
const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const path = (d, color) => `<path d="${d}" fill="${color}"/>`;
const series = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('');
const target = (x,y,r) => [coral,cream,coral,cream,ink].map((c,i) => circle(x,y,r*(1-i*.21),c)).join('');
const disc = (x,y,c) => `<g transform="translate(${x} ${y}) scale(1 .52)" stroke="${ink}" stroke-width="2">
  ${circle(0,10,17,c)}${circle(0,5,17,c)}${circle(0,0,17,c)}${circle(0,0,11,c)}</g>`;

function sky() {
  return series(23, i => circle(7 + (37*i)%150, 4 + (31*i)%51, i%3 ? .6 : 1.2, cream)) +
    path('M0 60L20 40 33 50 60 27 79 51 103 34 118 48 141 32 160 53V96H0Z','#215265') +
    path('M0 56L21 49 54 62 82 42 104 60 148 46 160 49V96H0Z','#16354a');
}

function board() {
  let out = '';
  for (let y=0; y<4; y++) {
    const x = 40-y*13, v = 53+y*7+y*y;
    out += series(8,i => {
      const a=x+i*(160-2*x)/8, b=x-13+i*(186-2*x)/8;
      return path(`M${a} ${v}H${a+(160-2*x)/8}L${b+(186-2*x)/8} ${v+8+2*y}H${b}Z`,(i+y)%2 ? '#204056' : '#48918d');
    });
  }
  return out;
}

const scenes = {
  aim: () => sky() + path('M0 70H160V96H0Z',ink) +
    '<path stroke="#49818c" stroke-width="3" d="M28 84V55M81 88V38M133 77V43"/>' +
    target(28,55,15) + target(133,43,12) + target(81,38,26) +
    `<g stroke="${teal}" fill="none" stroke-width="1.6" transform="translate(88 34)">
      <circle r="15"/><path d="M-22 0h13m18 0h13M0-22v13M0 9v13"/></g>`,
  chess: () => sky() + circle(80,37,32,coral) + board() +
    `<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
      ${path('M54 71L58 62H62Q77 45 70 38L55 49 46 40 66 17 62 6 78 13Q105 13 103 58L108 64H112V72Z',cream)}
      ${path('M84 20Q101 26 97 59H80Q99 38 84 20Z','#e69751')}
      ${path('M53 70H111L115 78H50Z',cream)}</g>` + circle(68,26,2.5,ink),
  draughts: () => sky() + board() + disc(39,64,coral) + disc(127,69,teal) +
    disc(75,76,coral) + disc(75,68,coral) + disc(75,60,coral) +
    path('M57 25L68 34 75 18 83 34 94 25 90 45H61Z',cream) +
    circle(75,16,3,cream) + circle(56,24,2,cream) + circle(95,24,2,cream),
  blueprint: () => sky() + `<g stroke="${teal}" fill="${ink}" stroke-width="1.4">
    <path d="M14 96V44L57 35 86 45V96M57 35V96M14 57L57 50 86 57M14 71L57 66 86 71M14 84L57 82 86 84"/>
    <path d="M107 96V12H115V96M107 84L115 75 107 66 115 57 107 48 115 39 107 30 115 21"/>
    <path stroke="${cream}" d="M46 18H139V23H46ZM56 18L111 4 133 18M61 23V34"/>
    <path stroke="${coral}" d="M135 23V52q0 9-7 2"/></g>`,
};

export function illustration(id) {
  if (!Object.hasOwn(scenes,id)) return null;
  return `<svg viewBox="0 0 160 96" aria-hidden="true"><rect width="160" height="96" fill="${ink}"/>${scenes[id]()}</svg>`;
}
