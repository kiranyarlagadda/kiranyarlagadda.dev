// Exercise the compiled page with the production policy and local Chrome.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const origin = 'https://projects.invalid';
const policy = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'";

// Bound the translucent card against the least favorable shader color.
async function checkContrast(page, scheme) {
  await page.emulateMedia({ colorScheme: scheme });
  const ratios = await page.evaluate(dark => {
    const rgb = value => value.match(/[\d.]+/g).map(Number);
    function luminance(channels) {
      const [r, g, b] = channels.map(c => {
        const v = c / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    const card = document.querySelector('[data-card]');
    const [r, g, b, a] = rgb(getComputedStyle(card).backgroundColor);
    const bg = luminance([r, g, b].map(c => c * a + (dark ? 255 : 0) * (1 - a)));
    return ['p', '.tech li', '.primary'].map(selector => {
      const fg = luminance(rgb(getComputedStyle(card.querySelector(selector)).color));
      return (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
    });
  }, scheme === 'dark');
  assert.ok(ratios.every(value => value >= 4.5), scheme + ' card contrast ' + ratios.join(', '));
}

async function check(browser, { name, options, noGL, blockCards, delayCards }) {
  const page = await browser.newPage(options);
  page.setDefaultTimeout(10000);
  const errors = [];
  const scripts = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (/Content Security Policy|Shader Error/.test(message.text())) errors.push(message.text());
  });
  let release;
  const delayed = new Promise(resolve => { release = resolve; });
  await page.route('**/*', async route => {
    const { origin: host, pathname } = new URL(route.request().url());
    if (host !== origin || !/^\/(assets\/)?[\w.-]+\.(js|css|html|svg|ico|png)$/.test(pathname)) return route.abort();
    if (pathname.endsWith('.js')) scripts.push(pathname);
    if (pathname === '/assets/card-field.js') {
      if (blockCards) return route.abort();
      if (delayCards) await delayed;
    }
    return route.fulfill({ path: path.join(root, pathname), headers: { 'Content-Security-Policy': policy } });
  });

  // Count submissions from the real renderer, including after a live preference change.
  await page.addInitScript(disable => {
    window.draws = 0;
    const gl = WebGL2RenderingContext.prototype;
    const draw = gl.drawElementsInstanced;
    gl.drawElementsInstanced = function (...args) {
      window.draws++;
      return draw.apply(this, args);
    };
    if (disable) {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.startsWith('webgl') ? null : get.call(this, type, ...args);
      };
    }
  }, !!noGL);

  try {
    await Promise.all([
      delayCards && page.waitForRequest(origin + '/assets/card-field.js'),
      page.goto(origin + '/projects.html', { waitUntil: 'domcontentloaded' }),
    ]);
    if (delayCards) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
      release();
    }
    await page.waitForLoadState('networkidle');
    const cards = page.locator('[data-card]');
    assert.ok((await cards.count()) > 0);
    for (const [project, repo] of [
      ['Element Lab', 'element-lab'], ['Arcade', 'arcade'], ["Kiran's Paper", 'kindle-paper'],
    ]) {
      const source = page.getByRole('link', { name: 'Source for ' + project, exact: true });
      assert.equal(await source.getAttribute('href'), 'https://github.com/kiranyarlagadda/' + repo);
    }
    if (name === 'desktop') {
      const rows = await cards.evaluateAll(elements => elements.map(card => ({
        top: card.offsetTop, actions: card.querySelector('.actions').getBoundingClientRect().bottom,
      })));
      for (const [i, card] of rows.entries()) {
        if (i && card.top === rows[i - 1].top) {
          assert.ok(Math.abs(card.actions - rows[i - 1].actions) < 1, 'Card actions should line up');
        }
      }
    }
    if (options.hasTouch) {
      const width = options.viewport.width;
      const layout = await cards.evaluateAll(elements => {
        const grid = document.querySelector('.grid').getBoundingClientRect();
        return {
          scrollWidth: Math.max(document.body.scrollWidth, document.documentElement.scrollWidth),
          cardsFit: elements.every(card => {
            const rect = card.getBoundingClientRect();
            return rect.left >= grid.left && rect.right <= grid.right;
          }),
        };
      });
      assert.ok(layout.scrollWidth <= width, `Projects scroll width ${layout.scrollWidth} exceeds ${width}px`);
      assert.ok(layout.cardsFit, `Project cards extend beyond the grid at ${width}px`);
    }
    await page.getByRole('link', { name: 'Open the lab' }).focus();
    const active = () => page.evaluate(() => document.documentElement.classList.contains('gl-ready'));
    assert.ok(!scripts.includes('/assets/cards.js'), 'legacy renderer starts itself');
    if (delayCards) {
      assert.ok(scripts.includes('/assets/card-field.js'));
      assert.equal(await active(), false);
      assert.equal(await page.evaluate(() => window.draws), 0);
    } else if (options.hasTouch || options.reducedMotion === 'reduce') {
      assert.equal(await active(), false);
      assert.deepEqual(scripts.filter(url => /card-field|cards|three/.test(url)), []);
    } else if (blockCards || noGL) {
      assert.ok(scripts.includes('/assets/card-field.js'));
      assert.equal(await active(), false);
      assert.equal(await page.evaluate(() => window.draws), 0);
    } else {
      await cards.first().hover();
      await page.waitForFunction(() => window.draws > 1);
      assert.equal(await active(), true);
      await checkContrast(page, 'light');
      await checkContrast(page, 'dark');
    }

    if (!options.hasTouch && !blockCards && !noGL) {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.waitForFunction(() => window.draws > 1);
      for (let i = 0; i < 2; i++) {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.waitForSelector('html.gl-ready', { state: 'detached' });
        const before = await page.evaluate(() => window.draws);
        await page.evaluate(() => {
          document.dispatchEvent(new Event('visibilitychange'));
          window.dispatchEvent(new Event('resize'));
          window.scrollBy(0, 50);
        });
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        assert.equal(await page.evaluate(() => window.draws), before, 'disposed field drew another frame');
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.waitForFunction(n => window.draws > n + 1, before);
        assert.equal(await active(), true);
      }
      assert.equal(scripts.filter(url => url === '/assets/card-field.js').length, 1);
    }
    assert.deepEqual(errors, []);
    console.log('Projects passed for ' + name);
  } finally {
    release();
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await check(browser, { name: 'desktop', options: {} });
    await check(browser, { name: 'reduced motion', options: { reducedMotion: 'reduce' } });
    await check(browser, { name: 'motion change during download', options: {}, delayCards: true });
    await check(browser, { name: 'touch', options: { hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } } });
    await check(browser, { name: 'narrow touch', options: { hasTouch: true, isMobile: true, viewport: { width: 320, height: 568 } } });
    await check(browser, { name: 'unavailable WebGL', options: {}, noGL: true });
    await check(browser, { name: 'failed module', options: {}, blockCards: true });
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
