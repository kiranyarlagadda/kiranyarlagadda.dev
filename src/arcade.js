import { bindSound, cue, soundEnabled } from './cabinet-sound.js';
import { GAME_NAMES, GAME_INFO } from 'arcade';
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(pointer: coarse)').matches;
const GAME_ICONS = {
  aim: `<svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
    <circle cx="16" cy="16" r="4.6" fill="#5c6478" />
    <circle cx="32" cy="16" r="4.6" fill="#5c6478" />
    <circle cx="48" cy="16" r="4.6" fill="#5c6478" />
    <circle cx="16" cy="32" r="4.6" fill="#5c6478" />
    <circle cx="48" cy="32" r="4.6" fill="#5c6478" />
    <circle cx="16" cy="48" r="4.6" fill="#5c6478" />
    <circle cx="32" cy="48" r="4.6" fill="#5c6478" />
    <circle cx="48" cy="48" r="4.6" fill="#5c6478" />
    <circle cx="32" cy="32" r="4.6" fill="#ffb454" />
    <circle cx="32" cy="32" r="8" fill="none" stroke="#ffb454" stroke-opacity="0.45" stroke-width="1.8" />
  </svg>`,
  chess: `<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
    <path d="M16 46 L20 22 L27 33 L32 18 L37 33 L44 22 L48 46 Z"
      fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
    <rect x="15" y="46" width="34" height="6" rx="1.5" fill="currentColor" />
  </svg>`,
};

// Draughts: the disc from the design sheet, two turned rings.
GAME_ICONS.draughts = `<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
  <circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" stroke-width="2.6" />
  <circle cx="32" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6" />
</svg>`;

// Blueprint: a tower crane, drawn the way the game draws everything, line
// work only. Mast, jib, a brace, the cable, and the hook it swings.
GAME_ICONS.blueprint = `<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
  <path d="M20 50 L20 12 M20 14 L50 14 M20 22 L30 14"
    fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M46 14 L46 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <path d="M46 32 q0 8 8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
  <rect x="13" y="50" width="14" height="5" rx="1.5" fill="currentColor" />
</svg>`;

// Keep the small selector marks separate from lazy game modules.
const mark = body => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true">${body}</svg>`;
const mint = '#80ffe1';
const paper = '#fff1c8';
const red = '#ff795c';
GAME_ICONS.cascade = mark(`<path stroke-width="5" d="M4 9h1m6 0h1m6 0h1"/>
  <path stroke="#08151b" d="M12 6l-1 3h2l-2 3"/><path stroke="${mint}" stroke-width="5" d="M11 16h1"/>
  <path stroke="${paper}" d="M3 15v3h4v3h9v-4h5"/>`);
GAME_ICONS.volley = mark(`<path stroke-width="3" d="M3 7v10"/><path stroke="${mint}" stroke-width="3" d="M21 7v10"/>
  <path stroke="${paper}" stroke-dasharray="1 3" d="M6 14q10 1 11-7"/><circle cx="17" cy="7" r="2" fill="${paper}"/>`);
GAME_ICONS.switchyard = mark(`<path stroke="${paper}" d="M12 21v-8L5 6"/><path d="M12 13l7-7"/>
  <circle cx="12" cy="17" r="2" fill="${mint}" stroke="none"/>`);
GAME_ICONS.undertow = mark(`<path stroke="${mint}" d="M2 4h6m8 0h6M4 17q4 9 16 1"/>
  <path stroke="${paper}" d="M6 14V11a6 6 0 0 1 12 0v3z"/><path fill="currentColor" d="M12 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>`);
GAME_ICONS.echo = mark(`<path stroke="${mint}" d="M3 12l9 9 9-9M12 21v-3"/>
  <path fill="currentColor" d="M3 10Q3 1 10 7Q8 11 3 10ZM21 10Q21 1 14 7Q16 11 21 10Z"/>
  <circle cx="12" cy="14" r="3" stroke="${paper}"/>`);
GAME_ICONS.apogee = mark(`<path stroke="${mint}" d="M13 16a5 5 0 1 1-5-5q5 0 7-4"/>
  <path d="M15 3h6v6h-6zM18 3v6m-3-3h6"/>`);
GAME_ICONS.fold = mark(`<path stroke="${paper}" d="M2 12h20l-5 6H7zM5 12l7-7 7 7M7 18l5-6 5 6"/>
  <path stroke-dasharray="1 2" d="M12 2v20"/><path stroke="${red}" stroke-width="3" d="M17 14h1"/>`);
GAME_ICONS.drift = mark(`<path fill="currentColor" d="M6 10a6 6 0 0 1 12 0z"/>
  <path stroke="${paper}" d="M6 21q-1-5 8-9m-2 9q-1-5 5-9"/><path stroke="${red}" d="M3 8v7m18-7v7"/>`);

const DEFAULT_ICON = `<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
  <circle cx="32" cy="32" r="14" fill="none" stroke="currentColor" stroke-width="2.6" />
</svg>`;

// ------------------------------------------------------------------- refs
const selectEl = document.getElementById('select');
const tilesEl = document.getElementById('tiles');

const gameEl = document.getElementById('game');
const stage = document.getElementById('stage'); // <arcade-game>
const backBtn = document.getElementById('back');
const gameTitleEl = document.getElementById('gameTitle');
const stateEl = document.getElementById('state');
const gearBtn = document.getElementById('gear');
const resultsEl = document.getElementById('results');
const statsEl = document.getElementById('stats');
const drawerEl = document.getElementById('drawer');
const drawerCloseBtn = document.getElementById('drawerClose');
const controlsEl = document.getElementById('controls');

const byId = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
bindSound(byId('cabSound'));
let selected = 0;
const rows = GAME_NAMES.map((name, index) => {
  const button = document.createElement('button');
  button.textContent = pad(index + 1) + '  ' + GAME_INFO[name].title;
  button.addEventListener('focus', () => choose(index));
  button.addEventListener('click', () => choose(index));
  return button;
});
tilesEl.replaceChildren(...rows);

function choose(index) {
  const previous = selected;
  selected = (index + rows.length) % rows.length;
  if (selected !== previous) cue('step');
  const id = GAME_NAMES[selected];
  rows.forEach((row, i) => {
    row.tabIndex = i === selected ? 0 : -1;
    row.setAttribute('aria-pressed', String(i === selected));
  });
  const row = rows[selected];
  const y = row.offsetTop - tilesEl.scrollTop;
  if (y < 0) tilesEl.scrollTop = row.offsetTop;
  else if (y + row.offsetHeight > tilesEl.clientHeight)
    tilesEl.scrollTop += y + row.offsetHeight - tilesEl.clientHeight;
  byId('hint').textContent = isTouch ? 'TAP START' : 'ENTER TO START';
  byId('count').textContent = pad(selected + 1) + ' / ' + pad(rows.length);
  byId('art').innerHTML = GAME_ICONS[id] ?? DEFAULT_ICON;
  byId('genre').textContent = GAME_INFO[id].tag;
  byId('blurb').textContent = GAME_INFO[id].blurb;
  byId('start').setAttribute('aria-label', 'Start ' + GAME_INFO[id].title);
}

function launch() {
  cue('start');
  location.hash = GAME_NAMES[selected];
}
byId('start').addEventListener('click', launch);
byId('prev').addEventListener('click', () => choose(selected - 1));
byId('next').addEventListener('click', () => choose(selected + 1));
selectEl.addEventListener('keydown', event => {
  const delta = {ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1}[event.key];
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (delta || event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    const target = delta ? selected + delta : event.key === 'Home' ? 0 : rows.length - 1;
    rows[(target + rows.length) % rows.length].focus();
  } else if (event.key === 'Enter' && tilesEl.contains(event.target)) {
    event.preventDefault();
    if (!event.repeat) launch();
  }
});

function clearStage() {
  const keys = Object.keys(stage.paramSchema ?? {});
  stage.removeAttribute('name');
  stage.removeAttribute('sound');
  for (const key of keys) stage.removeAttribute(key);
  setDrawer(false, true);
  resultsEl.hidden = true;
  statsEl.replaceChildren();
}

function showSelect() {
  clearStage();
  gameEl.hidden = true;
  selectEl.hidden = false;
  choose(selected);
  rows[selected].focus({preventScroll: true});
}

function showGame(name) {
  clearStage();
  selected = GAME_NAMES.indexOf(name);
  selectEl.hidden = true;
  gameEl.hidden = false;
  gameTitleEl.textContent = GAME_INFO[name].title;
  stateEl.textContent = stateEl.dataset.state = 'idle';
  if (name !== 'blueprint') stage.setAttribute('sound', String(soundEnabled()));
  stage.setAttribute('name', name);
}

backBtn.addEventListener('click', () => { cue('back'); location.hash = ''; });

// ------------------------------------------------------------- game state

stage.addEventListener('game-ready', (event) => {
  const { meta } = event.detail;
  if (!meta) return;
  gameTitleEl.textContent = meta.title;
  buildControls(meta.params);
  if (!drawerOpen && !gameEl.hidden && document.activeElement === document.body) stage.focus();
});

stage.addEventListener('game-state', (event) => {
  const { state } = event.detail;
  if (state !== 'results') resultsEl.hidden = true;
  stateEl.textContent = state;
  stateEl.dataset.state = state;
});

// ---------------------------------------------------------------- results

stage.addEventListener('game-result', (event) => {
  const { stats, best } = event.detail;

  // Every game reports its own stats shape, so the rows come straight from
  // the object rather than a fixed list. A few keys get a nicer rendering.
  const format = (key, value) => {
    if (value == null) return 'n/a';
    if (key === 'accuracy') return `${Math.round(value * 100)}%`;
    if (key === 'meanInterval') return `${Math.round(value)} ms`;
    if (typeof value === 'number' && !Number.isInteger(value)) return value.toFixed(2);
    return String(value);
  };
  const label = (key) => key.replace(/([A-Z])/g, ' $1').toLowerCase();

  const rows = Object.entries(stats ?? {}).map(([key, value]) => [label(key), format(key, value)]);
  if (best != null) rows.push(['best', String(best)]);

  statsEl.replaceChildren(...rows.map(([name, value]) => {
    const row = document.createElement('div');
    row.className = 'stat';
    const dt = document.createElement('dt');
    dt.textContent = name;
    const dd = document.createElement('dd');
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));

  resultsEl.hidden = false;
});

// ---------------------------------------------------------------- drawer

let drawerOpen = false;

function setDrawer(open, immediate = false) {
  drawerOpen = open;
  gearBtn.setAttribute('aria-expanded', String(open));
  gearBtn.classList.toggle('is-active', open);

  if (open) {
    drawerEl.hidden = false;
    if (immediate || REDUCED_MOTION) drawerEl.classList.add('is-open');
    else requestAnimationFrame(() => requestAnimationFrame(() => drawerEl.classList.add('is-open')));
  } else {
    drawerEl.classList.remove('is-open');
    if (immediate || REDUCED_MOTION) drawerEl.hidden = true;
    else setTimeout(() => { if (!drawerOpen) drawerEl.hidden = true; }, 280);
  }
}

gearBtn.addEventListener('click', () => setDrawer(!drawerOpen));
drawerCloseBtn.addEventListener('click', () => setDrawer(false));
addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawerOpen) setDrawer(false);
});

// ------------------------------------------------------------- controls
//
// Built from whatever the game declares in meta.params, exactly like the old
// single-panel layout did it, so adding a knob to a game makes a control
// appear here with no changes to this file.

function buildControls(schema) {
  const entries = Object.entries(schema ?? {})
    // Raw pointer capture is desktop-only, so there is nothing for a touch
    // visitor to switch here. Drop the row rather than show a dead control.
    .filter(([key]) => !(isTouch && key === 'input'))
    // `nick` is the wire attribute behind the `name` control below, not its
    // own row: Blueprint's `name` param wants the label "Name" but the
    // element already owns the `name` attribute to pick the game, so the
    // stored option and its control both write to `nick` instead.
    .filter(([key]) => key !== 'nick');

  controlsEl.replaceChildren(...entries.map(([key, spec]) => {
    const row = document.createElement('label');
    row.className = 'control';
    row.dataset.key = key;

    const name = document.createElement('span');
    name.className = 'control-label';
    name.textContent = spec.label ?? key;

    const readout = document.createElement('output');
    readout.className = 'control-value';

    const attr = key === 'name' ? 'nick' : key;
    const current = stage.getAttribute(attr);
    let input;

    if (spec.type === 'select') {
      input = document.createElement('select');
      input.className = 'control-select';
      // Options may be bare values or { value, label } pairs; accept both.
      for (const option of spec.options) {
        const value = option?.value ?? option;
        const el = document.createElement('option');
        el.value = String(value);
        el.textContent = option?.label ?? String(value);
        input.append(el);
      }
      input.value = current ?? String(spec.default);
      readout.textContent = '';
    } else if (spec.type === 'boolean') {
      input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = (current ?? String(spec.default)) !== 'false';
      readout.textContent = input.checked ? 'on' : 'off';
    } else if (spec.type === 'string') {
      input = document.createElement('input');
      input.type = 'text';
      input.className = 'control-text';
      input.value = current ?? String(spec.default ?? '');
      input.placeholder = String(spec.default ?? '');
      readout.textContent = '';
    } else {
      // 'number': every numeric param the aim game declares is bounded, so a
      // slider reads better than a bare number box.
      input = document.createElement('input');
      input.type = 'range';
      input.min = spec.min;
      input.max = spec.max;
      input.step = spec.step ?? 1;
      input.value = current ?? spec.default;
      readout.textContent = input.value;
    }

    input.dataset.key = key;

    const readValue = () => (spec.type === 'boolean' ? String(input.checked) : input.value);

    const showValue = () => {
      if (spec.type === 'boolean') readout.textContent = input.checked ? 'on' : 'off';
      else if (spec.type !== 'select' && spec.type !== 'string') readout.textContent = input.value;
    };

    // A text field commits on change, like the demo's; every other control
    // already tracks continuously and should keep doing so.
    input.addEventListener(spec.type === 'string' ? 'change' : 'input', () => {
      showValue();
      // Setting the attribute is what drives the game: the element watches
      // its own attributes and forwards changes through to the game state.
      stage.setAttribute(attr, readValue());
      if (key === 'input') refreshDependentControls();
    });

    row.append(name, input, readout);
    return row;
  }));

  refreshDependentControls();
}

// Sensitivity and crosshair style only matter once the pointer is captured
// raw, so grey them out otherwise instead of letting a visitor turn knobs
// that are quietly connected to nothing.
function refreshDependentControls() {
  const usingRaw = (stage.getAttribute('input') ?? stage.paramSchema?.input?.default) === 'raw';
  for (const key of ['sensitivity', 'crosshair']) {
    const row = controlsEl.querySelector(`[data-key="${key}"]`);
    if (!row) continue;
    row.classList.toggle('is-disabled', !usingRaw);
    row.querySelector('input, select').disabled = !usingRaw;
  }
}

function resetControls() {
  const schema = stage.paramSchema ?? {};
  // Blueprint's player name uses nick. Removing name would unload the game.
  for (const key of Object.keys(schema)) {
    if (key !== 'name') stage.removeAttribute(key);
  }
  buildControls(schema);
}

document.getElementById('reset').addEventListener('click', resetControls);

// -------------------------------------------------------------- routing

function render() {
  const name = location.hash.slice(1);
  if (GAME_NAMES.includes(name)) showGame(name);
  else showSelect();
}

addEventListener('hashchange', render);

render();
