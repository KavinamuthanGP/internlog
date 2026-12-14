const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const puppeteer = require(path.join(execSync('npm root -g').toString().trim(), 'puppeteer-core'));

async function verify() {
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => {
      const url = new URL(request.url());
      if (url.hostname !== 'internlog.test') return request.abort();
      const file = path.join('dist', url.pathname === '/' ? 'index.html' : url.pathname);
      if (!fs.existsSync(file)) return request.abort();
      const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css' };
      return request.respond({ contentType: types[path.extname(file)], body: fs.readFileSync(file) });
    });
    await page.goto('http://internlog.test');
    const nav = async index => {
      await page.waitForSelector('nav');
      await page.$eval('nav button:nth-child(' + index + ')', e => e.click());
    };
    const submit = () => page.click('form button[type=submit]');
    const get = key => page.evaluate(k => localStorage.getItem(k), key);
    await nav(2);
    await page.click('header.tracker-heading button');
    for (const field of ['company', 'role', 'location']) await page.type('#application-' + field, 'Audit');
    await submit();
    await page.click('[aria-label="Edit Audit application"]');
    await page.type('#application-role', ' changed');
    await submit();
    assert.ok(JSON.parse(await get('internlog-internships')).some(x => x.role.includes('changed')));
    await page.click('[aria-label="Delete Audit application"]');
    await page.click('dialog button:last-child');
    assert.ok(!JSON.parse(await get('internlog-internships')).some(x => x.company === 'Audit'));
    await page.emulateTimezone('America/Los_Angeles');
    await page.evaluate(() => {
      const NativeDate = Date;
      window.testNow = new NativeDate(2026, 11, 31, 23, 59).getTime();
      window.Date = class extends NativeDate {
        constructor(...args) { super(...(args.length ? args : [window.testNow])); }
        static now() { return window.testNow; }
      };
    });
    await nav(3);
    await page.waitForSelector('.journal');
    await page.evaluate(() => { window.testNow += 120000; });
    await page.click('header.tracker-heading button');
    assert.equal(await page.$eval('#skill-date', e => e.value), '2027-01-01');
    await page.type('#skill-name', 'Audit');
    await page.click('header.tracker-heading button');
    await page.evaluate(() => { window.testNow += 86400000; });
    await page.click('header.tracker-heading button');
    assert.equal(await page.$eval('#skill-date', e => e.value), '2027-01-01');
    assert.equal(await page.$eval('#skill-name', e => e.value), 'Audit');
    await submit();
    await page.click('[aria-label="Delete Audit entry"]');
    await page.click('dialog button:last-child');
    assert.ok(!JSON.parse(await get('internlog-skills')).some(x => x.name === 'Audit'));
    await nav(4);
    await page.click('.profile header button');
    await page.type('#profile-name', ' saved');
    await submit();
    const saved = await get('internlog-profile');
    assert.ok(JSON.parse(saved).name.includes('saved'));
    await page.click('.profile header button');
    await page.type('#profile-name', ' discarded');
    await page.click('form button[type=button]');
    assert.equal(await get('internlog-profile'), saved);
    for (const raw of ['broken', '{"name":"Valid field","email":42}']) {
      await nav(1);
      await page.evaluate(value => localStorage.setItem('internlog-profile', value), raw);
      await nav(4);
      await page.waitForSelector('.profile [role=alert]');
      await page.click('.profile header button');
      assert.equal(await page.$eval('#profile-name', e => e.value), raw === 'broken' ? '' : 'Valid field');
      await page.type('#profile-bio', 'Recovery draft');
      await page.$eval('form', e => e.requestSubmit());
      assert.equal(await page.$eval('#profile-bio', e => e.value), 'Recovery draft');
      assert.equal(await get('internlog-profile'), raw);
    }
    await nav(1);
    await page.evaluate(() => {
      const original = Storage.prototype.getItem;
      Storage.prototype.getItem = function(key) {
        if (key === 'internlog-profile') throw new DOMException('Denied', 'SecurityError');
        return original.call(this, key);
      };
    });
    await nav(4);
    await page.waitForSelector('.profile [role=alert]');
    await page.click('.profile header button');
    assert.equal(await page.$eval('form button[type=submit]', e => e.disabled), true);
    console.log('Production Chrome passed Tracker CRUD, Journal add/delete, healthy Profile Save/Cancel, malformed/partial/denied Profile recovery and draft protection.');
  } finally {
    await browser.close();
  }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
