'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../js/core.js');
const Storage = require('../js/storage.js');

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
}

test('學習進度可保存、讀取並在重新整理後繼續', () => {
  const storage = memoryStorage();
  const progress = Core.recordAnswer(Core.createDefaultProgress(), '001', true, 'adventure');
  assert.equal(Storage.saveProgress(storage, progress), true);
  assert.equal(Storage.loadProgress(storage).currentQuestionId, '002');
  assert.equal(Storage.loadProgress(storage).totalStars, 1);
});

test('損壞資料安全修復，清除功能只移除版本化 key', () => {
  const storage = memoryStorage({ [Storage.STORAGE_KEY]: '{broken' });
  assert.equal(Storage.loadProgress(storage).currentQuestionId, '001');
  Storage.clearProgress(storage);
  assert.equal(storage.getItem(Storage.STORAGE_KEY), null);
});

test('儲存空間拒絕寫入時明確回報失敗', () => {
  const storage = { setItem() { throw new Error('quota'); } };
  assert.equal(Storage.saveProgress(storage, Core.createDefaultProgress()), false);
});
