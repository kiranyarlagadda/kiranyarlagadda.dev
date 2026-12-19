import { illustration } from './cabinet-art.js';
import { bindSound, cue, soundEnabled } from './cabinet-sound.js';
import { GAME_NAMES, GAME_INFO, GAMES } from 'arcade';
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(pointer: coarse)').matches;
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
try {
  selected = Math.max(0, GAME_NAMES.indexOf(sessionStorage.getItem('arcade.last')));
} catch { /* Private browsing may block storage. */ }

const instructions = {
  aim: 'Hit the targets before time runs out.',
  cascade: 'Stack the shards. Crack a seam to start a chain.',
  volley: 'Bank a curve with a perfect return.',
  apogee: 'Time your launch and catch the orbital mail.',
  drift: 'Slide through eight gates. Beat your ghost.',
  switchyard: 'Route the trains before the yard locks up.',
  fold: 'Fold the chart and collect every stamp.',
  echo: 'Play the birdsong back, rests and all.',
  undertow: 'Collect the lights and surface before your air runs out.',
  chess: 'Pick a level and play against the computer.',
  draughts: 'Jump to capture. Chain jumps when you can.',
  blueprint: isTouch ? 'Requires a mouse and keyboard.' : 'Grapple across a construction site and survive the waves.',
};
const guides = {
  aim: 'Click or tap the field to start. Hit each circle as it appears. Your next run uses the settings below.',
  chess: 'Select a piece, then a highlighted square. You can also drag to move. Start a new game to change sides.',
  draughts: 'Move diagonally. Take a jump whenever one is available and follow the highlights to complete a chain.',
  blueprint: 'Use a mouse and keyboard. Click to start. Use WASD to move, Space to jump and Q or E to grapple.',
  cascade: 'Use ← and → to move, ↑ to turn, ↓ to speed up and Space to drop. P pauses the run.',
  volley: 'Tap Serve or press Space. Move with W/S or drag on the court. Hit the center stripe to charge a curve, then tap E/D to hook up/down. In Local mode, player 2 moves with ↑/↓ and hooks with O/L. P pauses.',
  apogee: 'Tap the field or press Space to wind up. Tap or press Space again when the teeth meet to launch the mail.',
  drift: 'Tap Start or press Enter. Steer with ←/→ or A/D and hold Space to slide through gates. C recovers, P pauses and R restarts. On touch, use the on-screen buttons.',
  switchyard: 'Press Enter to start. Flip switches A, B and C with 1, 2 and 3, then press Space to request a dispatch. Press it again to cancel. You can also tap the buttons. P pauses.',
  fold: 'Choose a crease and tap Fold to collect stamps. On the keyboard, use ←/→ to choose and Enter or Space to fold. Z undoes the last fold and R restarts.',
  echo: 'Tap Play and listen to the birds. When it’s your turn, tap the birds or press A, S, D and F in rhythm. Stay silent on rests.',
  undertow: 'Press ↓ or S to dive. Swim with the arrow keys, WASD or the on-screen pad. Bring the lights back through the slit before you run out of air. P pauses.',
};
const rows = GAME_NAMES.map((name, index) => {
  const button = document.createElement('button');
  const num = document.createElement('span');
  num.className = 'slot';
  num.textContent = pad(index + 1);
  num.ariaHidden = 'true';
  button.append(num, document.createTextNode(GAME_INFO[name].title));
  button.addEventListener('focus', () => choose(index));
  button.addEventListener('click', () => {
    if (selected !== index) choose(index);
  });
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
  revealSelected();
  const needsKeyboard = id === 'blueprint' && isTouch;
  byId('start').disabled = needsKeyboard;
  byId('hint').textContent = needsKeyboard ? 'DESKTOP ONLY' : isTouch ? 'TAP START' : 'ENTER TO START';
  byId('count').textContent = pad(selected + 1) + ' / ' + pad(rows.length);
  if (byId('art').dataset.game !== id) {
    byId('art').innerHTML = illustration(id);
    byId('art').dataset.game = id;
  }
  byId('genre').textContent = GAME_INFO[id].tag;
  byId('blurb').textContent = instructions[id] ?? GAME_INFO[id].blurb;
  byId('start').setAttribute('aria-label', 'Start ' + GAME_INFO[id].title);
}

function revealSelected() {
  if (selectEl.hidden) return;
  const row = rows[selected];
  const y = row.offsetTop - tilesEl.scrollTop;
  if (y < 0) tilesEl.scrollTop = row.offsetTop;
  else if (y + row.offsetHeight > tilesEl.clientHeight)
    tilesEl.scrollTop += y + row.offsetHeight - tilesEl.clientHeight;
}
addEventListener('resize', revealSelected);

function launch() {
  if (byId('start').disabled) return;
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
    if (delta && !REDUCED_MOTION) {
      const key = byId(delta < 0 ? 'prev' : 'next');
      key.classList.add('pressed');
      setTimeout(() => key.classList.remove('pressed'), 115);
    }
    const target = delta ? selected + delta : event.key === 'Home' ? 0 : rows.length - 1;
    rows[(target + rows.length) % rows.length].focus();
  } else if (event.key === 'Enter' && tilesEl.contains(event.target)) {
    event.preventDefault();
    if (!event.repeat) launch();
  }
});

// Preflight only the selected module. A failed import is cached by the
// browser, so the recovery button reloads the current deep link.
let loadEpoch = 0;
let slowTimer, noticeTimer;
function endLoading() {
  loadEpoch++;
  clearTimeout(slowTimer);
  clearTimeout(noticeTimer);
  byId('loading').hidden = true;
  stage.removeAttribute('aria-busy');
}

function loadNotice(name, message, retry) {
  byId('loading').hidden = false;
  byId('loadArt').innerHTML = illustration(name);
  byId('loadMessage').textContent = message;
  byId('retry').hidden = !retry;
}
byId('retry').addEventListener('click', () => location.reload());

async function mountGame(name) {
  const epoch = loadEpoch;
  const title = GAME_INFO[name].title;
  stage.setAttribute('aria-busy', 'true');
  stateEl.textContent = stateEl.dataset.state = 'loading';
  noticeTimer = setTimeout(() => loadNotice(name, 'Loading ' + title + '…', false), 300);
  slowTimer = setTimeout(() => {
    loadNotice(name, title + ' is taking longer than usual.', true);
  }, 5000);
  try {
    // The element reuses this same module through the native import cache.
    await GAMES[name]();
  } catch {
    if (epoch !== loadEpoch) return;
    endLoading();
    stateEl.textContent = stateEl.dataset.state = 'error';
    loadNotice(name, navigator.onLine
      ? 'Couldn’t load ' + title + '. Reload or choose another game.'
      : 'You’re offline. Reconnect to load ' + title + '.', true);
    return;
  }
  if (epoch === loadEpoch) stage.setAttribute('name', name);
}

function clearStage() {
  endLoading();
  const keys = Object.keys(stage.paramSchema ?? {});
  stage.removeAttribute('name');
  stage.removeAttribute('sound');
  for (const key of keys) stage.removeAttribute(key);
  setDrawer(false, true);
  resultsEl.hidden = true;
  statsEl.replaceChildren();
}

function showSelect() {
  if (document.fullscreenElement === gameEl) document.exitFullscreen().catch(() => {});
  clearStage();
  gameEl.hidden = true;
  selectEl.hidden = false;
  choose(selected);
  rows[selected].focus({preventScroll: true});
}

function showGame(name) {
  clearStage();
  selected = GAME_NAMES.indexOf(name);
  try { sessionStorage.setItem('arcade.last', name); } catch { /* Optional. */ }
  gearBtn.disabled = true;
  controlsEl.replaceChildren();
  selectEl.hidden = true;
  gameEl.hidden = false;
  gameTitleEl.textContent = GAME_INFO[name].title;
  stateEl.textContent = stateEl.dataset.state = 'idle';
  if (name !== 'blueprint') stage.setAttribute('sound', String(soundEnabled()));
  byId('how').textContent = guides[name] ?? instructions[name] ?? GAME_INFO[name].blurb;
  byId('expand').hidden = !document.fullscreenEnabled || name === 'blueprint';
  mountGame(name);
}

backBtn.addEventListener('click', () => { cue('back'); location.hash = ''; });

// ------------------------------------------------------------- game state

stage.addEventListener('game-ready', (event) => {
  const { meta } = event.detail;
  if (!meta) return;
  endLoading();
  if (stateEl.dataset.state === 'loading') stateEl.textContent = stateEl.dataset.state = 'idle';
  gameTitleEl.textContent = meta.title;
  byId('replay').hidden = typeof stage.game?.restart !== 'function';
  gearBtn.disabled = false;
  if (!drawerOpen && !gameEl.hidden && document.activeElement === document.body) stage.focus();
});

stage.addEventListener('game-state', (event) => {
  const { state } = event.detail;
  if (state !== 'results') resultsEl.hidden = true;
  stateEl.textContent = state;
  stateEl.dataset.state = state;
});

// Keep fullscreen on the shell so Back, results and controls remain available.
// Blueprint has its own pointer-lock-aware fullscreen action.
const expand = byId('expand');
expand.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement === gameEl) await document.exitFullscreen();
    else await gameEl.requestFullscreen();
    stage.focus({ preventScroll: true });
  } catch {
    expand.hidden = true;
  }
});
document.addEventListener('fullscreenchange', () => {
  const active = document.fullscreenElement === gameEl;
  expand.title = active ? 'Exit full screen' : 'Full screen';
  expand.setAttribute('aria-label', expand.title);
  expand.classList.toggle('is-active', active);
});

byId('replay').addEventListener('click', () => {
  if (resultsEl.hidden) return;
  resultsEl.hidden = true;
  stage.focus();
  stage.restart();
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
let pausedByDrawer = false;

const scrim = byId('scrim');
const backdrop = [...gameEl.children].filter(el => el !== drawerEl && el !== scrim);
scrim.addEventListener('click', () => setDrawer(false));

function setDrawer(open, immediate = false) {
  const closing = drawerOpen && !open;
  drawerOpen = open;
  drawerEl.inert = !open;
  scrim.hidden = !open;
  for (const el of backdrop) el.inert = open;
  gearBtn.setAttribute('aria-expanded', String(open));
  gearBtn.classList.toggle('is-active', open);

  if (open) {
    // Volley reflects its menu settings on the element. Three cartridges
    // keep sound local, so copy their toggle before reading the attributes.
    const game = stage.getAttribute('name');
    if (['switchyard', 'undertow', 'echo'].includes(game)) {
      const toggle = stage.querySelector('button[data-action=sound], button.undertow-speaker');
      const value = toggle?.getAttribute('aria-pressed');
      if ((value === 'true' || value === 'false') && value !== stage.getAttribute('sound')) {
        stage.setAttribute('sound', value);
      }
    }
    buildControls(stage.paramSchema);
    // The element holds this pause across visibility changes. A game the
    // player already paused stays paused when the drawer closes. Blueprint owns
    // pointer lock and can be hosting a live match for other players.
    pausedByDrawer = stage.getAttribute('name') !== 'blueprint' &&
      ['countdown', 'running'].includes(stateEl.dataset.state);
    if (pausedByDrawer) stage.pause();
    drawerEl.scrollTop = 0;
    drawerEl.hidden = false;
    drawerCloseBtn.focus({ preventScroll: true });
    if (immediate || REDUCED_MOTION) drawerEl.classList.add('is-open');
    else requestAnimationFrame(() => requestAnimationFrame(() => {
      if (drawerOpen) drawerEl.classList.add('is-open');
    }));
  } else {
    if (pausedByDrawer && !immediate) stage.resume();
    pausedByDrawer = false;
    drawerEl.classList.remove('is-open');
    if (closing && !immediate) gearBtn.focus({ preventScroll: true });
    if (immediate || REDUCED_MOTION) drawerEl.hidden = true;
    else setTimeout(() => { if (!drawerOpen) drawerEl.hidden = true; }, 280);
  }
}

gearBtn.addEventListener('click', () => setDrawer(!drawerOpen));
drawerCloseBtn.addEventListener('click', () => setDrawer(false));
addEventListener('keydown', (event) => {
  if (!drawerOpen) return;
  if (event.key === 'Escape') setDrawer(false);
  if (event.key !== 'Tab') return;
  const items = drawerEl.querySelectorAll('button, input:enabled, select:enabled');
  const first = items[0], last = items[items.length - 1];
  if (document.activeElement === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});

// ------------------------------------------------------------- controls
//
// Built from whatever the game declares in meta.params, exactly like the old
// single-panel layout did it, so adding a knob to a game makes a control
// appear here with no changes to this file.

const aimRawControls = ['sensitivity', 'crosshair'];

function buildControls(schema) {
  const touchAim = isTouch && stage.getAttribute('name') === 'aim';
  const entries = Object.entries(schema ?? {})
    // Touch Aim has no raw pointer capture or associated settings.
    .filter(([key]) => !touchAim || (key !== 'input' && !aimRawControls.includes(key)))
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

// Only Aim ties these controls to its input selector.
function refreshDependentControls() {
  if (stage.getAttribute('name') !== 'aim' || isTouch) return;
  const usingRaw = (stage.getAttribute('input') ?? stage.paramSchema?.input?.default) === 'raw';
  for (const key of aimRawControls) {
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
    if (key === 'sound') stage.setAttribute(key, String(soundEnabled()));
    else if (key !== 'name') stage.removeAttribute(key);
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
