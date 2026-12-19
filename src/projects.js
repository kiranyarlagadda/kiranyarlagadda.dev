// Keep Three.js off touch-only and reduced-motion visits.
const effects = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let field;

async function syncEffects() {
  if (!effects.matches) {
    field?.destroy();
    field = null;
    return;
  }

  try {
    const { mountCardField } = await import('./cards.js');
    // The preference can change while the module is in flight.
    if (effects.matches && !field) field = mountCardField();
  } catch (error) {
    console.warn('Card effects unavailable. Using the CSS background.', error);
  }
}

effects.addEventListener('change', syncEffects);
syncEffects();
