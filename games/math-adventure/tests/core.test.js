'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Questions = require('../js/questions.js');
const Core = require('../js/core.js');

test('答錯會加入錯題且不扣星，答對只獎勵一次', () => {
  let progress = Core.createDefaultProgress();
  progress = Core.recordAnswer(progress, '001', false, 'adventure');
  assert.deepEqual(progress.wrongQuestionIds, ['001']);
  assert.equal(progress.totalStars, 0);
  assert.equal(progress.currentQuestionId, '002');
  progress = Core.recordAnswer(progress, '001', true, 'wrong');
  assert.equal(progress.totalStars, 1);
  assert.deepEqual(progress.reviewedWrongIds, ['001']);
  progress = Core.recordAnswer(progress, '001', true, 'unit');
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
  let progress = Core.createDefaultProgress();
  progress = Core.recordAnswer(progress, '001', false, 'adventure');
  assert.equal(Core.createQuestionSequence('adventure', progress)[0], '002');
  assert.equal(Core.createQuestionSequence('unit', progress, { unitId: 2 }).length, 15);
  assert.deepEqual(Core.createQuestionSequence('wrong', progress), ['001']);
  assert.equal(Core.createQuestionSequence('quick', progress, { seed: 42 }).length, 20);
});

test('單元與快速練習不會改變冒險模式目前題號', () => {
  let progress = Core.recordAnswer(Core.createDefaultProgress(), '001', true, 'adventure');
  progress = Core.recordAnswer(progress, '002', true, 'unit');
  progress = Core.sanitizeProgress(progress);
  assert.equal(progress.currentQuestionId, '002');
  progress = Core.recordAnswer(progress, '003', false, 'quick');
  assert.equal(Core.sanitizeProgress(progress).currentQuestionId, '002');
});
