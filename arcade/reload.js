// Classic script, separate from the cabinet bundle, so it still runs when
// that bundle fails to load. It keeps the deep link (#drift and so on) on
// the fallback Reload link, which plain HTML would drop.
for (const link of document.querySelectorAll('a[data-reload]')) {
  link.addEventListener('click', () => {
    link.href = '/arcade/?refresh=1' + location.hash;
  });
}
