'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const RandomSequence = require('../js/random-sequence.js');

test('固定 seed 會重現同一個完整且無重複的洗牌序列', () => {
  const source = Array.from({ length: 500 }, (_, index) => index + 1);
  const first = RandomSequence.shuffle(source, { seed: 20260813 });
  const repeated = RandomSequence.shuffle(source, { seed: 20260813 });

  assert.deepEqual(first, repeated);
  assert.equal(new Set(first).size, source.length);
  assert.deepEqual([...first].sort((left, right) => left - right), source);
  assert.notDeepEqual(first, source);
});

test('不同 seed 產生不同順序且不改寫來源陣列', () => {
  const source = ['A', 'B', 'C', 'D', 'E'];
  const original = [...source];

  assert.notDeepEqual(
    RandomSequence.shuffle(source, { seed: 1 }),
    RandomSequence.shuffle(source, { seed: 2 }),
  );
  assert.deepEqual(source, original);
});

test('可注入 RNG 供瀏覽器正式亂數與邊界測試使用', () => {
  assert.deepEqual(RandomSequence.shuffle([1, 2, 3], { random: () => 0 }), [2, 3, 1]);
  assert.throws(() => RandomSequence.shuffle('not-an-array'), /陣列/);
});
