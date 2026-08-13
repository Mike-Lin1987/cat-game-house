'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const Config = require('../games/cat-zhuyin-treasure/js/config.js');
const { levels } = require('../games/cat-zhuyin-treasure/js/levels.js');
const {
  ACCESSORIES,
  CAT_STYLES,
  completeLevel,
  createInitialProgress,
  loadStoredProgress,
  sanitizeProgress,
  validateLevels,
} = require('../games/cat-zhuyin-treasure/js/core.js');

test('損壞的 v3 會回退有效 v1，且遷移寫入失敗不會丟失舊進度', () => {
  const legacy = {
    version: 1,
    completedLevelIds: Array.from({ length: 100 }, (_, index) => index + 1),
    levelStars: Object.fromEntries(Array.from({ length: 100 }, (_, index) => [String(index + 1), 3])),
    soundEnabled: false,
  };
  for (const damagedV3 of ['{broken-json', JSON.stringify({ version: 1 })]) {
    const storage = {
      getItem(key) {
        if (key === Config.STORAGE_KEY) return damagedV3;
        return key === Config.ORIGINAL_STORAGE_KEY ? JSON.stringify(legacy) : null;
      },
      setItem() {
        throw new Error('quota exceeded');
      },
    };

    const migrated = loadStoredProgress(storage);
    assert.equal(migrated.version, 3);
    assert.equal(migrated.deckIndex, 100);
    assert.equal(migrated.completedLevelIds.includes(migrated.currentLevelId), false);
    assert.equal(migrated.totalFish, 100);
    assert.equal(migrated.soundEnabled, false);
  }
});

test('進度修復會去除重複里程碑並捨棄固定章節成果', () => {
  const completedLevelIds = Array.from({ length: 500 }, (_, index) => index + 1);
  const repaired = sanitizeProgress({
    version: 3,
    totalCorrectAnswers: 500,
    completedLevelIds,
    levelStars: Object.fromEntries(completedLevelIds.map((id) => [String(id), 3])),
    pendingMilestones: [
      { type: 'complete' },
      { type: 'chapter', chapter: 50, stars: 30 },
      { type: 'cat', catStyleId: 'star-mage', level: 500 },
      { type: 'cat', catStyleId: 'star-mage', level: 500 },
    ],
  });

  assert.deepEqual(repaired.pendingMilestones.map((item) => item.type), [
    'cat',
    'complete',
  ]);
});

function readLossyWebpSize(image) {
  assert.equal(image.subarray(12, 16).toString('ascii'), 'VP8 ');
  assert.equal(image.subarray(23, 26).toString('hex'), '9d012a');
  return {
    width: image.readUInt16LE(26) & 0x3fff,
    height: image.readUInt16LE(28) & 0x3fff,
  };
}

test('注音題庫保留前 100 關並擴充為連續 500 關', () => {
  assert.deepEqual(validateLevels(levels), []);
  assert.equal(levels.length, 500);
  assert.deepEqual(
    levels.map((level) => level.id),
    Array.from({ length: 500 }, (_, index) => index + 1),
  );
  assert.equal(levels.slice(100, 200).every((level) => [...level.word].length === 1), true);
  assert.equal(levels.slice(200, 400).every((level) => [...level.word].length === 2), true);
  assert.equal(levels.slice(400, 500).every((level) => [...level.word].length === 3), true);
});

test('新增 400 關使用全新詞彙與一題一張本機圖片', () => {
  const originalWords = new Set(levels.slice(0, 100).map((level) => level.word));
  const added = levels.slice(100);
  assert.equal(new Set(added.map((level) => level.word)).size, 400);
  assert.equal(added.some((level) => originalWords.has(level.word)), false);
  assert.equal(added.every((level) => level.visual.type === 'image'), true);
  assert.equal(new Set(added.map((level) => level.visual.value)).size, 400);

  const imageHashes = new Set();
  for (const level of added) {
    const relativeAsset = level.visual.value.replace(/^\.\//, '');
    const asset = path.join(__dirname, '..', 'games', 'cat-zhuyin-treasure', relativeAsset);
    assert.equal(fs.existsSync(asset), true, `缺少第 ${level.id} 關圖片：${level.visual.value}`);
    const image = fs.readFileSync(asset);
    assert.equal(image.subarray(0, 4).toString('ascii'), 'RIFF', `第 ${level.id} 關不是 WebP`);
    assert.equal(image.subarray(8, 12).toString('ascii'), 'WEBP', `第 ${level.id} 關不是 WebP`);
    assert.deepEqual(readLossyWebpSize(image), { width: 512, height: 512 });
    imageHashes.add(crypto.createHash('sha256').update(image).digest('hex'));
  }
  assert.equal(imageHashes.size, 400, '400 張題圖的檔案內容必須互不相同');
});

test('教育部辭典建立的生成清單與新增題庫注音完全一致', () => {
  const manifest = JSON.parse(fs.readFileSync(
    path.join(
      __dirname,
      '..',
      'games',
      'cat-zhuyin-treasure',
      'assets',
      'questions',
      'generation-manifest.json',
    ),
    'utf8',
  ));

  assert.equal(manifest.length, 400);
  assert.deepEqual(
    manifest.map(({ levelId, word, zhuyin }) => ({ levelId, word, zhuyin })),
    levels.slice(100).map(({ id, word, zhuyin }) => ({ levelId: id, word, zhuyin })),
  );
  assert.equal(manifest.every((entry) => entry.source === 'ChatGPT/Codex built-in Image Gen'), true);
});

test('每題干擾答案只改變一個主要音素', () => {
  assert.deepEqual(validateLevels(levels), []);
  const broken = levels.map((level) => ({ ...level }));
  broken[100].distractorZhuyin = 'ㄅㄚ ㄅㄚ';
  assert.match(validateLevels(broken).join('\n'), /音素/);
});

test('六種貓咪造型依每 100 關解鎖且保留 20 件小裝飾', () => {
  assert.equal(Config.TOTAL_LEVELS, 500);
  assert.equal(CAT_STYLES.length, 6);
  assert.deepEqual(CAT_STYLES.map((style) => style.unlockLevel), [0, 100, 200, 300, 400, 500]);
  assert.equal(ACCESSORIES.length, 20);
  assert.equal(Config.ACCESSORIES, ACCESSORIES);
  assert.deepEqual(
    ACCESSORIES.map((item) => item.label),
    [
      '探險帽', '紅領巾', '探險書包', '圓眼鏡', '蝴蝶結', '皇冠', '星星徽章', '小斗篷', '放大鏡', '指南針',
      '望遠鏡', '雨靴', '露營燈', '藏寶圖袋', '花環', '水手帽', '幸運羽毛', '鈴鐺項圈', '星星魔法棒', '寶藏鑰匙',
    ],
  );

  const mascotHashes = new Set();
  for (const style of CAT_STYLES) {
    for (const state of ['idle', 'happy', 'encourage']) {
      const asset = path.join(
        __dirname,
        '..',
        'games',
        'cat-zhuyin-treasure',
        style.assets[state].replace(/^\.\//, ''),
      );
      assert.equal(fs.existsSync(asset), true, `缺少 ${style.id} ${state} 圖片`);
      const image = fs.readFileSync(asset);
      assert.equal(image.subarray(0, 4).toString('ascii'), 'RIFF');
      assert.equal(image.subarray(8, 12).toString('ascii'), 'WEBP');
      if (style.id !== 'calico-explorer') {
        assert.deepEqual(readLossyWebpSize(image), { width: 640, height: 640 });
      }
      mascotHashes.add(crypto.createHash('sha256').update(image).digest('hex'));
    }
  }
  assert.equal(mascotHashes.size, 18);
});

test('v1 全破進度遷移到 v3 後從未學過的題目繼續', () => {
  const legacy = {
    version: 1,
    currentLevelId: 100,
    completedLevelIds: Array.from({ length: 100 }, (_, index) => index + 1),
    totalFish: 100,
    unlockedAccessories: ACCESSORIES.map((item) => item.id),
    equippedAccessory: ACCESSORIES[3].id,
    levelStars: Object.fromEntries(Array.from({ length: 100 }, (_, index) => [String(index + 1), 3])),
    soundEnabled: false,
    gameComplete: true,
    pendingMilestones: [{ type: 'complete' }],
  };

  const migrated = sanitizeProgress(legacy);
  assert.equal(migrated.version, 3);
  assert.equal(migrated.deckIndex, 100);
  assert.equal(migrated.completedLevelIds.includes(migrated.currentLevelId), false);
  assert.equal(migrated.gameComplete, false);
  assert.equal(migrated.soundEnabled, false);
  assert.equal(migrated.equippedAccessory, ACCESSORIES[3].id);
  assert.deepEqual(migrated.unlockedCatStyles, ['calico-explorer', 'forest-scholar']);
  assert.equal(migrated.equippedCatStyle, 'calico-explorer');
  assert.deepEqual(migrated.pendingMilestones, []);
});

test('損壞進度修復為唯一且有限的 v3 資料', () => {
  const repaired = sanitizeProgress({
    version: 999,
    completedLevelIds: [1, 2, 4, 900, '3'],
    totalFish: 999,
    unlockedAccessories: ['hat', 'unknown'],
    unlockedCatStyles: ['space-explorer'],
    equippedCatStyle: 'space-explorer',
    soundEnabled: 'yes',
  });

  assert.equal(repaired.version, 3);
  assert.deepEqual(repaired.completedLevelIds, [1, 2, 4]);
  assert.equal(repaired.totalFish, 3);
  assert.deepEqual(repaired.unlockedAccessories, []);
  assert.deepEqual(repaired.unlockedCatStyles, ['calico-explorer']);
  assert.equal(repaired.equippedCatStyle, 'calico-explorer');
  assert.equal(repaired.soundEnabled, true);
});

test('第 100 個新題里程碑依序為小裝飾與貓咪', () => {
  let progress = createInitialProgress({ seed: 123 });
  for (let count = 1; count < 100; count += 1) {
    progress = completeLevel(progress, progress.currentLevelId, 0).progress;
    progress.pendingMilestones = [];
  }

  const questionId = progress.currentLevelId;
  const completed = completeLevel(progress, questionId, 1);
  assert.deepEqual(completed.addedMilestones.map((item) => item.type), ['reward', 'cat']);
  assert.equal(completed.progress.deckIndex, 100);
  assert.equal(completed.progress.levelStars[String(questionId)], 2);

  const repeated = completeLevel(completed.progress, questionId, 0);
  assert.equal(repeated.progress.totalFish, 100);
  assert.deepEqual(repeated.addedMilestones, []);
});

test('第 500 個新題依序顯示練習組、貓咪與全破且不再新增小裝飾', () => {
  const completedLevelIds = Array.from({ length: 499 }, (_, index) => index + 1);
  const input = sanitizeProgress({
    version: 3,
    totalCorrectAnswers: 499,
    completedLevelIds,
    levelStars: Object.fromEntries(completedLevelIds.map((id) => [String(id), 3])),
    soundEnabled: true,
  });

  const completed = completeLevel(input, input.currentLevelId, 0, { seed: 456 });
  assert.deepEqual(completed.addedMilestones.map((item) => item.type), ['group', 'cat', 'complete']);
  assert.equal(completed.progress.gameComplete, true);
  assert.equal(completed.progress.deckIndex, 0);
  assert.equal(completed.progress.unlockedAccessories.length, 20);
  assert.equal(completed.progress.unlockedCatStyles.length, 6);
});

test('第 200、300、400 個新題各只解鎖一隻新貓且不重複發獎', () => {
  for (const learnedCount of [200, 300, 400]) {
    const completedLevelIds = Array.from({ length: learnedCount - 1 }, (_, index) => index + 1);
    const input = sanitizeProgress({
      version: 3,
      completedLevelIds,
      totalCorrectAnswers: learnedCount - 1,
      levelStars: Object.fromEntries(completedLevelIds.map((id) => [String(id), 3])),
    });
    const completed = completeLevel(input, input.currentLevelId, 0);

    assert.deepEqual(completed.addedMilestones.map((item) => item.type), ['group', 'cat']);
    assert.equal(completed.progress.unlockedAccessories.length, 20);
    assert.equal(
      completed.progress.unlockedCatStyles.at(-1),
      CAT_STYLES.find((style) => style.unlockLevel === learnedCount).id,
    );
    assert.deepEqual(completeLevel(completed.progress, input.currentLevelId, 0).addedMilestones, []);
  }
});

test('瀏覽器介面載入分段題庫、遷移舊進度並提供雙層衣櫃', () => {
  const page = fs.readFileSync(
    path.join(__dirname, '..', 'games', 'cat-zhuyin-treasure', 'index.html'),
    'utf8',
  );
  const app = fs.readFileSync(
    path.join(__dirname, '..', 'games', 'cat-zhuyin-treasure', 'js', 'app.js'),
    'utf8',
  );

  for (const range of ['001-100', '101-200', '201-300', '301-400', '401-500']) {
    assert.match(page, new RegExp(`levels-${range}\\.js`));
  }
  assert.match(app, /core\.loadStoredProgress\(localStorage\)/);
  assert.match(app, /data-cat-style/);
  assert.match(app, /data-accessory/);
  assert.match(app, /500 題全部學會/);
  assert.match(app, /utterance\.rate = 0\.82/);
});
