(function (root, factory) {
  'use strict';

  const commonJs = typeof module === 'object' && module.exports;
  const questions = commonJs ? require('./questions.js') : root.MathAdventureQuestions;
  const randomSequence = commonJs
    ? require('../../../js/random-sequence.js')
    : root.CatRandomSequence;
  const api = factory(questions, randomSequence);
  if (commonJs) module.exports = api;
  else root.MathAdventureCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Questions, RandomSequence) {
  'use strict';

  if (!Questions || !RandomSequence) throw new Error('數學題庫或洗牌工具載入失敗');
  const QUESTION_IDS = Object.freeze(Questions.QUESTIONS.map((question) => question.id));
  const UNIT_IDS = Object.freeze(Questions.UNITS.map((unit) => unit.id));

  function shuffle(values, options) {
    return RandomSequence.shuffle(values, options || {});
  }

  function createAnswerSeed(options = {}) {
    if (Number.isInteger(options.seed)) return (options.seed ^ 0x9E3779B9) >>> 0;
    const random = typeof options.random === 'function' ? options.random : Math.random;
    return Math.floor(Math.max(0, Math.min(0.9999999999999999, Number(random()) || 0)) * 4294967296) >>> 0;
  }

  function createDefaultProgress(options = {}) {
    const adventureDeck = shuffle(QUESTION_IDS, options);
    return {
      version: 2,
      currentQuestionId: adventureDeck[0],
      adventureDeck,
      adventureIndex: 0,
      adventureAnswerSeed: createAnswerSeed(options),
      completedQuestionIds: [],
      correctQuestionIds: [],
      attemptsById: {},
      wrongQuestionIds: [],
      reviewedWrongIds: [],
      totalStars: 0,
      streak: 0,
      badges: [],
      hasTrophy: false,
      soundEnabled: true,
      lastPlayedAt: null,
    };
  }

  function orderedKnownIds(value) {
    const set = new Set(Array.isArray(value) ? value.filter((id) => QUESTION_IDS.includes(id)) : []);
    return QUESTION_IDS.filter((id) => set.has(id));
  }

  function isQuestionDeck(value) {
    return Array.isArray(value)
      && value.length === QUESTION_IDS.length
      && value.every((id) => QUESTION_IDS.includes(id))
      && new Set(value).size === QUESTION_IDS.length;
  }

  function completedPrefixDeck(completedQuestionIds, options) {
    const completed = new Set(completedQuestionIds);
    return [
      ...shuffle(completedQuestionIds, options),
      ...shuffle(QUESTION_IDS.filter((id) => !completed.has(id)), options),
    ];
  }

  function deriveBadges(completedQuestionIds) {
    const completed = new Set(completedQuestionIds);
    return UNIT_IDS.filter((unitId) => Questions.QUESTIONS
      .filter((question) => question.unitId === unitId)
      .every((question) => completed.has(question.id)));
  }

  function sanitizeProgress(value, options = {}) {
    if (!value || typeof value !== 'object' || Array.isArray(value) || value.version !== 2) {
      return createDefaultProgress(options);
    }
    const completedQuestionIds = orderedKnownIds(value.completedQuestionIds);
    const completedSet = new Set(completedQuestionIds);
    const correctQuestionIds = orderedKnownIds(value.correctQuestionIds)
      .filter((id) => completedSet.has(id));
    const wrongQuestionIds = orderedKnownIds(value.wrongQuestionIds)
      .filter((id) => completedSet.has(id));
    const reviewedWrongIds = orderedKnownIds(value.reviewedWrongIds)
      .filter((id) => wrongQuestionIds.includes(id));
    const attemptsById = {};
    for (const id of completedQuestionIds) {
      const raw = value.attemptsById && value.attemptsById[id];
      const attempts = Number.isInteger(raw?.attempts) ? Math.max(1, Math.min(999, raw.attempts)) : 1;
      const correctAttempts = Number.isInteger(raw?.correctAttempts)
        ? Math.max(0, Math.min(attempts, raw.correctAttempts))
        : (correctQuestionIds.includes(id) ? 1 : 0);
      attemptsById[id] = {
        attempts,
        correctAttempts,
        firstTryCorrect: raw?.firstTryCorrect === true,
      };
    }

    let adventureDeck = isQuestionDeck(value.adventureDeck) ? [...value.adventureDeck] : null;
    let adventureIndex = Number.isInteger(value.adventureIndex)
      ? Math.max(0, Math.min(QUESTION_IDS.length - 1, value.adventureIndex))
      : 0;
    const prefixValid = adventureDeck
      && adventureDeck.slice(0, adventureIndex).every((id) => completedSet.has(id));
    if (!adventureDeck || !prefixValid) {
      adventureDeck = completedQuestionIds.length === QUESTION_IDS.length
        ? shuffle(QUESTION_IDS, options)
        : completedPrefixDeck(completedQuestionIds, options);
      adventureIndex = completedQuestionIds.length === QUESTION_IDS.length
        ? 0
        : completedQuestionIds.length;
    }
    if (completedQuestionIds.length < QUESTION_IDS.length) {
      while (adventureIndex < QUESTION_IDS.length && completedSet.has(adventureDeck[adventureIndex])) {
        adventureIndex += 1;
      }
      if (adventureIndex >= QUESTION_IDS.length) {
        adventureDeck = completedPrefixDeck(completedQuestionIds, options);
        adventureIndex = completedQuestionIds.length;
      }
    }

    return {
      version: 2,
      currentQuestionId: adventureDeck[adventureIndex],
      adventureDeck,
      adventureIndex,
      adventureAnswerSeed: Number.isInteger(value.adventureAnswerSeed)
        ? value.adventureAnswerSeed >>> 0
        : createAnswerSeed(options),
      completedQuestionIds,
      correctQuestionIds,
      attemptsById,
      wrongQuestionIds,
      reviewedWrongIds,
      totalStars: Number.isInteger(value.totalStars) ? Math.max(0, Math.min(9999, value.totalStars)) : 0,
      streak: Number.isInteger(value.streak) ? Math.max(0, Math.min(999, value.streak)) : 0,
      badges: deriveBadges(completedQuestionIds),
      hasTrophy: completedQuestionIds.length === QUESTION_IDS.length,
      soundEnabled: value.soundEnabled !== false,
      lastPlayedAt: typeof value.lastPlayedAt === 'string' ? value.lastPlayedAt : null,
    };
  }

  function migrateV1(value, options = {}) {
    const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    const completedQuestionIds = orderedKnownIds(source.completedQuestionIds);
    const adventureDeck = completedQuestionIds.length === QUESTION_IDS.length
      ? shuffle(QUESTION_IDS, options)
      : completedPrefixDeck(completedQuestionIds, options);
    return sanitizeProgress({
      ...source,
      version: 2,
      completedQuestionIds,
      adventureDeck,
      adventureIndex: completedQuestionIds.length === QUESTION_IDS.length
        ? 0
        : completedQuestionIds.length,
      adventureAnswerSeed: createAnswerSeed(options),
    }, options);
  }

  function recordAnswer(progressValue, questionId, isCorrect, mode, options = {}) {
    const progress = sanitizeProgress(progressValue, options);
    if (!QUESTION_IDS.includes(questionId)) return progress;
    const wasCorrect = progress.correctQuestionIds.includes(questionId);
    const completedQuestionIds = orderedKnownIds([...progress.completedQuestionIds, questionId]);
    const correctQuestionIds = isCorrect
      ? orderedKnownIds([...progress.correctQuestionIds, questionId])
      : progress.correctQuestionIds;
    const wrongQuestionIds = isCorrect
      ? progress.wrongQuestionIds
      : orderedKnownIds([...progress.wrongQuestionIds, questionId]);
    const reviewedWrongIds = !isCorrect
      ? orderedKnownIds(progress.reviewedWrongIds.filter((id) => id !== questionId))
      : mode === 'wrong' && wrongQuestionIds.includes(questionId)
        ? orderedKnownIds([...progress.reviewedWrongIds, questionId])
        : progress.reviewedWrongIds;
    const previousAttempt = progress.attemptsById[questionId]
      || { attempts: 0, correctAttempts: 0, firstTryCorrect: false };
    const attemptsById = {
      ...progress.attemptsById,
      [questionId]: {
        attempts: previousAttempt.attempts + 1,
        correctAttempts: previousAttempt.correctAttempts + (isCorrect ? 1 : 0),
        firstTryCorrect: previousAttempt.attempts === 0
          ? Boolean(isCorrect)
          : previousAttempt.firstTryCorrect,
      },
    };
    const newlyCorrect = Boolean(isCorrect) && !wasCorrect;
    const streak = newlyCorrect ? progress.streak + 1 : (isCorrect ? progress.streak : 0);
    const totalStars = progress.totalStars
      + (newlyCorrect ? 1 : 0)
      + (newlyCorrect && streak % 5 === 0 ? 2 : 0);

    let adventureDeck = progress.adventureDeck;
    let adventureIndex = progress.adventureIndex;
    let adventureAnswerSeed = progress.adventureAnswerSeed;
    if (mode === 'adventure' && questionId === progress.currentQuestionId) {
      adventureIndex += 1;
      const completedSet = new Set(completedQuestionIds);
      while (adventureIndex < QUESTION_IDS.length
        && completedQuestionIds.length < QUESTION_IDS.length
        && completedSet.has(adventureDeck[adventureIndex])) {
        adventureIndex += 1;
      }
      if (adventureIndex >= QUESTION_IDS.length) {
        adventureDeck = shuffle(QUESTION_IDS, options);
        adventureIndex = 0;
        adventureAnswerSeed = createAnswerSeed(options);
      }
    }

    return {
      ...progress,
      currentQuestionId: adventureDeck[adventureIndex],
      adventureDeck,
      adventureIndex,
      adventureAnswerSeed,
      completedQuestionIds,
      correctQuestionIds,
      attemptsById,
      wrongQuestionIds,
      reviewedWrongIds,
      totalStars,
      streak,
      badges: deriveBadges(completedQuestionIds),
      hasTrophy: completedQuestionIds.length === QUESTION_IDS.length,
      lastPlayedAt: new Date().toISOString(),
    };
  }

  function seededShuffle(values, seedValue) {
    return shuffle(values, { seed: seedValue });
  }

  function createQuestionSequence(mode, progressValue, options = {}) {
    const progress = sanitizeProgress(progressValue, options);
    if (mode === 'unit') {
      return shuffle(Questions.QUESTIONS
        .filter((question) => question.unitId === Number(options.unitId))
        .map((question) => question.id), options);
    }
    if (mode === 'wrong') {
      return shuffle(progress.wrongQuestionIds
        .filter((id) => !progress.reviewedWrongIds.includes(id)), options);
    }
    if (mode === 'quick') return shuffle(QUESTION_IDS, options).slice(0, 20);
    const remaining = progress.adventureDeck.slice(progress.adventureIndex);
    return progress.completedQuestionIds.length === QUESTION_IDS.length
      ? remaining
      : remaining.filter((id) => !progress.completedQuestionIds.includes(id));
  }

  function createAnswerOptions(question, options = {}) {
    if (!question || !Array.isArray(question.options)) return [];
    return shuffle(question.options, options);
  }

  function getAdventureAnswerOptions(progressValue, question) {
    const progress = sanitizeProgress(progressValue);
    const numericId = Number(question?.id) || 0;
    const seed = (progress.adventureAnswerSeed ^ Math.imul(numericId, 2654435761)) >>> 0;
    return createAnswerOptions(question, { seed });
  }

  function findNewBadges(previousBadges, nextBadges) {
    const previous = new Set(Array.isArray(previousBadges) ? previousBadges : []);
    return UNIT_IDS.filter((unitId) => Array.isArray(nextBadges)
      && nextBadges.includes(unitId)
      && !previous.has(unitId));
  }

  function getStats(progressValue) {
    const progress = sanitizeProgress(progressValue);
    const unresolvedWrongIds = progress.wrongQuestionIds
      .filter((id) => !progress.reviewedWrongIds.includes(id));
    const attempts = Object.values(progress.attemptsById).reduce((sum, item) => sum + item.attempts, 0);
    const correctAttempts = Object.values(progress.attemptsById).reduce((sum, item) => sum + item.correctAttempts, 0);
    const firstTry = Object.values(progress.attemptsById).filter((item) => item.firstTryCorrect).length;
    const units = Questions.UNITS.map((unit) => {
      const ids = Questions.QUESTIONS.filter((question) => question.unitId === unit.id).map((question) => question.id);
      const completed = ids.filter((id) => progress.completedQuestionIds.includes(id));
      const unitAttempts = completed.reduce((sum, id) => sum + progress.attemptsById[id].attempts, 0);
      const unitCorrect = completed.reduce((sum, id) => sum + progress.attemptsById[id].correctAttempts, 0);
      return {
        ...unit,
        completed: completed.length,
        attempts: unitAttempts,
        accuracy: unitAttempts ? Math.round(unitCorrect / unitAttempts * 100) : 0,
      };
    });
    return {
      completedCount: progress.completedQuestionIds.length,
      remainingCount: QUESTION_IDS.length - progress.completedQuestionIds.length,
      accuracy: attempts ? Math.round(correctAttempts / attempts * 100) : 0,
      firstTryAccuracy: attempts
        ? Math.round(firstTry / progress.completedQuestionIds.length * 100) || 0
        : 0,
      wrongCount: unresolvedWrongIds.length,
      totalStars: progress.totalStars,
      units,
    };
  }

  return Object.freeze({
    createAnswerOptions,
    createDefaultProgress,
    createQuestionSequence,
    findNewBadges,
    getAdventureAnswerOptions,
    getStats,
    migrateV1,
    recordAnswer,
    sanitizeProgress,
    seededShuffle,
  });
});
