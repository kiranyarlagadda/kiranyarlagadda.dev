// Short menu motifs only. Cartridges own their in-game audio.
const patterns = {
  on: [523, 784, 1047],
  step: [660],
  start: [392, 523, 659, 784],
  back: [523, 392],
};
const pref = 'arcade.cabinet.sound';
let ctx;
let enabled = false;
try { enabled = localStorage.getItem(pref) === 'on'; } catch { /* private window */ }

function release() {
  ctx?.close().catch(() => {});
  ctx = null;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });
window.addEventListener('pagehide', release);

export function cue(name) {
  if (!enabled || document.hidden) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const origin = ctx.currentTime;
    patterns[name].forEach((hz, i) => {
      const start = origin + i * .058;
      const end = start + (name === 'step' ? .05 : .115);
      const oscillator = ctx.createOscillator();
      const amp = ctx.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(hz, start);
      oscillator.frequency.exponentialRampToValueAtTime(name === 'step' ? 880 : hz, end);
      amp.gain.setValueAtTime(0, start);
      amp.gain.linearRampToValueAtTime(.085, start + .005);
      amp.gain.linearRampToValueAtTime(0, end);
      oscillator.connect(amp).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(end);
    });
  } catch { /* The menu remains usable without audio. */ }
}

export function bindSound(button) {
  function paint() {
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'SOUND ON' : 'SOUND OFF';
  }
  paint();
  button.addEventListener('click', () => {
    enabled = !enabled;
    paint();
    try { localStorage.setItem(pref, enabled ? 'on' : 'off'); } catch { /* session only */ }
    if (enabled) cue('on');
    else release();
  });
}

export function soundEnabled() { return enabled; }
