(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LETTERS = Object.freeze('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));

  function createDefaultProgress() {
    return {
      version: 1,
      currentLevel: 1,
      highestUnlockedLevel: 1,
      completedLetters: [],
      currentRunCompletedLetters: [],
      totalStars: 0,
      totalWrongAnswers: 0,
      wrongAnswerCountByLetter: {},
      soundEnabled: true,
      completedGame: false,
      pendingMilestone: null,
    };
  }

  function finiteNonNegativeInteger(value, fallback = 0) {
    return Number.isFinite(value) && Number.isInteger(value) && value >= 0 ? value : fallback;
  }

  function uniqueLetters(value) {
    const source = new Set(Array.isArray(value) ? value.filter((letter) => LETTERS.includes(letter)) : []);
    return LETTERS.filter((letter) => source.has(letter));
  }

  function runPrefix(value) {
    const source = new Set(uniqueLetters(value));
    const result = [];
    for (const letter of LETTERS) {
      if (!source.has(letter)) break;
      result.push(letter);
    }
    return result;
  }

  function sanitizeProgress(input) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const currentRunCompletedLetters = runPrefix(source.currentRunCompletedLetters);
    const savedCompletedLetters = runPrefix(source.completedLetters);
    const completedCount = Math.max(savedCompletedLetters.length, currentRunCompletedLetters.length);
    const completedLetters = LETTERS.slice(0, completedCount);
    const runComplete = currentRunCompletedLetters.length === 26;
    const currentLevel = runComplete ? 26 : currentRunCompletedLetters.length + 1;
    const furthestCompleted = completedLetters.reduce(
      (highest, letter) => Math.max(highest, LETTERS.indexOf(letter) + 1),
      0,
    );
    const highestUnlockedLevel = Math.min(26, Math.max(1, furthestCompleted + (furthestCompleted < 26 ? 1 : 0)));
    const wrongAnswerCountByLetter = {};
    if (source.wrongAnswerCountByLetter && typeof source.wrongAnswerCountByLetter === 'object' && !Array.isArray(source.wrongAnswerCountByLetter)) {
      for (const letter of LETTERS) {
        const value = source.wrongAnswerCountByLetter[letter];
        if (finiteNonNegativeInteger(value) > 0) wrongAnswerCountByLetter[letter] = value;
      }
    }
    const totalWrongAnswers = Object.values(wrongAnswerCountByLetter)
      .reduce((total, count) => total + count, 0);
    const totalStars = Math.max(
      completedLetters.length,
      finiteNonNegativeInteger(source.totalStars),
    );

    let pendingMilestone = null;
    const pending = source.pendingMilestone;
    const learnedCount = currentRunCompletedLetters.length;
    const shouldHaveMilestone = [5, 10, 15, 20, 26].includes(learnedCount);
    if (pending && typeof pending === 'object' && shouldHaveMilestone) {
      const expectedStart = learnedCount === 26 ? 'U' : LETTERS[learnedCount - 5];
      const expectedEnd = LETTERS[learnedCount - 1];
      if (pending.startLetter === expectedStart && pending.endLetter === expectedEnd && pending.learnedCount === learnedCount) {
        pendingMilestone = { startLetter: expectedStart, endLetter: expectedEnd, learnedCount };
      }
    }

    return {
      version: 1,
      currentLevel,
      highestUnlockedLevel,
      completedLetters,
      currentRunCompletedLetters,
      totalStars,
      totalWrongAnswers,
      wrongAnswerCountByLetter,
      soundEnabled: source.soundEnabled !== false,
      completedGame: runComplete,
      pendingMilestone,
    };
  }

  function validateAlphabetLevels(levels) {
    if (!Array.isArray(levels) || levels.length !== 26) return ['題庫必須剛好包含 26 個字母'];
    const errors = [];
    const ids = new Set();
    const letters = new Set();
    const words = new Set();
    for (const [index, level] of levels.entries()) {
      const label = `第 ${index + 1} 關`;
      if (!level || typeof level !== 'object') {
        errors.push(`${label}資料無效`);
        continue;
      }
      const expectedLetter = LETTERS[index];
      if (level.id !== index + 1 || ids.has(level.id)) errors.push(`${label} ID 必須唯一且連續`);
      if (level.letter !== expectedLetter || letters.has(level.letter)) errors.push(`${label}字母必須依 A 到 Z 唯一排列`);
      if (level.lowercase !== expectedLetter.toLowerCase()) errors.push(`${label}小寫字母不正確`);
      if (typeof level.word !== 'string' || !level.word.trim() || words.has(level.word)) errors.push(`${label}單字缺少或重複`);
      if (level.word && expectedLetter !== 'X' && level.word[0].toUpperCase() !== expectedLetter) errors.push(`${label}單字開頭與字母不符`);
      if (expectedLetter === 'X' && level.word !== 'X-ray') errors.push('X 關必須使用 X-ray');
      if (!level.meaningZh || !LETTERS.includes(level.distractorLetter) || level.distractorLetter === level.letter) errors.push(`${label}中文或干擾字母無效`);
      if (!level.image || level.image.type !== 'webp' || !/^\.\/assets\/words\/[a-z][a-z-]*\.webp$/.test(level.image.value) || !level.image.alt) errors.push(`${label}圖片資料不完整`);
      if (!level.letterSpeech || !level.wordSpeech || !level.sentenceSpeech) errors.push(`${label}語音文字不完整`);
      ids.add(level.id);
      letters.add(level.letter);
      words.add(level.word);
    }
    return errors;
  }

  function shuffleOptions(level, random = Math.random) {
    const options = [level.letter, level.distractorLetter];
    return random() < 0.5 ? options : options.reverse();
  }

  function recordWrongAnswer(input, letter) {
    const progress = sanitizeProgress(input);
    if (!LETTERS.includes(letter)) return progress;
    return {
      ...progress,
      totalWrongAnswers: progress.totalWrongAnswers + 1,
      wrongAnswerCountByLetter: {
        ...progress.wrongAnswerCountByLetter,
        [letter]: (progress.wrongAnswerCountByLetter[letter] || 0) + 1,
      },
    };
  }

  function completeCurrentLevel(input, levelId) {
    const progress = sanitizeProgress(input);
    if (!Number.isInteger(levelId) || levelId !== progress.currentLevel || progress.currentRunCompletedLetters.length >= levelId) return progress;
    const letter = LETTERS[levelId - 1];
    const currentRunCompletedLetters = [...progress.currentRunCompletedLetters, letter];
    const completedLetters = uniqueLetters([...progress.completedLetters, letter]);
    const completedGame = levelId === 26;
    const needsMilestone = [5, 10, 15, 20, 26].includes(levelId);
    const groupSize = completedGame ? 6 : 5;
    return {
      ...progress,
      currentLevel: completedGame ? 26 : levelId + 1,
      highestUnlockedLevel: Math.max(progress.highestUnlockedLevel, completedGame ? 26 : levelId + 1),
      completedLetters,
      currentRunCompletedLetters,
      totalStars: progress.totalStars + 1,
      completedGame,
      pendingMilestone: needsMilestone ? {
        startLetter: LETTERS[levelId - groupSize],
        endLetter: letter,
        learnedCount: levelId,
      } : null,
    };
  }

  function consumeMilestone(input) {
    return { ...sanitizeProgress(input), pendingMilestone: null };
  }

  function restartRun(input) {
    const progress = sanitizeProgress(input);
    return {
      ...progress,
      currentLevel: 1,
      currentRunCompletedLetters: [],
      completedGame: false,
      pendingMilestone: null,
    };
  }

  function calculateMostMissedLetter(input) {
    const progress = sanitizeProgress(input);
    let result = null;
    let highest = 0;
    for (const letter of LETTERS) {
      const count = progress.wrongAnswerCountByLetter[letter] || 0;
      if (count > highest) {
        result = letter;
        highest = count;
      }
    }
    return result;
  }

  return Object.freeze({
    LETTERS,
    calculateMostMissedLetter,
    completeCurrentLevel,
    consumeMilestone,
    createDefaultProgress,
    recordWrongAnswer,
    restartRun,
    sanitizeProgress,
    shuffleOptions,
    validateAlphabetLevels,
  });
});
