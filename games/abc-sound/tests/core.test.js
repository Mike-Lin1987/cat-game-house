'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Levels = require('../js/levels.js');
const Core = require('../js/core.js');

test('固定題庫完整涵蓋 A 到 Z 且符合字母學習 contract', () => {
  assert.deepEqual(Core.validateAlphabetLevels(Levels), []);
  assert.equal(Levels.length, 26);
  assert.deepEqual(Levels.map((level) => level.id), Array.from({ length: 26 }, (_, index) => index + 1));
  assert.deepEqual(Levels.map((level) => level.letter).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.equal(new Set(Levels.map((level) => level.word)).size, 26);
  for (const level of Levels) {
    assert.notEqual(level.letter, level.distractorLetter);
    assert.equal(level.lowercase, level.letter.toLowerCase());
    assert.equal(Boolean(level.image?.value && level.image?.alt), true);
    assert.equal(Boolean(level.letterSpeech && level.wordSpeech && level.sentenceSpeech), true);
    assert.equal(level.image.type, 'webp');
    assert.match(level.image.value, /^\.\/assets\/words\/[a-z][a-z-]*\.webp$/);
  }
  assert.equal(
    Levels.find((level) => level.letter === 'Q').image.alt,
    '一位戴著金色皇冠、穿著彩色禮服的女王',
  );
});

test('二選一包含唯一正解且可由亂數決定左右位置', () => {
  const level = Levels[0];
  assert.deepEqual(Core.shuffleOptions(level, () => 0.2), ['A', 'E']);
  assert.deepEqual(Core.shuffleOptions(level, () => 0.8), ['E', 'A']);
});

test('答錯只記錄統計，答對只前進一次並加入星星', () => {
  const initial = Core.createDefaultProgress();
  const wrong = Core.recordWrongAnswer(initial, 'A');
  assert.equal(wrong.currentLevel, 1);
  assert.equal(wrong.totalWrongAnswers, 1);
  assert.equal(wrong.wrongAnswerCountByLetter.A, 1);

  const completed = Core.completeCurrentLevel(wrong, 1);
  assert.equal(completed.currentLevel, 2);
  assert.equal(completed.totalStars, 1);
  assert.deepEqual(completed.completedLetters, ['A']);
  assert.deepEqual(completed.currentRunCompletedLetters, ['A']);

  assert.deepEqual(Core.completeCurrentLevel(completed, 1), completed);
});

test('每五個字母建立一次里程碑，Z 後完成且可保留圖鑑再玩', () => {
  let progress = Core.createDefaultProgress();
  for (let id = 1; id <= 26; id += 1) {
    progress = Core.completeCurrentLevel(progress, id);
    if ([5, 10, 15, 20].includes(id)) {
      assert.deepEqual(progress.pendingMilestone, {
        startLetter: String.fromCharCode(64 + id - 4),
        endLetter: String.fromCharCode(64 + id),
        learnedCount: id,
      });
      progress = Core.consumeMilestone(progress);
    }
    if (id === 25) assert.equal(progress.pendingMilestone, null);
  }
  assert.equal(progress.completedGame, true);
  assert.equal(progress.completedLetters.length, 26);
  assert.deepEqual(progress.pendingMilestone, { startLetter: 'U', endLetter: 'Z', learnedCount: 26 });

  const replay = Core.restartRun(progress);
  assert.equal(replay.currentLevel, 1);
  assert.equal(replay.completedGame, false);
  assert.deepEqual(replay.completedLetters, progress.completedLetters);
  assert.deepEqual(replay.currentRunCompletedLetters, []);
});

test('最常答錯字母使用字母順序穩定解決同分', () => {
  const progress = {
    ...Core.createDefaultProgress(),
    wrongAnswerCountByLetter: { B: 3, A: 3, C: 1 },
  };
  assert.equal(Core.calculateMostMissedLetter(progress), 'A');
});
