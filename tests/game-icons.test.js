'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const {
  loadGameIconManifest,
  validateGameIconManifest,
  validateProjectGameIcons,
} = require('../scripts/game-icon-contract.js');
const { CAT_GAME_CATALOG } = require('../js/game-catalog.js');

test('遊戲圖示 manifest 使用穩定 ID、中文標籤與安全的本機 WebP 路徑', () => {
  const manifest = loadGameIconManifest(ROOT);
  const errors = validateGameIconManifest(manifest, { root: ROOT });

  assert.deepEqual(errors, []);
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.style.id, 'soft-3d-clay-family');

  const catGrid = manifest.games.find((game) => game.id === 'cat-grid');
  assert.ok(catGrid, '缺少 cat-grid 圖示清單');
  assert.equal(catGrid.icons.length, 17);
  assert.deepEqual(
    catGrid.icons.filter((icon) => icon.role === 'mascot').map((icon) => icon.id),
    ['cat-tricolor', 'cat-orange', 'cat-gray'],
  );
});

test('專案圖示驗證會檢查 WebP、透明通道、尺寸、提示詞、QA 與檔案雜湊', () => {
  assert.deepEqual(validateProjectGameIcons(ROOT), []);
});

test('圖示契約會拒絕穿越專案的路徑與重複 ID', () => {
  const invalidManifest = {
    schemaVersion: 1,
    style: { id: 'soft-3d-clay-family', label: '柔和 3D 黏土玩具' },
    games: [
      {
        id: 'cat-grid',
        label: '貓咪方格',
        icons: [
          {
            id: 'paw',
            label: '貓掌',
            role: 'gameplay',
            width: 256,
            height: 256,
            path: '../outside.webp',
            promptId: 'cat-grid-paw',
          },
          {
            id: 'paw',
            label: '重複貓掌',
            role: 'ui',
            width: 256,
            height: 256,
            path: 'games/cat-grid/assets/icons/paw.webp',
            promptId: 'cat-grid-paw-duplicate',
          },
        ],
      },
    ],
  };

  const errors = validateGameIconManifest(invalidManifest, { root: ROOT });
  assert.ok(errors.some((error) => error.includes('不安全路徑')));
  assert.ok(errors.some((error) => error.includes('重複圖示 ID')));
});

test('貓咪方格使用本機 GPT WebP 且全部列入離線資源', () => {
  const manifest = loadGameIconManifest(ROOT);
  const catGridIcons = manifest.games.find((game) => game.id === 'cat-grid').icons;
  const catalogGame = CAT_GAME_CATALOG.find((game) => game.id === 'cat-grid');
  const html = fs.readFileSync(path.join(ROOT, 'games/cat-grid/index.html'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');

  assert.doesNotMatch(html, /<symbol\s+id="icon-/);
  assert.match(app, /const ICON_BASE = '\.\/assets\/icons\/';/);
  assert.match(app, /<img class="ui-icon/);
  assert.match(app, /<img class="cat-icon/);
  assert.match(app, /icon\('replay'\)/);

  for (const icon of catGridIcons) {
    assert.ok(
      catalogGame.offlineAssets.includes(`./${icon.path}`),
      `${icon.id} 未列入 cat-grid offlineAssets`,
    );
  }
});

test('彩色連線以十隻黏土端點貓取代 emoji，路線仍由 SVG polyline 繪製', () => {
  const config = require('../games/cat-color-connect/js/config.js');
  const manifest = loadGameIconManifest(ROOT);
  const connectIcons = manifest.games.find((game) => game.id === 'cat-color-connect').icons;
  const catalogGame = CAT_GAME_CATALOG.find((game) => game.id === 'cat-color-connect');
  const html = fs.readFileSync(path.join(ROOT, 'games/cat-color-connect/index.html'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'games/cat-color-connect/js/app.js'), 'utf8');
  const renderer = fs.readFileSync(path.join(ROOT, 'games/cat-color-connect/js/renderer.js'), 'utf8');

  assert.equal(config.endpointIcons.length, 10);
  assert.equal(new Set(config.endpointIcons.map((icon) => icon.src)).size, 10);
  assert.match(renderer, /cat\.className = 'endpoint-cat'/);
  assert.match(renderer, /document\.createElementNS\(SVG_NS, 'polyline'\)/);
  assert.doesNotMatch(html, /🐱|⚙|←|↻|↶|⌫|💡|😸/);
  assert.doesNotMatch(app, /🔒|'★'\.repeat|openPackId === pack\.id \? '−' : '\+'/);

  for (const icon of connectIcons) {
    assert.ok(
      catalogGame.offlineAssets.includes(`./${icon.path}`),
      `${icon.id} 未列入 cat-color-connect offlineAssets`,
    );
  }
});

test('收納大師使用自己的重玩圖示，避免與旋轉圖示混淆', () => {
  const manifest = loadGameIconManifest(ROOT);
  const storageIcons = manifest.games.find((game) => game.id === 'cat-storage-master').icons;
  const catalogGame = CAT_GAME_CATALOG.find((game) => game.id === 'cat-storage-master');

  assert.ok(storageIcons.some((icon) => (
    icon.id === 'replay'
    && icon.path === 'games/cat-storage-master/assets/icons/replay.webp'
  )), '收納大師缺少獨立的重玩圖示');
  assert.ok(
    catalogGame.offlineAssets.includes('./games/cat-storage-master/assets/icons/replay.webp'),
    '收納大師的重玩圖示未列入離線資源',
  );
  assert.ok(
    !catalogGame.offlineAssets.includes('./games/cat-grid/assets/icons/replay.webp'),
    '收納大師不應再共用貓咪方格的圓形重玩箭頭',
  );
});

test('六款遊戲的 102 個 GPT 圖示全部列入各自離線資源', () => {
  const manifest = loadGameIconManifest(ROOT);
  assert.deepEqual(
    manifest.games.map((game) => game.id),
    ['cat-grid', 'cat-color-connect', 'cat-milk-pipes', 'cat-storage-master', 'cat-triple-match', 'cat-courier'],
  );
  assert.equal(manifest.games.flatMap((game) => game.icons).length, 102);

  for (const game of manifest.games) {
    const catalogGame = CAT_GAME_CATALOG.find((item) => item.id === game.id);
    assert.ok(catalogGame, `${game.id} 不在 catalog`);
    for (const icon of game.icons) {
      assert.ok(
        catalogGame.offlineAssets.includes(`./${icon.path}`),
        `${game.id}/${icon.id} 未列入 offlineAssets`,
      );
    }
  }
});

test('圖片替換保留管線、路線與拼圖的程式幾何', () => {
  const milkRenderer = fs.readFileSync(path.join(ROOT, 'games/cat-milk-pipes/js/renderer.js'), 'utf8');
  const connectRenderer = fs.readFileSync(path.join(ROOT, 'games/cat-color-connect/js/renderer.js'), 'utf8');
  const courierRenderer = fs.readFileSync(path.join(ROOT, 'games/cat-courier/js/renderer.js'), 'utf8');
  const storageRenderer = fs.readFileSync(path.join(ROOT, 'games/cat-storage-master/js/renderer.js'), 'utf8');

  assert.match(milkRenderer, /class="pipe-svg"/);
  assert.match(connectRenderer, /createElementNS\(SVG_NS, 'polyline'\)/);
  assert.match(courierRenderer, /class="route-overlay"/);
  assert.match(storageRenderer, /core\.getTransformedCells/);
});
