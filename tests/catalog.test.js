'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const packs = require('../js/packs.js');
const tripleConfig = require('../games/cat-triple-match/js/config.js');
const AbcSoundCore = require('../games/abc-sound/js/core.js');
const ZhuyinCore = require('../games/cat-zhuyin-treasure/js/core.js');

const ROOT = path.resolve(__dirname, '..');
const catalogSource = fs.readFileSync(path.join(ROOT, 'js', 'game-catalog.js'), 'utf8');
const {
  CAT_GAME_CATALOG,
  normalizeLocalAssetPath,
  validateGameCatalog,
} = require('../js/game-catalog.js');

test('注音備份拒絕重排或重複的里程碑佇列', () => {
  const zhuyin = CAT_GAME_CATALOG.find((game) => game.id === 'cat-zhuyin-treasure');
  const completedLevelIds = Array.from({ length: 500 }, (_, index) => index + 1);
  const valid = ZhuyinCore.sanitizeProgress({
    version: 3,
    totalCorrectAnswers: 500,
    completedLevelIds,
    levelStars: Object.fromEntries(completedLevelIds.map((id) => [String(id), 3])),
    pendingMilestones: [
      { type: 'cat', catStyleId: 'star-mage', learnedCount: 500 },
      { type: 'complete' },
    ],
  });

  assert.equal(zhuyin.validateBackup(valid), true);
  assert.equal(zhuyin.validateBackup({
    ...valid,
    pendingMilestones: [...valid.pendingMilestones].reverse(),
  }), false);
  assert.equal(zhuyin.validateBackup({
    ...valid,
    pendingMilestones: [valid.pendingMilestones[0], valid.pendingMilestones[0]],
  }), false);
  assert.equal(zhuyin.validateBackup({
    ...valid,
    totalCorrectAnswers: 505,
    pendingMilestones: [{ type: 'group', groupNumber: 100, collectionComplete: true }],
  }), false);
});

test('新版學習進度備份拒絕不一致的洗牌游標與總獎盃', () => {
  const zhuyin = CAT_GAME_CATALOG.find((game) => game.id === 'cat-zhuyin-treasure');
  const zhuyinProgress = ZhuyinCore.createInitialProgress({ seed: 12 });
  assert.equal(zhuyin.validateBackup({ ...zhuyinProgress, deckIndex: 1 }), false);

  const math = CAT_GAME_CATALOG.find((game) => game.id === 'math-adventure');
  const MathCore = require('../games/math-adventure/js/core.js');
  const mathProgress = MathCore.createDefaultProgress({ seed: 12 });
  assert.equal(math.validateBackup({ ...mathProgress, hasTrophy: true }), false);
});

test('遊戲 catalog 提供穩定、唯一且完整的本機遊戲資料', () => {
  assert.equal(Array.isArray(CAT_GAME_CATALOG), true);
  assert.equal(CAT_GAME_CATALOG.length, 11);

  const [game, secondGame, thirdGame] = CAT_GAME_CATALOG;
  assert.deepEqual(
    {
      id: game.id,
      title: game.title,
      eyebrow: game.eyebrow,
      href: game.href,
      tutorialHref: game.tutorialHref,
      storageKey: game.storageKey,
      levelCount: game.levelCount,
      offline: game.offline,
    },
    {
      id: 'cat-grid',
      title: '貓咪方格',
      eyebrow: '邏輯益智 · 單人',
      href: './games/cat-grid/index.html',
      tutorialHref: './tutorials/cat-grid/index.html',
      storageKey: 'cat-grid-game:v1',
      levelCount: packs.reduce((total, pack) => total + pack.levelCount, 0),
      offline: true,
    },
  );
  const fourthGame = CAT_GAME_CATALOG[3];
  assert.deepEqual(
    {
      id: fourthGame.id,
      title: fourthGame.title,
      href: fourthGame.href,
      tutorialHref: fourthGame.tutorialHref,
      storageKey: fourthGame.storageKey,
      levelCount: fourthGame.levelCount,
      offline: fourthGame.offline,
    },
    {
      id: 'cat-milk-pipes',
      title: '貓咪鮮奶管線',
      href: './games/cat-milk-pipes/index.html',
      tutorialHref: './tutorials/cat-milk-pipes/index.html',
      storageKey: 'cat-milk-pipes:v1',
      levelCount: 100,
      offline: true,
    },
  );
  const fifthGame = CAT_GAME_CATALOG[4];
  assert.deepEqual(
    {
      id: fifthGame.id,
      title: fifthGame.title,
      href: fifthGame.href,
      tutorialHref: fifthGame.tutorialHref,
      storageKey: fifthGame.storageKey,
      levelCount: fifthGame.levelCount,
      offline: fifthGame.offline,
    },
    {
      id: 'cat-storage-master',
      title: '貓咪收納大師',
      href: './games/cat-storage-master/index.html',
      tutorialHref: './tutorials/cat-storage-master/index.html',
      storageKey: 'cat-storage-master:v1',
      levelCount: 100,
      offline: true,
    },
  );
  const sixthGame = CAT_GAME_CATALOG[5];
  assert.deepEqual(
    {
      id: sixthGame.id,
      title: sixthGame.title,
      href: sixthGame.href,
      tutorialHref: sixthGame.tutorialHref,
      storageKey: sixthGame.storageKey,
      levelCount: sixthGame.levelCount,
      offline: sixthGame.offline,
    },
    {
      id: 'cat-triple-match',
      title: '貓咪三層配對',
      href: './games/cat-triple-match/index.html',
      tutorialHref: './tutorials/cat-triple-match/index.html',
      storageKey: 'cat-triple-match:v1',
      levelCount: tripleConfig.totalLevels,
      offline: true,
    },
  );
  assert.equal(
    sixthGame.offlineAssets.includes(
      './games/cat-triple-match/js/data/levels-101-120.js',
    ),
    true,
  );
  assert.match(catalogSource, /tripleConfig\.chapters\.map/);
  assert.doesNotMatch(catalogSource, /levels-101-120\.js/);
  const seventhGame = CAT_GAME_CATALOG[6];
  assert.deepEqual(
    {
      id: seventhGame.id,
      title: seventhGame.title,
      href: seventhGame.href,
      tutorialHref: seventhGame.tutorialHref,
      storageKey: seventhGame.storageKey,
      levelCount: seventhGame.levelCount,
      offline: seventhGame.offline,
    },
    {
      id: 'cat-courier',
      title: '貓咪快遞員',
      href: './games/cat-courier/index.html',
      tutorialHref: './tutorials/cat-courier/index.html',
      storageKey: 'cat-courier:v1',
      levelCount: 100,
      offline: true,
    },
  );
  const zhuyinGame = CAT_GAME_CATALOG[8];
  assert.deepEqual(
    {
      id: zhuyinGame.id,
      title: zhuyinGame.title,
      href: zhuyinGame.href,
      tutorialHref: zhuyinGame.tutorialHref,
      storageKey: zhuyinGame.storageKey,
      levelCount: zhuyinGame.levelCount,
      offline: zhuyinGame.offline,
    },
    {
      id: 'cat-zhuyin-treasure',
      title: '貓咪注音尋寶隊',
      href: './games/cat-zhuyin-treasure/index.html',
      tutorialHref: './tutorials/cat-zhuyin-treasure/index.html',
      storageKey: 'cat-zhuyin-treasure:v3',
      levelCount: 500,
      offline: true,
    },
  );
  const abcGame = CAT_GAME_CATALOG[9];
  assert.deepEqual(
    {
      id: abcGame.id,
      title: abcGame.title,
      href: abcGame.href,
      tutorialHref: abcGame.tutorialHref,
      storageKey: abcGame.storageKey,
      levelCount: abcGame.levelCount,
      offline: abcGame.offline,
    },
    {
      id: 'abc-sound-adventure',
      title: 'ABC 發音小冒險',
      href: './games/abc-sound/index.html',
      tutorialHref: './tutorials/abc-sound/index.html',
      storageKey: 'abc-sound-adventure:v2',
      levelCount: 26,
      offline: true,
    },
  );
  assert.equal(typeof abcGame.validateBackup, 'function');
  const validAbcBackup = AbcSoundCore.createDefaultProgress();
  assert.equal(abcGame.validateBackup(validAbcBackup), true);
  assert.equal(abcGame.validateBackup({ ...validAbcBackup, currentLevel: 27 }), false);
  assert.equal(abcGame.validateBackup({
    ...validAbcBackup,
    totalWrongAnswers: 1,
    wrongAnswerCountByLetter: {},
  }), false);
  assert.equal(abcGame.validateBackup({
    ...validAbcBackup,
    completedLetters: ['Z'],
    highestUnlockedLevel: 26,
  }), false);
  assert.equal(abcGame.validateBackup({
    ...validAbcBackup,
    currentLevel: 2,
    currentRunCompletedLetters: ['A'],
    completedLetters: [],
  }), false);
  assert.deepEqual(
    {
      id: thirdGame.id,
      title: thirdGame.title,
      href: thirdGame.href,
      tutorialHref: thirdGame.tutorialHref,
      storageKey: thirdGame.storageKey,
      levelCount: thirdGame.levelCount,
      offline: thirdGame.offline,
    },
    {
      id: 'cat-word-solitaire',
      title: '喵語分類接龍',
      href: './games/cat-word-solitaire/index.html',
      tutorialHref: './tutorials/cat-word-solitaire/index.html',
      storageKey: 'cat-word-solitaire:v2',
      levelCount: 100,
      offline: true,
    },
  );
  assert.deepEqual(
    {
      id: secondGame.id,
      title: secondGame.title,
      href: secondGame.href,
      tutorialHref: secondGame.tutorialHref,
      storageKey: secondGame.storageKey,
      levelCount: secondGame.levelCount,
      offline: secondGame.offline,
    },
    {
      id: 'cat-color-connect',
      title: '貓咪彩色連線',
      href: './games/cat-color-connect/index.html',
      tutorialHref: './tutorials/cat-color-connect/index.html',
      storageKey: 'cat-color-connect:v1',
      levelCount: 100,
      offline: true,
    },
  );

  assert.equal(validateGameCatalog(CAT_GAME_CATALOG).length, 0);
  assert.equal(new Set(CAT_GAME_CATALOG.map((item) => item.id)).size, CAT_GAME_CATALOG.length);
});

test('一年級數學冒險提供 200 題、備份驗證與完整本機資產', () => {
  const game = CAT_GAME_CATALOG.find((item) => item.id === 'math-adventure');
  assert.ok(game);
  assert.equal(game.levelCount, 200);
  assert.equal(game.href, './games/math-adventure/index.html');
  assert.equal(game.storageKey, 'math-adventure:v2');
  assert.equal(typeof game.validateBackup, 'function');
  assert.equal(game.offlineAssets.includes('./games/math-adventure/js/questions.js'), true);
  assert.equal(game.offlineAssets.includes('./games/math-adventure/assets/mascot/bunny-idle.webp'), true);
  assert.equal(game.offlineAssets.includes('./assets/game-covers/math-adventure.webp'), true);
});

test('catalog 的頁面、封面與離線資源全部位於專案內', () => {
  for (const game of CAT_GAME_CATALOG) {
    const paths = [game.href, game.tutorialHref, game.cover, ...game.offlineAssets];
    for (const relativePath of paths) {
      assert.doesNotMatch(relativePath, /^(?:https?:)?\/\//i);
      const normalized = normalizeLocalAssetPath(relativePath);
      assert.notEqual(normalized, null, `${game.id} 路徑無效：${relativePath}`);
      assert.equal(
        fs.existsSync(path.join(ROOT, normalized)),
        true,
        `${game.id} 缺少 ${normalized}`,
      );
    }
  }

  const zhuyin = CAT_GAME_CATALOG.find((game) => game.id === 'cat-zhuyin-treasure');
  assert.equal(typeof zhuyin.validateBackup, 'function');
  assert.deepEqual(zhuyin.legacyStorageKeys, ['cat-zhuyin-treasure:v2', 'cat-zhuyin-treasure:v1']);
  assert.equal(typeof zhuyin.migrateBackupData, 'function');
  for (const dependency of [
    './assets/tutorials/tutorial.css',
    './js/tutorial-page.js',
  ]) {
    assert.equal(zhuyin.offlineAssets.includes(dependency), true, dependency);
  }
});

test('注音遊戲 catalog 可驗證 v3 並將舊 100 題進度遷移到隨機輪次', () => {
  const zhuyin = CAT_GAME_CATALOG.find((game) => game.id === 'cat-zhuyin-treasure');
  const legacy = {
    version: 1,
    currentLevelId: 100,
    completedLevelIds: Array.from({ length: 100 }, (_, index) => index + 1),
    totalFish: 100,
    unlockedAccessories: [
      'hat', 'scarf', 'backpack', 'glasses', 'bow', 'crown', 'badge', 'cape', 'magnifier', 'compass',
      'binoculars', 'rain-boots', 'lantern', 'map-pouch', 'flower-garland', 'sailor-cap', 'feather',
      'bell-collar', 'magic-wand', 'treasure-key',
    ],
    equippedAccessory: 'glasses',
    levelStars: Object.fromEntries(Array.from({ length: 100 }, (_, index) => [String(index + 1), 3])),
    soundEnabled: true,
    gameComplete: true,
    pendingMilestones: [{ type: 'complete' }],
  };

  assert.equal(zhuyin.validateBackup(legacy), true);
  const migrated = zhuyin.migrateBackupData('cat-zhuyin-treasure:v1', legacy);
  assert.equal(migrated.version, 3);
  assert.equal(migrated.deckIndex, 100);
  assert.equal(migrated.completedLevelIds.includes(migrated.currentLevelId), false);
  assert.equal(migrated.gameComplete, false);
  assert.deepEqual(migrated.unlockedCatStyles, ['calico-explorer', 'forest-scholar']);
  assert.deepEqual(migrated.pendingMilestones, []);
  assert.equal(zhuyin.validateBackup(migrated), true);

  const legacyV2 = {
    ...legacy,
    version: 2,
    currentLevelId: 101,
    gameComplete: false,
    unlockedCatStyles: ['calico-explorer', 'forest-scholar'],
    equippedCatStyle: 'forest-scholar',
    pendingMilestones: [],
  };
  assert.equal(zhuyin.validateBackup(legacyV2), true);
  assert.equal(
    zhuyin.migrateBackupData('cat-zhuyin-treasure:v2', legacyV2).equippedCatStyle,
    'forest-scholar',
  );
});

test('首頁十款非注音遊戲使用本機 Image Gen WebP 封面', () => {
  const homepage = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const generatedCoverGames = CAT_GAME_CATALOG.filter(
    (game) => game.id !== 'cat-zhuyin-treasure',
  );

  assert.equal(generatedCoverGames.length, 10);
  for (const game of generatedCoverGames) {
    assert.equal(
      game.cover,
      `./assets/game-covers/${game.id}.webp`,
    );
    assert.equal(game.offlineAssets.includes(game.cover), true);

    const cover = fs.readFileSync(path.join(ROOT, normalizeLocalAssetPath(game.cover)));
    assert.equal(cover.subarray(0, 4).toString('ascii'), 'RIFF');
    assert.equal(cover.subarray(8, 12).toString('ascii'), 'WEBP');
  }

  assert.match(homepage, /assets\/game-covers\/cat-grid\.webp/);
  assert.doesNotMatch(homepage, /assets\/game-covers\/cat-grid\.svg/);
});

test('catalog 驗證器會拒絕重複 id 與不安全的遠端路徑', () => {
  const valid = {
    ...CAT_GAME_CATALOG[0],
    offlineAssets: [...CAT_GAME_CATALOG[0].offlineAssets],
  };
  const duplicate = { ...valid };
  const remote = {
    ...valid,
    id: 'remote-game',
    href: 'https://example.com/game',
  };
  const traversal = {
    ...valid,
    id: 'outside-game',
    href: './../outside/index.html',
  };

  const errors = validateGameCatalog([valid, duplicate, remote, traversal]);
  assert.equal(errors.some((message) => message.includes('重複')), true);
  assert.equal(errors.some((message) => message.includes('本機相對路徑')), true);
  assert.equal(normalizeLocalAssetPath('./../outside/index.html'), null);
});

test('貓咪五子棋位於快遞員之後並公開四種難度 metadata', () => {
  const courierIndex = CAT_GAME_CATALOG.findIndex((game) => game.id === 'cat-courier');
  const gomokuIndex = CAT_GAME_CATALOG.findIndex((game) => game.id === 'cat-gomoku');
  const zhuyinIndex = CAT_GAME_CATALOG.findIndex(
    (game) => game.id === 'cat-zhuyin-treasure',
  );

  assert.equal(gomokuIndex, courierIndex + 1);
  assert.equal(zhuyinIndex, gomokuIndex + 1);
  assert.deepEqual(
    {
      title: CAT_GAME_CATALOG[gomokuIndex].title,
      href: CAT_GAME_CATALOG[gomokuIndex].href,
      tutorialHref: CAT_GAME_CATALOG[gomokuIndex].tutorialHref,
      storageKey: CAT_GAME_CATALOG[gomokuIndex].storageKey,
      storageLockName: CAT_GAME_CATALOG[gomokuIndex].storageLockName,
      levelCount: CAT_GAME_CATALOG[gomokuIndex].levelCount,
      metaLabel: CAT_GAME_CATALOG[gomokuIndex].metaLabel,
      offline: CAT_GAME_CATALOG[gomokuIndex].offline,
    },
    {
      title: '貓咪五子棋',
      href: './games/cat-gomoku/index.html',
      tutorialHref: './tutorials/cat-gomoku/index.html',
      storageKey: 'cat-gomoku:v1',
      storageLockName: 'cat-gomoku:v1:write',
      levelCount: 0,
      metaLabel: '4 種難度',
      offline: true,
    },
  );
  assert.equal(typeof CAT_GAME_CATALOG[gomokuIndex].validateBackup, 'function');
  assert.equal(typeof CAT_GAME_CATALOG[gomokuIndex].readBackup, 'function');
  assert.deepEqual(CAT_GAME_CATALOG[gomokuIndex].auxiliaryStoragePrefixes, [
    'cat-gomoku:v1:settlement:',
    'cat-gomoku:v1:session:',
  ]);
  assert.equal(
    CAT_GAME_CATALOG[gomokuIndex].restoreEpochKey,
    'cat-gomoku:v1:restore-epoch',
  );
  assert.equal(
    CAT_GAME_CATALOG[gomokuIndex].validateBackup({
      version: 1,
      lastDifficulty: 'challenge',
      playerColor: 'black',
      stats: Object.fromEntries(['novice', 'easy', 'challenge', 'master'].map((difficulty) => [
        difficulty,
        { wins: 0, losses: 0, draws: 0, currentStreak: 0, bestStreak: 0 },
      ])),
      session: null,
      settledSessionIds: [],
    }),
    true,
  );
});

test('入口優先顯示遊戲自訂 metadata，既有關卡顯示維持不變', () => {
  const portalSource = fs.readFileSync(path.join(ROOT, 'js', 'portal.js'), 'utf8');
  assert.match(portalSource, /game\.metaLabel\s*\|\|\s*`\$\{game\.levelCount\} 關`/);
});
