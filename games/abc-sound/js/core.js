(function (root, factory) {
  'use strict';

  const randomSequence = typeof module === 'object' && module.exports
    ? require('../../../js/random-sequence.js')
    : root.CatRandomSequence;
  const api = factory(randomSequence);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (RandomSequence) {
  'use strict';

  if (!RandomSequence) throw new Error('英文字母洗牌工具載入失敗');
  const LETTERS = Object.freeze('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
  const MILESTONE_COUNTS = Object.freeze([5, 10, 15, 20, 26]);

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

  function isLetterDeck(value) {
    return Array.isArray(value)
      && value.length === LETTERS.length
      && value.every((letter) => LETTERS.includes(letter))
      && new Set(value).size === LETTERS.length;
  }

  function createDefaultProgress(options = {}) {
    const letterDeck = RandomSequence.shuffle(LETTERS, options);
    return {
      version: 2,
      currentLevel: 1,
      highestUnlockedLevel: 1,
      currentLetter: letterDeck[0],
      letterDeck,
      deckIndex: 0,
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

  function repairDeck(source, currentRunCompletedLetters, options) {
    const savedDeck = isLetterDeck(source.letterDeck) ? [...source.letterDeck] : null;
    const savedIndex = Number.isInteger(source.deckIndex) ? source.deckIndex : currentRunCompletedLetters.length;
    if (savedDeck
      && savedIndex === currentRunCompletedLetters.length
      && savedIndex >= 0
      && savedIndex <= LETTERS.length
      && savedDeck.slice(0, savedIndex).every(
        (letter, index) => letter === currentRunCompletedLetters[index],
      )) {
      return { letterDeck: savedDeck, deckIndex: savedIndex };
    }
    const completed = new Set(currentRunCompletedLetters);
    return {
      letterDeck: [
        ...currentRunCompletedLetters,
        ...RandomSequence.shuffle(LETTERS.filter((letter) => !completed.has(letter)), options),
      ],
      deckIndex: currentRunCompletedLetters.length,
    };
  }

  function sanitizeProgress(input, options = {}) {
    if (!input || typeof input !== 'object' || Array.isArray(input) || input.version !== 2) {
      return createDefaultProgress(options);
    }
    const source = input;
    const rawRun = Array.isArray(source.currentRunCompletedLetters)
      ? source.currentRunCompletedLetters.filter((letter) => LETTERS.includes(letter))
      : [];
    const currentRunCompletedLetters = [...new Set(rawRun)];
    const repairedDeck = repairDeck(source, currentRunCompletedLetters, options);
    const runComplete = repairedDeck.deckIndex === LETTERS.length;
    const completedLetters = uniqueLetters([
      ...(Array.isArray(source.completedLetters) ? source.completedLetters : []),
      ...currentRunCompletedLetters,
    ]);
    const wrongAnswerCountByLetter = {};
    if (source.wrongAnswerCountByLetter && typeof source.wrongAnswerCountByLetter === 'object'
      && !Array.isArray(source.wrongAnswerCountByLetter)) {
      for (const letter of LETTERS) {
        const count = finiteNonNegativeInteger(source.wrongAnswerCountByLetter[letter]);
        if (count > 0) wrongAnswerCountByLetter[letter] = count;
      }
    }
    const totalWrongAnswers = Object.values(wrongAnswerCountByLetter)
      .reduce((total, count) => total + count, 0);
    const totalStars = Math.max(completedLetters.length, finiteNonNegativeInteger(source.totalStars));
    const learnedCount = currentRunCompletedLetters.length;
    const groupSize = learnedCount === 26 ? 6 : 5;
    const expectedLetters = currentRunCompletedLetters.slice(Math.max(0, learnedCount - groupSize));
    const pending = source.pendingMilestone;
    const pendingMilestone = pending
      && typeof pending === 'object'
      && !Array.isArray(pending)
      && MILESTONE_COUNTS.includes(learnedCount)
      && pending.learnedCount === learnedCount
      && Array.isArray(pending.letters)
      && pending.letters.length === expectedLetters.length
      && pending.letters.every((letter, index) => letter === expectedLetters[index])
      ? { letters: expectedLetters, learnedCount }
      : null;

    return {
      version: 2,
      currentLevel: runComplete ? 26 : repairedDeck.deckIndex + 1,
      highestUnlockedLevel: Math.min(26, Math.max(1, completedLetters.length + 1)),
      currentLetter: runComplete ? null : repairedDeck.letterDeck[repairedDeck.deckIndex],
      letterDeck: repairedDeck.letterDeck,
      deckIndex: repairedDeck.deckIndex,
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

  function migrateV1(input, options = {}) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const currentRunCompletedLetters = runPrefix(source.currentRunCompletedLetters);
    const completedLetters = uniqueLetters([
      ...runPrefix(source.completedLetters),
      ...currentRunCompletedLetters,
    ]);
    const completed = new Set(currentRunCompletedLetters);
    const letterDeck = [
      ...currentRunCompletedLetters,
      ...RandomSequence.shuffle(LETTERS.filter((letter) => !completed.has(letter)), options),
    ];
    const learnedCount = currentRunCompletedLetters.length;
    const groupSize = learnedCount === 26 ? 6 : 5;
    const pendingMilestone = source.pendingMilestone && MILESTONE_COUNTS.includes(learnedCount)
      ? { letters: currentRunCompletedLetters.slice(learnedCount - groupSize), learnedCount }
      : null;
    return sanitizeProgress({
      ...source,
      version: 2,
      completedLetters,
      currentRunCompletedLetters,
      letterDeck,
      deckIndex: learnedCount,
      pendingMilestone,
    }, options);
  }

  function validateAlphabetLevels(levels) {
    if (!Array.isArray(levels) || levels.length !== 26) return ['題庫必須剛好包含 26 個字母'];
    const errors = [];
    const ids = new Set();
    const letters = new Set();
    const words = new Set();
    for (const [index, level] of levels.entries()) {
      const label = `第 ${index + 1} 題`;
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
      if (expectedLetter === 'X' && level.word !== 'X-ray') errors.push('X 題必須使用 X-ray');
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

  function completeCurrentLetter(input, letter) {
    const progress = sanitizeProgress(input);
    if (!LETTERS.includes(letter) || progress.completedGame || letter !== progress.currentLetter) return progress;
    const currentRunCompletedLetters = [...progress.currentRunCompletedLetters, letter];
    const completedLetters = uniqueLetters([...progress.completedLetters, letter]);
    const deckIndex = progress.deckIndex + 1;
    const completedGame = deckIndex === LETTERS.length;
    const needsMilestone = MILESTONE_COUNTS.includes(deckIndex);
    const groupSize = completedGame ? 6 : 5;
    return {
      ...progress,
      currentLevel: completedGame ? 26 : deckIndex + 1,
      highestUnlockedLevel: Math.min(26, Math.max(progress.highestUnlockedLevel, completedLetters.length + 1)),
      currentLetter: completedGame ? null : progress.letterDeck[deckIndex],
      deckIndex,
      completedLetters,
      currentRunCompletedLetters,
      totalStars: progress.totalStars + 1,
      completedGame,
      pendingMilestone: needsMilestone ? {
        letters: currentRunCompletedLetters.slice(deckIndex - groupSize),
        learnedCount: deckIndex,
      } : null,
    };
  }

  function completeCurrentLevel(input, levelId) {
    const letter = Number.isInteger(levelId) ? LETTERS[levelId - 1] : levelId;
    return completeCurrentLetter(input, letter);
  }

  function consumeMilestone(input) {
    return { ...sanitizeProgress(input), pendingMilestone: null };
  }

  function restartRun(input, options = {}) {
    const progress = sanitizeProgress(input, options);
    const letterDeck = RandomSequence.shuffle(LETTERS, options);
    return {
      ...progress,
      currentLevel: 1,
      currentLetter: letterDeck[0],
      letterDeck,
      deckIndex: 0,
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
    completeCurrentLetter,
    completeCurrentLevel,
    consumeMilestone,
    createDefaultProgress,
    migrateV1,
    recordWrongAnswer,
    restartRun,
    sanitizeProgress,
    shuffleOptions,
    validateAlphabetLevels,
  });
});
