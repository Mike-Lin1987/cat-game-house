'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Config = require('../games/cat-zhuyin-treasure/js/config.js');
const Core = require('../games/cat-zhuyin-treasure/js/core.js');

function consumeMilestones(progress) {
  return { ...progress, pendingMilestones: [] };
}

test('注音建立可重現的 500 題洗牌袋且目前題目由游標決定', () => {
  const first = Core.createInitialProgress({ seed: 1357 });
  const repeated = Core.createInitialProgress({ seed: 1357 });

  assert.equal(first.version, 3);
  assert.deepEqual(first.questionDeck, repeated.questionDeck);
  assert.equal(first.questionDeck.length, 500);
  assert.equal(new Set(first.questionDeck).size, 500);
  assert.notDeepEqual(first.questionDeck, Array.from({ length: 500 }, (_, index) => index + 1));
  assert.equal(first.currentLevelId, first.questionDeck[0]);
  assert.equal(first.deckIndex, 0);
});

test('注音答錯不前進，答對五題才完成一組並解鎖下一件裝飾', () => {
  let progress = Core.createInitialProgress({ seed: 2468 });
  const firstQuestion = progress.currentLevelId;
  assert.deepEqual(Core.completeQuestion(progress, firstQuestion + 1, 0).progress, progress);

  for (let count = 1; count <= 5; count += 1) {
    const questionId = progress.currentLevelId;
    const completed = Core.completeQuestion(progress, questionId, count === 1 ? 2 : 0, { seed: 99 });
    progress = completed.progress;
    if (count < 5) assert.deepEqual(completed.addedMilestones, []);
  }

  assert.equal(progress.totalCorrectAnswers, 5);
  assert.equal(progress.totalFish, 5);
  assert.equal(progress.deckIndex, 5);
  assert.deepEqual(progress.unlockedAccessories, ['hat']);
  assert.deepEqual(progress.pendingMilestones, [{ type: 'reward', accessoryId: 'hat', groupNumber: 1 }]);
});

test('注音前二十組各解鎖一件裝飾，第二十一組只顯示繼續練習', () => {
  let progress = Core.createInitialProgress({ seed: 97531 });
  for (let count = 1; count <= 105; count += 1) {
    const completed = Core.completeQuestion(
      consumeMilestones(progress),
      progress.currentLevelId,
      0,
      { seed: count },
    );
    progress = completed.progress;
    if (count === 100) assert.equal(completed.addedMilestones[0].type, 'reward');
    if (count === 105) assert.deepEqual(completed.addedMilestones, [
      { type: 'group', groupNumber: 21, collectionComplete: true },
    ]);
  }

  assert.equal(progress.unlockedAccessories.length, 20);
});

test('注音完成全部不同題目後保留收藏並建立新的隨機練習輪次', () => {
  let progress = Core.createInitialProgress({ seed: 101 });
  for (let count = 0; count < 500; count += 1) {
    progress = consumeMilestones(progress);
    progress = Core.completeQuestion(progress, progress.currentLevelId, 0, { seed: 202 }).progress;
  }

  assert.equal(progress.gameComplete, true);
  assert.equal(progress.completedLevelIds.length, 500);
  assert.equal(progress.totalFish, 500);
  assert.equal(progress.totalCorrectAnswers, 500);
  assert.equal(progress.deckIndex, 0);
  assert.equal(new Set(progress.questionDeck).size, 500);
  assert.equal(progress.unlockedAccessories.length, 20);
  assert.equal(progress.unlockedCatStyles.length, 6);
  assert.deepEqual(progress.pendingMilestones.map((item) => item.type), ['group', 'cat', 'complete']);

  const practiced = Core.completeQuestion(consumeMilestones(progress), progress.currentLevelId, 0, { seed: 303 }).progress;
  assert.equal(practiced.totalFish, 500);
  assert.equal(practiced.totalCorrectAnswers, 501);
  assert.equal(practiced.gameComplete, true);
});

test('注音 v2 與 v1 進度會搬移到 v3 並把未學題目排入同一輪', () => {
  const v2 = {
    version: 2,
    currentLevelId: 4,
    completedLevelIds: [1, 2, 3],
    totalFish: 3,
    unlockedAccessories: [],
    equippedAccessory: null,
    unlockedCatStyles: ['calico-explorer'],
    equippedCatStyle: 'calico-explorer',
    levelStars: { 1: 3, 2: 2, 3: 1 },
    soundEnabled: false,
    gameComplete: false,
    pendingMilestones: [],
  };
  const values = new Map([[Config.LEGACY_STORAGE_KEY, JSON.stringify(v2)]]);
  const storage = {
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, String(value)); },
  };

  const migrated = Core.loadStoredProgress(storage, { seed: 8080 });
  assert.equal(migrated.version, 3);
  assert.deepEqual(migrated.completedLevelIds, [1, 2, 3]);
  assert.equal(migrated.deckIndex, 3);
  assert.deepEqual(new Set(migrated.questionDeck.slice(0, 3)), new Set([1, 2, 3]));
  assert.equal(migrated.questionDeck.slice(3).some((id) => id <= 3), false);
  assert.equal(migrated.soundEnabled, false);
  assert.equal(JSON.parse(values.get(Config.STORAGE_KEY)).version, 3);
});
