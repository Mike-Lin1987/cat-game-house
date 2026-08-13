'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../js/core.js');
const Storage = require('../js/storage.js');

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    values,
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
}

test('英文每輪建立可重現且不重複的 A 到 Z 洗牌袋', () => {
  const first = Core.createDefaultProgress({ seed: 1234 });
  const repeated = Core.createDefaultProgress({ seed: 1234 });

  assert.equal(first.version, 2);
  assert.deepEqual(first.letterDeck, repeated.letterDeck);
  assert.equal(first.letterDeck.join('').split('').sort().join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.notEqual(first.letterDeck.join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.equal(first.currentLetter, first.letterDeck[0]);
});

test('英文只接受目前隨機字母並在里程碑列出實際五個字母', () => {
  let progress = Core.createDefaultProgress({ seed: 55 });
  const expectedGroup = progress.letterDeck.slice(0, 5);
  assert.deepEqual(Core.completeCurrentLetter(progress, '!', {}).completedLetters, []);

  for (let count = 1; count <= 5; count += 1) {
    progress = Core.completeCurrentLetter(progress, progress.currentLetter);
  }

  assert.equal(progress.deckIndex, 5);
  assert.deepEqual(progress.currentRunCompletedLetters, expectedGroup);
  assert.deepEqual(progress.pendingMilestone, { letters: expectedGroup, learnedCount: 5 });
});

test('英文 26 個字母依 5 5 5 5 6 結算並保留圖鑑再洗牌', () => {
  let progress = Core.createDefaultProgress({ seed: 999 });
  const groupSizes = [];
  while (!progress.completedGame) {
    progress = Core.completeCurrentLetter(progress, progress.currentLetter);
    if (progress.pendingMilestone) {
      groupSizes.push(progress.pendingMilestone.letters.length);
      progress = Core.consumeMilestone(progress);
    }
  }

  assert.deepEqual(groupSizes, [5, 5, 5, 5, 6]);
  assert.equal(new Set(progress.currentRunCompletedLetters).size, 26);
  assert.equal(progress.completedLetters.length, 26);

  const replay = Core.restartRun(progress, { seed: 2026 });
  assert.equal(replay.deckIndex, 0);
  assert.equal(replay.currentRunCompletedLetters.length, 0);
  assert.equal(replay.completedLetters.length, 26);
  assert.notDeepEqual(replay.letterDeck, progress.letterDeck);
});

test('英文 v1 進度自動搬移到 v2 並保存剩餘隨機順序', () => {
  const legacy = {
    version: 1,
    currentLevel: 3,
    highestUnlockedLevel: 3,
    completedLetters: ['A', 'B'],
    currentRunCompletedLetters: ['A', 'B'],
    totalStars: 2,
    totalWrongAnswers: 1,
    wrongAnswerCountByLetter: { A: 1 },
    soundEnabled: false,
    completedGame: false,
    pendingMilestone: null,
  };
  const storage = memoryStorage({ [Storage.LEGACY_STORAGE_KEY]: JSON.stringify(legacy) });
  const migrated = Storage.loadProgress(storage, { seed: 777 });

  assert.equal(migrated.version, 2);
  assert.deepEqual(migrated.currentRunCompletedLetters, ['A', 'B']);
  assert.deepEqual(migrated.letterDeck.slice(0, 2), ['A', 'B']);
  assert.equal(migrated.letterDeck.slice(2).includes('A'), false);
  assert.equal(migrated.currentLetter, migrated.letterDeck[2]);
  assert.equal(migrated.soundEnabled, false);
  assert.equal(JSON.parse(storage.values.get(Storage.STORAGE_KEY)).version, 2);
});
