'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Storage = require('../js/storage.js');

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
}

test('沒有資料、損壞 JSON 與越界欄位都安全回到有效進度', () => {
  assert.equal(Storage.loadProgress(memoryStorage()).currentLevel, 1);
  assert.equal(Storage.loadProgress(memoryStorage({ 'abc-sound-adventure:v1': '{broken' })).currentLevel, 1);

  const damaged = memoryStorage({
    'abc-sound-adventure:v1': JSON.stringify({
      version: 1,
      currentLevel: 99,
      highestUnlockedLevel: -2,
      completedLetters: ['A', 'A', '!', 'Z'],
      currentRunCompletedLetters: ['A', 'C'],
      totalStars: 0,
      totalWrongAnswers: 99,
      wrongAnswerCountByLetter: { A: 2, Z: 'bad', XX: 8 },
      soundEnabled: 'yes',
    }),
  });
  const repaired = Storage.loadProgress(damaged);
  assert.equal(repaired.currentLevel, 2);
  assert.equal(repaired.highestUnlockedLevel, 2);
  assert.deepEqual(repaired.completedLetters, ['A']);
  assert.deepEqual(repaired.currentRunCompletedLetters, ['A']);
  assert.equal(repaired.totalStars, 1);
  assert.equal(repaired.totalWrongAnswers, 2);
  assert.deepEqual(repaired.wrongAnswerCountByLetter, { A: 2 });
  assert.equal(repaired.soundEnabled, true);
});

test('永久圖鑑保持連續並包含目前輪次，不可能由損壞資料跳關', () => {
  const store = memoryStorage({
    'abc-sound-adventure:v1': JSON.stringify({
      version: 1,
      completedLetters: ['Z'],
      currentRunCompletedLetters: ['A', 'B'],
      totalStars: 0,
      wrongAnswerCountByLetter: {},
    }),
  });
  const repaired = Storage.loadProgress(store);
  assert.deepEqual(repaired.completedLetters, ['A', 'B']);
  assert.equal(repaired.highestUnlockedLevel, 3);
  assert.equal(repaired.totalStars, 2);
});

test('進度可 round-trip，清除時移除版本化 key', () => {
  const store = memoryStorage();
  const progress = Storage.loadProgress(store);
  progress.soundEnabled = false;
  assert.equal(Storage.saveProgress(store, progress), true);
  assert.equal(Storage.loadProgress(store).soundEnabled, false);
  assert.equal(Storage.clearProgress(store), true);
  assert.equal(Storage.loadProgress(store).soundEnabled, true);
});

test('localStorage 不可用時安全降級', () => {
  const broken = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); },
  };
  assert.equal(Storage.loadProgress(broken).currentLevel, 1);
  assert.equal(Storage.saveProgress(broken, {}), false);
  assert.equal(Storage.clearProgress(broken), false);
});
