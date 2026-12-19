// Run after npm run build. Uses Playwright and local Chrome.
// node tools/arcade-smoke.cjs
// All traffic is intercepted. No server, live accounts or deploy required.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const url = 'https://cabinet.invalid/arcade/';

async function checkGuides(page) {
  for (const [game, hint] of [
    ['volley', 'O/L'], ['apogee', 'Space'], ['drift', 'A/D'], ['switchyard', '1, 2 and 3'],
    ['fold', '←/→'], ['echo', 'A, S, D and F'], ['undertow', 'WASD'],
  ]) {
    await page.goto(url + '#' + game);
    await page.waitForSelector('#stage[name="' + game + '"]');
    await page.click('#gear:enabled');
    const how = page.locator('#how');
    assert.ok((await how.innerText()).includes(hint), game + ' missing controls');
    assert.ok(await how.evaluate(el => el.scrollWidth <= el.clientWidth), game + ' instructions overflow');
    await page.click('#drawerClose');
  }
}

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

async function checkSoundReset(page) {
  const cabinet = page.locator('#cabSound');
  const sound = page.locator('#drawer input[data-key=sound]');
  // SW-022: each cabinet preference opposes the cartridge default.
  for (const [game, enabled] of [['echo', false], ['chess', true]]) {
    if (await cabinet.getAttribute('aria-pressed') !== String(enabled)) await cabinet.click();
    assert.equal(await cabinet.getAttribute('aria-pressed'), String(enabled));
    await page.goto(url + '#' + game);
    await page.waitForSelector('#stage[name="' + game + '"]');
    await page.click('#gear:enabled');
    assert.equal(await sound.isChecked(), enabled, game + ' ignored cabinet sound at launch');

    // Reset both an untouched setting and a local override.
    for (const override of [false, true]) {
      if (override) await sound.setChecked(!enabled);
      await page.click('#reset');
      assert.equal(await sound.isChecked(), enabled, game + ' reset showed the wrong sound setting');
      assert.equal(await page.getAttribute('#stage', 'sound'), String(enabled), game + ' reset lost cabinet sound');
    }
    await page.click('#drawerClose');
    await page.click('#back');
    await page.waitForSelector('#select');
    assert.equal(await cabinet.getAttribute('aria-pressed'), String(enabled), game + ' changed cabinet sound');
  }
}

async function checkSettings(page, touch) {
  const control = key => page.locator('#drawer :is(input,select)[data-key="' + key + '"]');
  for (const game of ['switchyard', 'undertow', 'echo']) {
    await page.goto(url + '#' + game);
    const toggle = page.locator('#stage[name="' + game + '"] :is(button[data-action=sound],button.undertow-speaker)');
    await toggle.click();
    await page.click('#gear');
    assert(await control('sound').isChecked(), game + ' local sound missing');
    await control('sound').uncheck();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false', game + ' ignored drawer mute');
    await page.click('#drawerClose');
  }
  await page.goto(url + '#aim');
  await page.waitForSelector('#stage[name=aim]');
  await page.click('#gear');
  if (touch) {
    for (const key of ['input', 'sensitivity', 'crosshair']) assert.equal(await control(key).count(), 0, key);
  } else {
    assert(await control('sensitivity').isDisabled());
    await control('input').selectOption('raw');
    assert(await control('sensitivity').isEnabled());
    assert(await control('crosshair').isEnabled());
    await page.goto(url + '#blueprint');
    await page.waitForSelector('#stage[name=blueprint]');
    await page.click('#gear');
    assert(await control('sensitivity').isEnabled(), 'Blueprint sensitivity disabled');
    await control('sensitivity').press('ArrowRight');
    assert.equal(await page.getAttribute('#stage', 'sensitivity'), '1.05');
  }
  await page.goto(url + '#volley');
  await page.selectOption('#stage select[data-param=mode]', 'local');
  await page.selectOption('#stage select[data-param=target]', '5');
  await page.click('#stage [data-action=sound]');
  await page.click('#gear');
  assert.equal(await control('mode').inputValue(), 'local');
  assert.equal(await control('target').inputValue(), '5');
  assert(await control('sound').isChecked());
  await page.click('#drawerClose');
  await page.click('#stage [data-action=sound]');
  await page.click('#gear');
  assert.equal(await control('sound').isChecked(), false);
}

async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 320 ? 568 : 800 },
    hasTouch: width === 320,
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
    await page.goto(url);
    await page.waitForSelector('#select');
    await checkSettings(page, width === 320);
    await page.goto(url);
    await checkSoundReset(page);
    await checkGuides(page);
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
