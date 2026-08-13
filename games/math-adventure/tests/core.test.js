'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Questions = require('../js/questions.js');
const Core = require('../js/core.js');

test('答錯會加入錯題且不扣星，答對只獎勵一次', () => {
  let progress = Core.createDefaultProgress({ seed: 1 });
  const firstQuestionId = progress.currentQuestionId;
  progress = Core.recordAnswer(progress, firstQuestionId, false, 'adventure');
  assert.deepEqual(progress.wrongQuestionIds, [firstQuestionId]);
  assert.equal(progress.totalStars, 0);
  assert.notEqual(progress.currentQuestionId, firstQuestionId);
  progress = Core.recordAnswer(progress, firstQuestionId, true, 'wrong');
  assert.equal(progress.totalStars, 1);
  assert.deepEqual(progress.reviewedWrongIds, [firstQuestionId]);
  progress = Core.recordAnswer(progress, firstQuestionId, true, 'unit');
  assert.equal(progress.totalStars, 1);
});

test('連續答對五個新題目額外獲得兩顆星', () => {
  let progress = Core.createDefaultProgress();
  for (let id = 1; id <= 5; id += 1) progress = Core.recordAnswer(progress, String(id).padStart(3, '0'), true, 'adventure');
  assert.equal(progress.totalStars, 7);
  assert.equal(progress.streak, 5);
});

test('完成單元獲得徽章，完成 200 題獲得獎盃', () => {
  let progress = Core.createDefaultProgress();
  for (const question of Questions.QUESTIONS) progress = Core.recordAnswer(progress, question.id, true, 'unit');
  assert.equal(progress.badges.length, 9);
  assert.equal(progress.hasTrophy, true);
  assert.equal(Core.getStats(progress).completedCount, 200);
});

test('四種模式提供正確題目範圍且快速挑戰固定 20 題', () => {
  let progress = Core.createDefaultProgress({ seed: 2 });
  const wrongQuestionId = progress.currentQuestionId;
  progress = Core.recordAnswer(progress, wrongQuestionId, false, 'adventure');
  assert.equal(Core.createQuestionSequence('adventure', progress)[0], progress.currentQuestionId);
  assert.equal(Core.createQuestionSequence('unit', progress, { unitId: 2 }).length, 15);
  assert.deepEqual(Core.createQuestionSequence('wrong', progress), [wrongQuestionId]);
  assert.equal(Core.createQuestionSequence('quick', progress, { seed: 42 }).length, 20);
});

test('單元與快速練習不會改變冒險模式目前題號', () => {
  let progress = Core.createDefaultProgress({ seed: 3 });
  progress = Core.recordAnswer(progress, progress.currentQuestionId, true, 'adventure');
  const adventureQuestionId = progress.currentQuestionId;
  progress = Core.recordAnswer(progress, '002', true, 'unit');
  progress = Core.sanitizeProgress(progress);
  assert.equal(progress.currentQuestionId, adventureQuestionId);
  progress = Core.recordAnswer(progress, '003', false, 'quick');
  assert.equal(Core.sanitizeProgress(progress).currentQuestionId, adventureQuestionId);
});
