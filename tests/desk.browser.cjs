// Run with playwright-core and a local site on port 8873 (or set BASE_URL).
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const base = process.env.BASE_URL || 'http://127.0.0.1:8873';

(async () => {
  const browser = process.env.CDP_URL
    ? await chromium.connectOverCDP(process.env.CDP_URL)
    : await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const context = await browser.newContext({ locale: 'zh-CN', reducedMotion: 'reduce', colorScheme: 'light' });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin
      ? route.continue() : route.abort());
    const visit = path => page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const setWidth = width => page.setViewportSize({ width, height: 844 });
    const visible = selector => page.locator(selector).isVisible();
    const checkWidth = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth), 'horizontal overflow at ' + page.url());
    const checkScene = async dark => {
      const scene = await page.locator('#hero .desk-scene').evaluate(async element => {
        const style = getComputedStyle(element);
        const image = new Image();
        image.src = style.backgroundImage.match(/^url\(["']?([^"')]+)/)[1];
        await image.decode();
        return [new URL(image.src).pathname, image.naturalWidth, image.naturalHeight, style.filter, style.mixBlendMode];
      });
      assert.deepEqual(scene, [
        dark ? '/images/knowledge-desk-night.webp' : '/images/knowledge-desk.webp',
        2172, 724, 'none', dark ? 'normal' : 'multiply'
      ]);
    };

    await visit('/');
    await checkScene(false);
    const news = '.news-preview[data-news-id]';
    const research = '.news-preview[data-research-id]';
    await page.click('[data-show="research"]');
    assert.equal(await page.locator(research + ':visible').count(), 3);
    assert.equal(await page.locator(news + ':visible').count(), 0);
    await page.click('[data-show="news"]');
    assert.equal(await page.locator(news + ':visible').count(), 3);
    assert.equal(await page.locator(research + ':visible').count(), 0);
    await page.click('[data-show="all"]');
    const dates = await page.locator('#combined-updates .news-meta time').evaluateAll(times => times.map(time => time.dateTime));
    assert.equal(dates.length, 6);
    assert.deepEqual(dates, [...dates].sort().reverse());

    const first = page.locator(news).first();
    const id = await first.getAttribute('data-news-id');
    await first.locator('.desk-save').click();
    assert.equal(await first.locator('.desk-save').getAttribute('aria-pressed'), 'true');
    assert.ok(!(await visible('#content-preview')));
    await first.locator('.news-main-link').click();
    assert.ok(await visible('#content-preview[open] .editorial-body'));
    await page.keyboard.press('Escape');
    await page.click('.desk-saved-trigger');
    assert.equal(await page.locator('#desk-saved li a').innerText(), await first.locator('h3').innerText());
    await page.keyboard.press('Escape');
    await page.click('.search-trigger');
    assert.ok(await visible('#search-content[open] #spotlight-query'));
    await page.keyboard.press('Escape');
    await page.click('#theme-toggle');
    assert.ok(await visible('body.dark'));
    await checkScene(true);
    await page.click('.language-switch summary');
    await Promise.all([page.waitForURL('**/en/**'), page.click('[data-language="en"]')]);
    assert.ok(await visible('body.dark'));
    await checkScene(true);
    await page.click('.desk-saved-trigger');
    assert.equal(await page.locator('#desk-saved li a').innerText(), await first.locator('h3').innerText());
    await Promise.all([page.waitForURL('**/en/news/**'), page.click('#desk-saved li a')]);
    assert.equal(new URL(page.url()).hash, '#entry-' + id);
    assert.equal(await page.locator(':target .desk-save').getAttribute('aria-pressed'), 'true');
    await page.click('.desk-saved-trigger');
    await page.click('#desk-saved li button');
    assert.ok(await visible('.saved-empty'));
    assert.equal(await page.locator(':target .desk-save').getAttribute('aria-pressed'), 'false');
    await page.keyboard.press('Escape');

    await setWidth(390);
    await page.focus('.navbar-toggler');
    await page.keyboard.press('Enter');
    assert.ok(await visible('#navbarContent'));
    assert.ok(await visible('#navbarContent a:focus'));
    await page.keyboard.press('Escape');
    assert.ok(!(await visible('#navbarContent')));
    await page.click('.navbar-toggler');
    await Promise.all([page.waitForURL('**/en/?*'), page.click('a[data-i18n="desk.overview"]')]);
    await checkWidth();
    for (const [lang, width] of [['ja', 320], ['ru', 768], ['zh-TW', 1024]]) {
      await setWidth(width);
      await visit('/' + lang + '/');
      await checkWidth();
      assert.ok(await visible('.desk-scene'));
      await checkScene(true);
      assert.equal(await page.locator('.home-topics .topic-links a').count(), 3);
    }
    await page.click('#theme-toggle');
    await checkScene(false);
    assert.deepEqual(errors, []);
    console.log('Passed desk filters, previews, reading list across editions, search, theme, mobile navigation and layout.');
  } finally {
    await context.close();
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
