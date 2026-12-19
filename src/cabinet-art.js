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

const stroke = (d,c,w=1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

const scenes = {
  cascade: () => sky() +
    path('M13 12H24L47 81H113L136 12H147L119 91H41Z','#538493') +
    series(18, i => {
      const x = 80 + (i%6-2.5)*14, y = 69 - Math.floor(i/6)*15 - (i%6 === 1 ? 15 : 0);
      const c = [teal,coral,cream,'#a49bee'][(i+Math.floor(i/6))%4];
      return `<g transform="translate(${x} ${y})">${path('M-6-5L3-6 6-2 5 6H-5Z',c)}${path('M-5-4L3-5 -4 0Z','#fff9')}</g>`;
    }) +
    path('M81 4L97 7 102 19 83 23 73 15Z',coral) + path('M77 14L82 7 94 9Z',cream) +
    path('M11 47L53 50 71 45 87 52 103 46 150 50 103 50 87 56 71 49 54 54Z','white') +
    path('M58 19L66 32 55 28ZM100 33L109 22 113 28ZM32 36L27 26 38 34Z',teal),
  volley: () => sky() + path('M0 51H160V96H0Z','#153040') +
    stroke('M9 94L42 52H118L151 94ZM80 52V94M26 72H134','#609f9e') +
    path('M13 65L20 35 27 37 20 67Z',teal) + path('M130 50L136 19 143 21 137 52Z',coral) +
    series(13,i=>circle(29+7*i,48-27*Math.sin(i*.225),1+i*.37,i<7?teal:cream)) +
    circle(119,42,11,coral) + circle(119,42,8,cream) + circle(116,39,3,'white'),
  fold: () => circle(111,34,23,coral) + sky() +
    path('M0 58L48 65 75 60 108 70 160 58V96H0Z','#30757c') +
    path('M0 74L56 65 79 84 126 71 160 82 105 81 55 96Z','#214761') +
    path('M22 43L78 58 140 42 111 76H51Z',cream) +
    path('M51 76L79 58 111 76Z','#ef9861') +
    path('M44 52L82 12 117 50 79 61Z','#fff8dd') +
    path('M82 12L79 61 117 50Z','#e4b174') +
    `<path d="M82 15L79 60" stroke="${ink}" stroke-width="2" stroke-dasharray="5 3"/>` +
    path('M39 81H120L77 85ZM8 67H37L17 70ZM124 65H150L130 69Z',teal) + circle(79,60,6,coral),
  apogee: () => sky() + circle(33,85,35,'#30647d') + circle(33,85,27,ink) +
    circle(133,10,26,coral) + circle(133,10,20,ink) +
    `<ellipse cx="80" cy="49" rx="82" ry="23" transform="rotate(-30 80 49)" stroke="${teal}" fill="none" stroke-dasharray="4 3"/>` +
    path('M51 41L88 26 99 54 62 69Z',cream) + path('M51 41L79 48 88 26 78 43Z',coral) +
    circle(78,45,4,coral) + path('M33 57L52 47 54 51ZM30 68L55 55 57 59ZM47 70L58 63 60 66Z',teal),
  switchyard: () => sky() +
    stroke('M4 96L62 46M27 96L69 46M131 96L88 46M154 96L96 46M90 96Q75 67 53 66M110 96Q88 62 58 60','#729e9d',3) +
    path('M73 53V28L89 16H119L129 25V64H93Z',coral) +
    path('M73 53V28L93 35V64Z','#9f3940') +
    path('M78 30L89 22V33L78 41ZM98 27H124V41H98Z',ink) +
    circle(103,51,4,cream) + circle(119,51,4,cream) +
    path('M92 60H130L135 69H87Z',cream) +
    path('M30 69V22H36V69Z',ink) + circle(33,22,11,ink) + circle(33,22,7,teal),
  undertow: () => path('M0 0H160V12L113 17 72 10 30 18 0 12Z',teal) +
    path('M66 7H96L46 96H0ZM106 9H121L98 96H67Z','#224761') +
    series(12,i=>circle((i*43)%160,21+29*i%70,i%4+1,'#6ef6d077')) +
    path('M14 30L42 41 63 44 80 60 51 59 34 45 17 47 30 40Z',coral) +
    circle(80,57,12,cream) + circle(83,57,8,ink) + circle(85,54,3,teal) +
    series(3,i=>circle(110+16*i,72-i*14,10,'#6ef6d033') + circle(110+16*i,72-i*14,4,teal)) +
    path('M0 96V65L24 93 29 77 36 89 63 86 90 96ZM160 96V51L144 86 129 79 112 96Z','#215963'),
  echo: () => sky() + stroke('M0 66Q80 98 160 63',cream,4) +
    series(4,i=>{
      const c = [teal,cream,coral,'#b4a1ff'][i];
      return `<g transform="translate(${23+37*i} ${i===0||i===3?58:65})">` +
        path('M-8 4L-20 21 3 10Z',c) + circle(0,0,14,c) + circle(3,-11,11,c) +
        circle(7,-13,2,ink) + path('M13-14L21-11 13-8Z','#ffa951') +
        path('M-14 5Q-11-10 4-2Q2 9-14 5Z','#10243d88') + '</g>';
    }) + stroke('M44 23V8L71 5V20M108 24V9L119 14',teal,3) +
    circle(40,23,5,teal) + circle(67,20,5,teal) + circle(104,24,5,teal),
  drift: () => circle(81,40,31,'#ffa85b') + sky() +
    path('M0 59H160V96H0Z','#674d81') + path('M0 96L79 59H98L154 96Z','#352f58') +
    path('M0 84L73 60 37 75ZM160 81L103 60 151 75ZM73 96L93 75 85 96Z','#ffa894') +
    path('M32 65L44 48 88 43 110 53 120 71 105 82 37 85Z',ink) +
    path('M28 63L47 45 91 41 115 54 119 69 98 76 28 78Z',coral) +
    path('M38 61L50 48 87 45 99 56Z',ink) + path('M29 65L99 60 96 71 29 75Z','#773449') +
    path('M34 67L53 66 53 70 34 71ZM73 64L93 63 92 67 73 68Z',cream) +
    path('M1 90L62 78 38 90ZM98 81L153 87 123 90Z',teal),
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
  const scene = Object.prototype.hasOwnProperty.call(scenes,id) ? scenes[id] : () =>
    sky() + path('M80 9L91 34 121 38 99 58 105 86 80 72 55 86 61 58 39 38 69 34Z', cream);
  return `<svg viewBox="0 0 160 96" aria-hidden="true"><rect width="160" height="96" fill="${ink}"/>${scene()}</svg>`;
}
