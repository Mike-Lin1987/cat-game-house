'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const { createRequire } = require('node:module');
const path = require('node:path');

function loadPlaywright() {
  try { return require('playwright'); } catch (_error) {
    const candidates = [
      process.env.PLAYWRIGHT_NODE_MODULES,
      path.join(process.env.USERPROFILE || '', '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules'),
    ].filter(Boolean);
    for (const modulesPath of candidates) {
      const packageFile = path.join(modulesPath, 'playwright', 'package.json');
      if (fs.existsSync(packageFile)) return createRequire(packageFile)('playwright');
    }
    throw new Error('找不到 Playwright。請在 Codex Desktop 執行，或將 PLAYWRIGHT_NODE_MODULES 指向含 playwright 的 node_modules。');
  }
}

const { chromium } = loadPlaywright();
let server;
let browser;

(async () => {
  const root = process.env.MATH_SMOKE_ROOT || path.resolve(__dirname, '../../../dist/client');
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
  server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    let filename = path.resolve(root, relative);
    if (filename.startsWith(`${root}${path.sep}`) && fs.existsSync(filename) && fs.statSync(filename).isDirectory()) {
      filename = path.join(filename, 'index.html');
    }
    if (!filename.startsWith(`${root}${path.sep}`) || !fs.existsSync(filename) || !fs.statSync(filename).isFile()) { response.writeHead(404).end('not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream' });
    fs.createReadStream(filename).pipe(response);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const launchOptions = { headless: true };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  else if (process.platform === 'win32') launchOptions.channel = 'chrome';
  browser = await chromium.launch(launchOptions);
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(20_000);
  const consoleErrors = [];
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const location = message.location();
    consoleErrors.push(location.url ? `${message.text()} (${location.url})` : message.text());
  });
  process.stdout.write('browser smoke: mobile gameplay\n');
  await page.goto(`${baseUrl}/games/math-adventure/index.html`, { waitUntil: 'domcontentloaded' });
  assert.match(await page.locator('h1').innerText(), /一年級數學冒險/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
  await page.screenshot({ path: path.resolve(__dirname, '../../../.scratch/math-adventure/mobile-home.png'), fullPage: true });
  await page.getByRole('button', { name: /開始冒險/ }).click();
  assert.equal(await page.locator('.answer-button').count(), 3);
  assert.deepEqual(await page.evaluate(() => [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src)), []);
  await page.locator('.answer-button').nth(1).click();
  await page.getByRole('button', { name: /下一題/ }).click();
  assert.match(await page.locator('.game-hud strong').innerText(), /本輪 2 \/ 200/);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /開始冒險/ }).click();
  assert.match(await page.locator('.game-hud strong').innerText(), /本輪 2 \/ 200/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
  await page.screenshot({ path: path.resolve(__dirname, '../../../.scratch/math-adventure/mobile-game.png'), fullPage: true });
  await page.getByRole('button', { name: /回首頁/ }).click();
  await page.getByRole('button', { name: /選擇單元/ }).first().click();
  assert.equal(await page.locator('[data-action="start-unit"]').count(), 9);
  await page.getByRole('button', { name: /練習單元 2/ }).click();
  await page.locator('.measurement-bars--same-start').waitFor({ state: 'visible' });
  assert.equal(await page.locator('.measurement-bars--same-start').count(), 1);
  const lineStarts = await page.locator('.measurement-bars--same-start span').evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().left)));
  assert.equal(new Set(lineStarts).size, 1);
  await page.getByRole('button', { name: /回首頁/ }).click();
  await page.getByRole('button', { name: /選擇單元/ }).first().click();
  await page.getByRole('button', { name: /練習單元 9/ }).click();
  await page.locator('svg.clock').first().waitFor({ state: 'visible' });
  assert.equal(await page.locator('svg.clock').count() >= 1, true);
  await page.keyboard.press('1');
  assert.equal(await page.locator('.feedback').count(), 1);
  await page.waitForTimeout(950);
  await page.keyboard.press('Enter');
  assert.match(await page.locator('.game-hud strong').innerText(), /本輪 2 \/ 15/);
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.getByRole('button', { name: /回首頁/ }).click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
  await page.screenshot({ path: path.resolve(__dirname, '../../../.scratch/math-adventure/desktop-home.png'), fullPage: true });
  process.stdout.write('browser smoke: unit milestone\n');
  await page.evaluate(() => {
    const progress = window.MathAdventureCore.createDefaultProgress({ seed: 25 });
    const unitOneIds = window.MathAdventureQuestions.QUESTIONS.filter((question) => question.unitId === 1).map((question) => question.id);
    const lastId = unitOneIds.at(-1);
    const completedQuestionIds = unitOneIds.slice(0, -1);
    const attemptsById = Object.fromEntries(completedQuestionIds.map((id) => [id, { attempts: 1, correctAttempts: 1, firstTryCorrect: true }]));
    const remaining = progress.adventureDeck.filter((id) => !completedQuestionIds.includes(id) && id !== lastId);
    const migrated = window.MathAdventureCore.sanitizeProgress({ ...progress, completedQuestionIds, correctQuestionIds: completedQuestionIds, attemptsById, adventureDeck: [...completedQuestionIds, lastId, ...remaining], adventureIndex: completedQuestionIds.length });
    localStorage.setItem('math-adventure:v2', JSON.stringify(migrated));
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /開始冒險/ }).click();
  await page.locator('.answer-button').first().click();
  await page.getByRole('button', { name: /下一題/ }).click();
  assert.equal(await page.locator('[data-screen="unit-milestone"]').count(), 1);
  await page.getByRole('button', { name: /先回首頁/ }).click();
  process.stdout.write('browser smoke: portal and service worker install\n');
  await page.goto(`${baseUrl}/index.html`, { waitUntil: 'domcontentloaded' });
  assert.equal(await page.getByText('一年級數學冒險', { exact: true }).count() > 0, true);
  assert.equal(await page.locator('img[src="./assets/game-covers/math-adventure.webp"]').evaluate((image) => image.naturalWidth > 0), true);
  await page.evaluate(async () => Promise.race([
    navigator.serviceWorker.ready,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Service Worker 在 120 秒內未接管頁面')), 120_000)),
  ]));
  if (!await page.evaluate(() => Boolean(navigator.serviceWorker.controller))) {
    await page.reload({ waitUntil: 'domcontentloaded' });
  }
  assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), true);
  process.stdout.write('browser smoke: service worker controlled, preparing question 101\n');
  await page.goto(`${baseUrl}/games/math-adventure/index.html`, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.setItem('math-adventure:v2', JSON.stringify(window.MathAdventureCore.createDefaultProgress({ seed: 101 }))));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /開始冒險/ }).click();
  const offlineQuestion = await page.locator('.game-hud strong').innerText();
  assert.match(offlineQuestion, /本輪 1 \/ 200/);
  await new Promise((resolve) => server.close(resolve));
  server = null;
  process.stdout.write('browser smoke: server stopped, offline reload\n');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /開始冒險/ }).click();
  assert.equal(await page.locator('.game-hud strong').innerText(), offlineQuestion);
  assert.deepEqual(await page.evaluate(() => [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src)), []);
  await page.locator('.answer-button').first().click();
  assert.equal(await page.locator('.feedback').count(), 1);
  assert.deepEqual(consoleErrors, []);
  await browser.close();
  browser = null;
  process.stdout.write('browser smoke passed: Sites build, portal, mobile/desktop, answer, keyboard, clock unit, reload resume, SW-controlled offline question 101, no overflow\n');
})().catch(async (error) => {
  console.error(error);
  if (browser) await browser.close().catch(() => {});
  if (server && server.listening) await new Promise((resolve) => server.close(resolve));
  process.exitCode = 1;
});
