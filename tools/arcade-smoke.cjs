// Run after npm run build. Uses Playwright and local Chrome.
// node tools/arcade-smoke.cjs
// All traffic is intercepted. No server, live accounts or deploy required.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const url = 'https://cabinet.invalid/arcade/';

async function checkDrawer(page) {
  const state = () => page.getAttribute('#state', 'data-state');
  const active = ['running', 'countdown'];
  for (const [game, action] of [
    ['volley', 'Serve'], ['drift', 'Start'], ['echo', 'Play'], ['undertow', 'Down'],
    ['switchyard', 'Start'], ['cascade', 'Start'], ['apogee'], ['aim'],
  ]) {
    await page.goto(url + '#' + game);
    await page.waitForSelector('#stage[name="' + game + '"]');
    await page.waitForSelector('#gear:enabled');
    if (action) await page.getByRole('button', { name: action, exact: true }).click();
    else await page.click('#stage canvas');
    await page.waitForSelector('#state:is([data-state=running],[data-state=countdown])', { state: 'attached' });
    await page.click('#gear');
    assert.equal(await state(), 'paused', game + ' continued behind Controls');
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    assert.equal(await state(), 'paused', game + ' resumed under the drawer');
    await page.keyboard.press('Escape');
    assert.ok(active.includes(await state()), game + ' did not resume');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'gear');

    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'stage', game + ' lost keyboard access');

    if (game === 'volley') {
      await page.click('#stage [data-action=pause]');
      assert.equal(await state(), 'paused');
      await page.click('#gear');
      await page.click('#drawerClose');
      assert.equal(await state(), 'paused', 'Controls cleared a manual pause');
      await page.click('#stage [data-action=pause]');
      assert.ok(active.includes(await state()), 'manual resume was blocked');
    }
  }
  // A hash change disposes the covered game. Its pause must stay with it.
  await page.click('#gear');
  await page.goto(url + '#chess');
  await page.waitForSelector('#stage[name=chess]');
  await page.waitForSelector('#gear:enabled');
  assert.equal(await state(), 'running');
  assert.ok(await page.isHidden('#drawer'));
  console.log('Drawer passed for eight timed games, manual pause and navigation');
}

async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 320 ? 568 : 800 },
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let release;
  const stalled = new Promise(resolve => { release = resolve; });
  let requests = 0;
  let mode = 'slow';
  await page.route('**/*', async route => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== new URL(url).origin) return route.abort();
    if (pathname === '/arcade/') return route.fulfill({ path: path.join(root, 'arcade/index.html') });
    if (!/^\/(assets|arcade)\/[\w-]+\.(js|css|svg|ico|png)$/.test(pathname)) return route.abort();
    if (pathname === '/assets/aim.js') {
      requests++;
      if (mode === 'slow') await stalled;
      if (mode === 'fail') return route.abort();
    }
    return route.fulfill({ path: path.join(root, pathname) });
  });

  try {
    await page.goto(url);
    await page.waitForSelector('#select');
    assert.equal(requests, 0, 'menu loaded a game eagerly');
    await page.keyboard.press('Home');
    await page.keyboard.press('Enter');
    await page.waitForSelector(width === 320 ? '#retry' : '#loading');
    const lateResponse = page.waitForResponse(response => response.url().endsWith('/assets/aim.js'));
    await page.click('#back');
    await page.getByRole('button', {name: 'Chess', exact: true}).click();
    await page.click('#start');
    await page.waitForFunction(() => document.querySelector('#stage').game);
    release();
    await (await lateResponse).finished();
    await page.waitForLoadState('networkidle');
    assert.equal(await page.getAttribute('#stage', 'name'), 'chess', 'late import replaced Chess');
    assert(await page.isHidden('#loading'));
    assert.equal(requests, 1);

    mode = 'fail';
    await page.goto(url + '?retry#aim');
    await page.waitForSelector('#retry');
    assert.equal(await page.getAttribute('#state', 'data-state'), 'error');
    assert.equal(await page.getAttribute('#stage', 'aria-busy'), null);
    mode = 'ok';
    await page.click('#retry');
    await page.waitForFunction(() => document.querySelector('#stage').game);
    assert.equal(await page.getAttribute('#stage', 'name'), 'aim');
    assert.equal(requests, 3, 'expected exactly one request for each launch');
    await page.click('#gear');
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'gear');
    await page.click('#back');
    await page.waitForSelector('#select');
    assert.equal(await page.getAttribute('#stage', 'name'), null);
    if (width === 1100) await checkDrawer(page);
    assert.deepEqual(errors, []);
    console.log('Cabinet passed at ' + width + 'px');
  } finally {
    release();
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [1100, 320]) await check(browser, width);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
