'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Questions = require('../js/questions.js');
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

test('數學冒險建立可重現的 200 題洗牌袋並在答題後保存游標', () => {
  const first = Core.createDefaultProgress({ seed: 4242 });
  const repeated = Core.createDefaultProgress({ seed: 4242 });

  assert.equal(first.version, 2);
  assert.deepEqual(first.adventureDeck, repeated.adventureDeck);
  assert.equal(first.adventureDeck.length, 200);
  assert.equal(new Set(first.adventureDeck).size, 200);
  assert.equal(first.currentQuestionId, first.adventureDeck[0]);

  const answered = Core.recordAnswer(first, first.currentQuestionId, true, 'adventure');
  assert.equal(answered.adventureIndex, 1);
  assert.equal(answered.currentQuestionId, answered.adventureDeck[1]);
});

test('數學四種模式都在正確題池洗牌且沒有重複', () => {
  let progress = Core.createDefaultProgress({ seed: 9 });
  progress = Core.recordAnswer(progress, progress.currentQuestionId, false, 'adventure');
  progress = Core.recordAnswer(progress, '050', false, 'unit');

  const adventure = Core.createQuestionSequence('adventure', progress);
  const unit = Core.createQuestionSequence('unit', progress, { unitId: 2, seed: 20 });
  const wrong = Core.createQuestionSequence('wrong', progress, { seed: 7 });
  const quick = Core.createQuestionSequence('quick', progress, { seed: 40 });

  assert.equal(new Set(adventure).size, adventure.length);
  assert.equal(unit.length, 15);
  assert.equal(unit.every((id) => Questions.QUESTIONS.find((question) => question.id === id).unitId === 2), true);
  assert.deepEqual(new Set(wrong), new Set(progress.wrongQuestionIds));
  assert.notDeepEqual(wrong, progress.wrongQuestionIds);
  assert.equal(quick.length, 20);
  assert.equal(new Set(quick).size, 20);
});

test('數學答案選項以 seed 洗牌且正解保持唯一', () => {
  const question = Questions.QUESTIONS[0];
  const first = Core.createAnswerOptions(question, { seed: 1 });
  const repeated = Core.createAnswerOptions(question, { seed: 1 });
  const another = Core.createAnswerOptions(question, { seed: 2 });

  assert.deepEqual(first, repeated);
  assert.notDeepEqual(first, another);
  assert.deepEqual([...first].sort(), [...question.options].sort());
  assert.equal(first.filter((option) => option === question.correctAnswer).length, 1);
});

test('已訂正錯題再次答錯時會重新回到尚未訂正題袋', () => {
  let progress = Core.createDefaultProgress({ seed: 66 });
  progress = Core.recordAnswer(progress, '001', false, 'unit');
  assert.deepEqual(Core.createQuestionSequence('wrong', progress, { seed: 1 }), ['001']);

  progress = Core.recordAnswer(progress, '001', true, 'wrong');
  assert.deepEqual(Core.createQuestionSequence('wrong', progress, { seed: 1 }), []);
  assert.equal(Core.getStats(progress).wrongCount, 0);

  progress = Core.recordAnswer(progress, '001', false, 'unit');
  assert.deepEqual(Core.createQuestionSequence('wrong', progress, { seed: 1 }), ['001']);
  assert.equal(Core.getStats(progress).wrongCount, 1);
});

test('數學單元徽章由完成集合變化觸發而非題號順序', () => {
  const unit = Questions.UNITS[0];
  const ids = Questions.QUESTIONS.filter((question) => question.unitId === unit.id).map((question) => question.id);
  let progress = Core.createDefaultProgress({ seed: 7 });
  for (const id of ids.slice(1)) progress = Core.recordAnswer(progress, id, true, 'unit');
  assert.equal(progress.badges.includes(unit.id), false);

  const before = progress.badges;
  progress = Core.recordAnswer(progress, ids[0], true, 'unit');
  assert.equal(progress.badges.includes(unit.id), true);
  assert.deepEqual(Core.findNewBadges(before, progress.badges), [unit.id]);
});

test('數學 v1 進度搬移到 v2 並把未完成題目排在游標之後', () => {
  const legacy = {
    version: 1,
    currentQuestionId: '003',
    completedQuestionIds: ['001', '002'],
    correctQuestionIds: ['001'],
    attemptsById: {
      '001': { attempts: 1, correctAttempts: 1, firstTryCorrect: true },
      '002': { attempts: 1, correctAttempts: 0, firstTryCorrect: false },
    },
    wrongQuestionIds: ['002'],
    reviewedWrongIds: [],
    totalStars: 1,
    streak: 0,
    badges: [],
    hasTrophy: false,
    soundEnabled: false,
    lastPlayedAt: null,
  };
  const storage = memoryStorage({ [Storage.LEGACY_STORAGE_KEY]: JSON.stringify(legacy) });
  const migrated = Storage.loadProgress(storage, { seed: 8181 });

  assert.equal(migrated.version, 2);
  assert.equal(migrated.adventureIndex, 2);
  assert.deepEqual(new Set(migrated.adventureDeck.slice(0, 2)), new Set(['001', '002']));
  assert.equal(migrated.adventureDeck.slice(2).some((id) => ['001', '002'].includes(id)), false);
  assert.equal(migrated.currentQuestionId, migrated.adventureDeck[2]);
  assert.equal(migrated.soundEnabled, false);
  assert.equal(JSON.parse(storage.values.get(Storage.STORAGE_KEY)).version, 2);
});
