'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { CAT_GAME_CATALOG } = require('../js/game-catalog.js');

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

test('Web App Manifest 可由網站根目錄安裝並使用本機圖示', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  const portal = read('index.html');

  assert.equal(manifest.name, '遊戲小屋');
  assert.equal(manifest.short_name, '遊戲小屋');
  assert.equal(manifest.lang, 'zh-Hant');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#fff9ef');
  assert.equal(manifest.background_color, '#fff9ef');
  assert.equal(manifest.icons.length >= 2, true);
  assert.deepEqual(
    manifest.icons.map((icon) => icon.sizes).sort(),
    ['192x192', '512x512'],
  );
  assert.deepEqual(
    manifest.icons.map((icon) => icon.src).sort(),
    [
      './assets/icons/app-icon-192-v2.png',
      './assets/icons/app-icon-512-v2.png',
    ],
  );

  for (const icon of manifest.icons) {
    assert.match(icon.src, /^\.\//);
    assert.doesNotMatch(icon.src, /^(?:https?:)?\/\//i);
    assert.equal(fs.existsSync(path.join(ROOT, icon.src)), true, `缺少 ${icon.src}`);
  }

  assert.match(portal, /rel="icon" href="\.\/assets\/icons\/app-icon-192-v2\.png" type="image\/png"/);
  assert.match(portal, /class="portal-brand"[\s\S]*?src="\.\/assets\/icons\/app-icon-192-v2\.png"/);
  assert.match(portal, /id="install-dialog"[\s\S]*?src="\.\/assets\/icons\/app-icon-192-v2\.png"/);
});

test('入口與遊戲頁共用 manifest 並以正確相對路徑註冊 Service Worker', () => {
  const portal = read('index.html');
  const game = read('games/cat-grid/index.html');

  assert.match(portal, /href="\.\/manifest\.webmanifest"/);
  assert.match(portal, /src="\.\/js\/pwa\.js"/);
  assert.match(portal, /data-service-worker="\.\/service-worker\.js"/);

  assert.match(game, /href="\.\.\/\.\.\/manifest\.webmanifest"/);
  assert.match(game, /src="\.\.\/\.\.\/js\/pwa\.js"/);
  assert.match(game, /data-service-worker="\.\.\/\.\.\/service-worker\.js"/);
  assert.match(portal, /href="\.\/games\/cat-grid\/index\.html"/);
});

test('Service Worker 從 catalog 衍生遊戲快取且只代理同來源 GET', () => {
  const serviceWorker = read('service-worker.js');
  const cacheDefinition = serviceWorker.replace(/importScripts\([^;]+\);/, '');

  assert.match(
    serviceWorker,
    /importScripts\([\s\S]*?\.\/js\/packs\.js[\s\S]*?\.\/games\/cat-triple-match\/js\/config\.js[\s\S]*?\.\/games\/cat-zhuyin-treasure\/js\/config\.js[\s\S]*?\.\/games\/cat-gomoku\/js\/config\.js[\s\S]*?\.\/games\/cat-gomoku\/js\/core\.js[\s\S]*?\.\/games\/cat-gomoku\/js\/storage\.js[\s\S]*?\.\/js\/game-catalog\.js[\s\S]*?\)/,
  );
  assert.match(serviceWorker, /CAT_GAME_CATALOG/);
  assert.match(serviceWorker, /request\.method\s*!==\s*['"]GET['"]/);
  assert.match(serviceWorker, /url\.origin\s*!==\s*self\.location\.origin/);

  for (const game of CAT_GAME_CATALOG) {
    for (const asset of game.offlineAssets) {
      assert.equal(
        cacheDefinition.includes(asset),
        false,
        '遊戲資源應由 catalog 取得，不應逐項硬編碼在 Service Worker',
      );
    }
  }
});

test('入口與 Service Worker 依序執行五子棋 Config、Core、Storage 後可建立 catalog', () => {
  const portalScripts = Array.from(read('index.html').matchAll(/<script src="([^"]+)"/g))
    .map((match) => match[1]);
  const catalogIndex = portalScripts.indexOf('./js/game-catalog.js');
  const portalDependencies = portalScripts.slice(0, catalogIndex + 1);
  const serviceWorkerDependencies = Array.from(
    read('service-worker.js').matchAll(/['"](\.\/[^'"]+\.js)['"]/g),
    (match) => match[1],
  ).slice(0, 8);
  const expected = [
    './js/packs.js',
    './games/cat-triple-match/js/config.js',
    './games/cat-zhuyin-treasure/js/config.js',
    './games/cat-gomoku/js/config.js',
    './games/cat-gomoku/js/core.js',
    './games/cat-gomoku/js/storage.js',
    './js/random-sequence.js',
    './js/game-catalog.js',
  ];

  assert.deepEqual(portalDependencies, expected);
  assert.deepEqual(serviceWorkerDependencies, expected);
  for (const dependencies of [portalDependencies, serviceWorkerDependencies]) {
    const context = vm.createContext({});
    for (const sourcePath of dependencies) {
      vm.runInContext(read(sourcePath.slice(2)), context, { filename: sourcePath });
    }
    assert.equal(context.CAT_GAME_CATALOG.length, 11);
    assert.equal(typeof context.CatGomokuStorage.validateBackup, 'function');
  }
});

test('Service Worker 預先快取目錄網址，避免 Sites 的 index.html 重新導向污染快取', async () => {
  const serviceWorker = read('service-worker.js');
  const listeners = {};
  const precached = [];
  const context = {
    URL,
    importScripts() {},
    self: {
      CAT_GAME_CATALOG: [
        {
          offlineAssets: [
            './games/cat-grid/index.html',
            './tutorials/cat-grid/index.html',
          ],
        },
      ],
      location: { origin: 'https://game.example' },
      addEventListener(type, listener) { listeners[type] = listener; },
      skipWaiting() {},
      clients: { claim() {} },
    },
    caches: {
      open() {
        return Promise.resolve({
          addAll(assets) { precached.push(...assets); },
          put() {},
        });
      },
      keys() { return Promise.resolve([]); },
      delete() { return Promise.resolve(true); },
      match() { return Promise.resolve(null); },
    },
    fetch() { return Promise.reject(new Error('not used')); },
  };
  vm.runInNewContext(serviceWorker, context);
  let installPromise;

  listeners.install({
    waitUntil(value) { installPromise = value; },
  });
  await installPromise;

  assert.equal(precached.includes('./games/cat-grid/'), true);
  assert.equal(precached.includes('./tutorials/cat-grid/'), true);
  assert.equal(precached.some((asset) => asset.endsWith('/index.html')), false);
});

test('Service Worker 不會把帶重新導向歷史的 index.html 快取回覆給 Safari 導覽', async () => {
  const serviceWorker = read('service-worker.js');
  const listeners = {};
  const matched = [];
  const fallbackUrl = 'https://game.example/games/cat-gomoku/index.html';
  const fallbackResponse = { source: 'legacy-precache', redirected: true };
  const networkResponse = {
    source: 'network-directory',
    redirected: false,
    status: 200,
    clone() { return this; },
  };
  let networkRequests = 0;
  const context = {
    URL,
    importScripts() {},
    self: {
      CAT_GAME_CATALOG: [],
      location: { origin: 'https://game.example' },
      addEventListener(type, listener) { listeners[type] = listener; },
      skipWaiting() {},
      clients: { claim() {} },
    },
    caches: {
      match(request) {
        const url = typeof request === 'string' ? request : request.url;
        matched.push(url);
        return Promise.resolve(url === fallbackUrl ? fallbackResponse : null);
      },
      open() { return Promise.resolve({ addAll() {}, put() {} }); },
      keys() { return Promise.resolve([]); },
      delete() { return Promise.resolve(true); },
    },
    fetch(request) {
      networkRequests += 1;
      assert.equal(request.url, 'https://game.example/games/cat-gomoku/');
      return Promise.resolve(networkResponse);
    },
  };
  vm.runInNewContext(serviceWorker, context);
  let responsePromise;

  listeners.fetch({
    request: {
      method: 'GET',
      mode: 'navigate',
      url: 'https://game.example/games/cat-gomoku/',
    },
    respondWith(value) { responsePromise = value; },
  });

  assert.equal(await responsePromise, networkResponse);
  assert.deepEqual(matched, [
    'https://game.example/games/cat-gomoku/',
  ]);
  assert.equal(networkRequests, 1);
});

test('PWA 腳本在 file 協定不註冊，並支援原生安裝提示', () => {
  const pwa = read('js/pwa.js');

  assert.match(pwa, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(pwa, /beforeinstallprompt/);
  assert.match(pwa, /navigator\.serviceWorker\.register/);
  assert.match(pwa, /data-install-app/);
});

test('入口提供全部遊戲進度的備份與還原操作', () => {
  const portal = read('index.html');
  const serviceWorker = read('service-worker.js');

  assert.match(portal, /src="\.\/js\/progress-backup\.js"/);
  assert.match(portal, /src="\.\/js\/progress-ui\.js"/);
  assert.match(portal, /data-backup-progress/);
  assert.match(portal, /data-restore-progress/);
  assert.match(portal, /data-progress-file/);
  assert.match(serviceWorker, /\.\/js\/progress-backup\.js/);
  assert.match(serviceWorker, /\.\/js\/progress-ui\.js/);

  const progressUi = read('js/progress-ui.js');
  assert.match(progressUi, /restoreButton\.focus\(\)/);
});

test('PWA 安裝流程會自動申請持久化儲存空間', () => {
  const pwa = read('js/pwa.js');

  assert.match(pwa, /CatGameProgressBackup/);
  assert.match(pwa, /requestPersistentStorage/);
  assert.match(pwa, /navigator\.storage/);
});

test('手機版安裝按鈕保留可見的「安裝到手機」文字', () => {
  const portal = read('index.html');
  const styles = read('portal.css');

  assert.match(
    portal,
    /data-install-app[\s\S]*?<span>安裝到手機<\/span>/,
  );
  assert.doesNotMatch(
    styles,
    /\.install-button span\s*\{[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\)/s,
  );
  assert.match(
    styles,
    /@media \(max-width: 720px\)[\s\S]*?\.install-button\s*\{[^}]*white-space:\s*nowrap/s,
  );
});

test('入口與遊戲返回連結避開 Sites 的 index.html 重新導向', () => {
  const portalScript = read('js/portal.js');
  const gameScript = read('js/app.js');
  const connectPage = read('games/cat-color-connect/index.html');
  const connectScript = read('games/cat-color-connect/js/app.js');
  const wordPage = read('games/cat-word-solitaire/index.html');
  const wordScript = read('games/cat-word-solitaire/js/app.js');
  const triplePage = read('games/cat-triple-match/index.html');
  const tripleScript = read('games/cat-triple-match/js/app.js');
  const courierPage = read('games/cat-courier/index.html');
  const courierRenderer = read('games/cat-courier/js/renderer.js');
  const courierScript = read('games/cat-courier/js/app.js');
  const gomokuPage = read('games/cat-gomoku/index.html');
  const gomokuScript = read('games/cat-gomoku/js/app.js');
  const zhuyinPage = read('games/cat-zhuyin-treasure/index.html');
  const zhuyinScript = read('games/cat-zhuyin-treasure/js/app.js');
  const mathScript = read('games/math-adventure/js/app.js');

  assert.match(portalScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(portalScript, /\/index\\\.html/);
  assert.match(gameScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(gameScript, /const PORTAL_HREF/);
  assert.match(connectScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(connectScript, /const PORTAL_HREF/);
  assert.match(connectPage, /data-portal-home/);
  assert.match(connectPage, /class="home-cat-icon"/);
  assert.doesNotMatch(connectPage, /class="icon-button home-link"[^>]*>⌂<\/a>/);
  assert.match(wordScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(wordScript, /const PORTAL_HREF/);
  assert.match(wordPage, /href="\.\.\/\.\.\/index\.html"[^>]*data-portal-home/);
  assert.match(tripleScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(tripleScript, /const PORTAL_HREF/);
  assert.match(triplePage, /href="\.\.\/\.\.\/index\.html"[^>]*data-portal-home/);
  assert.match(courierPage, /href="\.\.\/\.\.\/manifest\.webmanifest"/);
  assert.match(courierRenderer, /href="\.\.\/\.\.\/index\.html"[^>]*data-portal-home[^>]*aria-label="回到遊戲小屋"/);
  assert.match(courierScript, /root\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(courierScript, /const PORTAL_HREF/);
  assert.match(gomokuPage, /href="\.\.\/\.\.\/manifest\.webmanifest"/);
  assert.match(gomokuPage, /data-service-worker="\.\.\/\.\.\/service-worker\.js"/);
  assert.match(gomokuScript, /root\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(gomokuScript, /const PORTAL_HREF/);
  assert.match(zhuyinScript, /href="\$\{PORTAL_HREF\}"[^>]*data-portal-home/);
  assert.match(zhuyinScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(zhuyinScript, /const PORTAL_HREF/);
  assert.match(mathScript, /window\.location\.protocol\s*===\s*['"]file:['"]/);
  assert.match(mathScript, /const PORTAL_HREF/);
  assert.match(mathScript, /href="\$\{PORTAL_HREF\}"[^>]*data-portal-home/);
});

test('功能更新會同步更新既有 PWA 離線快取', () => {
  const serviceWorker = read('service-worker.js');
  assert.match(serviceWorker, /const CACHE_VERSION = 'v44';/);
  assert.match(serviceWorker, /cacheInChunks\(cache, OFFLINE_ASSETS\)/);
});
