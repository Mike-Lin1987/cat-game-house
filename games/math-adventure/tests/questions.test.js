'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Questions = require('../js/questions.js');

test('固定題庫完整提供 001～200 共 200 題', () => {
  assert.equal(Questions.QUESTIONS.length, 200);
  assert.deepEqual(
    Questions.QUESTIONS.map((question) => question.id),
    Array.from({ length: 200 }, (_, index) => String(index + 1).padStart(3, '0')),
  );
});

test('九單元題數、難度與三選一答案位置符合教材規格', () => {
  assert.deepEqual(
    Questions.UNITS.map((unit) => Questions.QUESTIONS.filter((question) => question.unitId === unit.id).length),
    [25, 15, 20, 25, 15, 25, 30, 30, 15],
  );
  assert.deepEqual(
    Questions.QUESTIONS.reduce((counts, question) => ({ ...counts, [question.difficulty]: counts[question.difficulty] + 1 }), { easy: 0, medium: 0, hard: 0 }),
    { easy: 80, medium: 80, hard: 40 },
  );
  assert.deepEqual(
    Questions.QUESTIONS.reduce((counts, question) => { counts[question.options.indexOf(question.correctAnswer)] += 1; return counts; }, [0, 0, 0]),
    [67, 67, 66],
  );
  assert.equal(Questions.validateQuestions(Questions.QUESTIONS).length, 0);
});

test('加減法、分與合及整點視覺資料可獨立驗算', () => {
  for (const question of Questions.QUESTIONS) {
    assert.equal(question.options.length, 3);
    assert.equal(new Set(question.options).size, 3);
    if (question.type === 'addition') {
      const [left, right] = question.prompt.match(/\d+/g).map(Number);
      assert.equal(left + right, Number(question.correctAnswer));
      assert.ok(left + right <= 10);
      assert.deepEqual(question.visual.groups.map((group) => group.count), [left, right]);
    }
    if (question.type === 'subtraction') {
      const [total, removed] = question.prompt.match(/\d+/g).map(Number);
      assert.equal(total - removed, Number(question.correctAnswer));
      assert.ok(Number(question.correctAnswer) >= 0);
    }
    if (question.type === 'number-bond') {
      assert.equal(question.visual.left + Number(question.correctAnswer), question.visual.total);
    }
    if (question.type === 'clock') assert.equal(question.visual.minute, 0);
  }
});

