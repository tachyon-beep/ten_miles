/* Run with Node and Playwright's Chromium. See the root README. */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test, before, after } = require('node:test');
const { chromium } = require('playwright');

const readGame = file => readFileSync(path.join(__dirname, '..', file), 'utf8');
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => { await browser?.close(); });

async function openGame(t, file, randomSeed) {
  const page = await browser.newPage();
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  t.after(() => assert.deepEqual(errors, []));
  // Serve the actual HTML locally to the browser, including its normal origin storage.
  await page.route('**/*', route => {
    if (route.request().url() === 'https://basin.test/' + file) {
      return route.fulfill({ contentType: 'text/html', body: readGame(file) });
    }
    return route.abort();
  });
  if (randomSeed !== undefined) {
    await page.addInitScript(seed => {
      if (seed === 'quiet') {
        Math.random = () => 0.99;
        return;
      }
      Math.random = () => {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    }, randomSeed);
  }
  await page.goto('https://basin.test/' + file);
  return page;
}

const pastTheDam = ['thumb','eat','thumb','thumb','thumb','thumb','ev:1','thumb','thumb','eat','ev:1','thumb','thumb','continue'];
const throughTheStudio = ['thumb','thumb','eat','thumb','thumb','thumb','eat','thumb','thumb','ev:1','thumb','ev:1','thumb','thumb','thumb','thumb','thumb','eat','thumb','thumb','eat','thumb','thumb','continue'];
for (const [door, road, ending] of [
  ['out', pastTheDam, /Travis walks Heather a little way/],
  ['in', throughTheStudio, /saving the first sentence for Heather/]
]) {
  test('Heather’s promise on day 15, dam choice ' + door, async t => {
    const page = await openGame(t, 'index.html');
    const choose = action => page.locator('[data-action="' + action + '"]').click();
    await page.locator('#seedin').fill('15');
    const actions = [
      'seed','toggle:Nadia','toggle:Devon','toggle:Sam','toshop',
      'buy:cooler','buy:socks','buy:sign','buy:atlas','depart',
      'rest','walk','walk','walk','walk','walk','dam:' + door,...road
    ];
    for (const action of actions) await choose(action);
    assert.equal(await page.locator('#ending-title').getAttribute('data-ending'), 'group');
    assert.match(await page.locator('.story').innerText(), ending);
  });
}

test('A damaged personal best preserves the rest of the gallery', async t => {
  const page = await openGame(t, 'index.html');
  await page.evaluate(() => localStorage.setItem('tmu-record', JSON.stringify({
    runs: 4, ranks: { 'People Who Went Outside': 3 }, best: { mile: 'almost' }
  })));
  await page.reload();
  assert.match(await page.locator('main').innerText(), /Expeditions on file: 4\. Ranks found: 1/);
  await page.locator('#seedin').fill('15fish');
  await page.locator('#seedin').press('Enter');
  assert.equal(await page.locator('#seedin').getAttribute('aria-invalid'), 'true');
});

// Interstitials describe things that happened during the previous road action.
async function nightWalk(page, actions) {
  await page.getByRole('button', { name: /^Lock up and start/ }).click();
  const interlude = page.getByRole('button', { name: /^(Go on$|Walk together|Keep going$|Walk faster$|Get up|Drink it on the step|Thank him, and thaw|Nod to the cow|Let it ring)/ });
  for (const choice of actions) {
    for (let i = 0; i < 10 && await interlude.count(); i++) await interlude.first().click();
    await page.getByRole('button', { name: choice }).click();
  }
}
const walk = /^Walk on to/;
const outside = /Can we stay out/;
const finish = /^Just say it/;
const withMedicine = [walk, /^Wait by the road/, /^Take Emil's bag/, /^Warm up in the break room/, /^Listen for who else/, /^Wait by the road/];

test('Speaking indoors cannot announce an arrival that already happened', async t => {
  const page = await openGame(t, 'who-else-can-hear/index.html', 'quiet');
  await nightWalk(page, [walk, /Take the ride the crawl/, /^Knock anyway/, walk, walk, /^Walk the bend carefully/, walk, /Can we talk inside/, finish]);
  assert.equal(await page.locator('.stamp').textContent(), 'In person');
  assert.match(await page.locator('.stats').innerText(), /overheard 5\/10/);
  assert.match(await page.locator('main').innerText(), /already here/);
});

for (const [choice, rest, outcome] of [
  ['accept', [/^Write the time/, /^Walk the bend carefully/, /^Warm up in the boiler/, walk], /bag spent the morning/],
  ['decline', [/^Thank them and stay/, walk, /^Knock and deliver/, walk, /^Ask Ruth/], /took his pills with food/]
]) {
  test('Emil’s errand when Travis chooses to ' + choice + ' Cal’s ride', async t => {
    const page = await openGame(t, 'who-else-can-hear/index.html', 5);
    await nightWalk(page, [...withMedicine, ...rest, outside, finish]);
    assert.match(await page.locator('.epi').innerText(), outcome);
    assert.equal((await page.locator('.stamp').textContent()).trim(), 'In person');
  });
}
