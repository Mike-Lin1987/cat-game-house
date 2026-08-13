'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { createRequire } = require('node:module');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const GAMES = Object.freeze([
  { id: 'cat-zhuyin-treasure', start: '[data-action="start"]', ready: '.option', count: 2, progress: '本組 1 / 5' },
  { id: 'abc-sound', start: '[data-action="start"]', next: '[data-action="challenge"]', ready: '.answer-card', count: 2, progress: '1 / 26' },
  { id: 'math-adventure', start: '[data-action="start-adventure"]', ready: '.answer-button', count: 3, progress: '本輪 1 / 200' },
]);
const VIEWPORTS = Object.freeze([
  { width: 320, height: 720 },
  { width: 390, height: 844 },
]);

function loadPlaywright() {
  try {
    return require('playwright');
  } catch (_error) {
    const candidates = [
      process.env.PLAYWRIGHT_NODE_MODULES,
      path.join(
        process.env.USERPROFILE || '',
        '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules',
      ),
    ].filter(Boolean);
    for (const modulesPath of candidates) {
      const packageFile = path.join(modulesPath, 'playwright', 'package.json');
      if (fs.existsSync(packageFile)) return createRequire(packageFile)('playwright');
    }
    throw new Error('找不到 Playwright，無法執行學習遊戲瀏覽器 QA。');
  }
}

function contentType(filename) {
  return ({
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.webm': 'video/webm',
    '.webmanifest': 'application/manifest+json',
    '.webp': 'image/webp',
  })[path.extname(filename)] || 'application/octet-stream';
}

async function startServer(root) {
  const resolvedRoot = path.resolve(root);
  const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/favicon.ico') {
      response.writeHead(204).end();
      return;
    }
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    let filename = path.resolve(resolvedRoot, relative);
    if (filename.startsWith(`${resolvedRoot}${path.sep}`)
      && fs.existsSync(filename)
      && fs.statSync(filename).isDirectory()) filename = path.join(filename, 'index.html');
    if (!filename.startsWith(`${resolvedRoot}${path.sep}`)
      || !fs.existsSync(filename)
      || !fs.statSync(filename).isFile()) {
      response.writeHead(404).end('not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': contentType(filename), 'Cache-Control': 'no-store' });
    fs.createReadStream(filename).pipe(response);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return {
    server,
    baseUrl: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))),
  };
}

async function inspectPage(page, game, label) {
  await page.locator('#app').waitFor({ state: 'visible' });
  await page.locator(game.start).click();
  if (game.next) await page.locator(game.next).click();
  await page.locator(game.ready).first().waitFor({ state: 'visible' });
  assert.equal(await page.locator(game.ready).count(), game.count, `${label} 選項數量`);
  assert.match(await page.locator('#app').innerText(), new RegExp(game.progress.replaceAll('/', '\\/')));
  const metrics = await page.evaluate(() => ({
    appRootPresent: Boolean(document.querySelector('#app')),
    brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    loadedImageCount: [...document.images].filter((image) => image.complete && image.naturalWidth > 0).length,
    loadedLocalVisualCount: performance.getEntriesByType('resource')
      .filter((entry) => /\.(?:png|webp)(?:$|[?#])/i.test(entry.name)).length,
    title: document.title,
    url: location.href,
  }));
  assert.equal(metrics.appRootPresent, true, `${label} 遊戲根節點`);
  assert.equal(metrics.brokenImages, 0, `${label} 圖片載入`);
  assert.equal(metrics.horizontalOverflow, false, `${label} 水平溢位`);
  assert.ok(
    metrics.loadedImageCount + metrics.loadedLocalVisualCount > 0,
    `${label} 應載入本機圖片`,
  );
  return metrics;
}

async function runOrigin(browser, name, root, evidence) {
  const host = await startServer(root);
  try {
    for (const viewport of VIEWPORTS) {
      for (const game of GAMES) {
        const context = await browser.newContext({ viewport });
        const page = await context.newPage();
        const errors = [];
        page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
        await page.goto(`${host.baseUrl}/games/${game.id}/index.html`, { waitUntil: 'domcontentloaded' });
        const label = `${name} ${game.id} ${viewport.width}px`;
        const metrics = await inspectPage(page, game, label);
        assert.deepEqual(errors, [], `${label} console errors`);
        evidence.responsive.push({ origin: name, game: game.id, viewport: viewport.width, ...metrics });
        await context.close();
      }
    }
  } finally {
    await host.close();
  }
}

async function runFile(browser, evidence) {
  for (const game of GAMES) {
    const context = await browser.newContext({ viewport: VIEWPORTS[1] });
    const page = await context.newPage();
    await page.goto(pathToFileURL(path.join(ROOT, 'games', game.id, 'index.html')).href);
    const metrics = await inspectPage(page, game, `file ${game.id}`);
    evidence.file.push({ game: game.id, ...metrics });
    await context.close();
  }
}

async function runOffline(browser, evidence) {
  const host = await startServer(path.join(ROOT, 'dist/client'));
  const context = await browser.newContext({ viewport: VIEWPORTS[1], serviceWorkers: 'allow' });
  const page = await context.newPage();
  try {
    await page.goto(`${host.baseUrl}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => navigator.serviceWorker.ready);
    if (!await page.evaluate(() => Boolean(navigator.serviceWorker.controller))) {
      await page.reload({ waitUntil: 'networkidle' });
    }
    assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), true, 'Service Worker 應控制 build');
    for (const game of GAMES) {
      await page.goto(`${host.baseUrl}/games/${game.id}/index.html`, { waitUntil: 'domcontentloaded' });
      await page.locator('#app').waitFor({ state: 'visible' });
    }
    await host.close();
    for (const game of GAMES) {
      await page.goto(`${host.baseUrl}/games/${game.id}/index.html`, { waitUntil: 'domcontentloaded' });
      const metrics = await inspectPage(page, game, `offline ${game.id}`);
      assert.match(metrics.url, new RegExp(`/games/${game.id}/`));
      evidence.offline.push({ game: game.id, ...metrics });
    }
  } finally {
    if (host.server.listening) await host.close();
    await context.close();
  }
}

(async () => {
  const { chromium } = loadPlaywright();
  const launchOptions = { headless: true };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  else if (process.platform === 'win32') launchOptions.channel = 'chrome';
  const browser = await chromium.launch(launchOptions);
  const evidence = { generatedAt: new Date().toISOString(), responsive: [], file: [], offline: [] };
  try {
    await runOrigin(browser, 'source', ROOT, evidence);
    await runOrigin(browser, 'build', path.join(ROOT, 'dist/client'), evidence);
    await runFile(browser, evidence);
    await runOffline(browser, evidence);
  } finally {
    await browser.close();
  }
  const output = path.join(ROOT, '.scratch/random-learning-rounds/browser-qa.json');
  fs.writeFileSync(output, `${JSON.stringify(evidence, null, 2)}\n`);
  process.stdout.write(`learning games browser QA passed: ${evidence.responsive.length} responsive, ${evidence.file.length} file, ${evidence.offline.length} offline\n`);
})().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exitCode = 1;
});
