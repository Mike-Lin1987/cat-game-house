(function (root, factory) {
  const questions = typeof module === 'object' && module.exports ? require('./questions.js') : root.MathAdventureQuestions;
  const api = factory(questions);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Questions) {
  'use strict';

  const QUESTION_IDS = Questions.QUESTIONS.map((question) => question.id);
  const UNIT_IDS = Questions.UNITS.map((unit) => unit.id);

  function createDefaultProgress() {
    return {
      version: 1,
      currentQuestionId: '001',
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

  function sanitizeProgress(value) {
    const defaults = createDefaultProgress();
    if (!value || typeof value !== 'object' || Array.isArray(value) || value.version !== 1) return defaults;
    const completedQuestionIds = orderedKnownIds(value.completedQuestionIds);
    const correctQuestionIds = orderedKnownIds(value.correctQuestionIds).filter((id) => completedQuestionIds.includes(id));
    const wrongQuestionIds = orderedKnownIds(value.wrongQuestionIds).filter((id) => completedQuestionIds.includes(id));
    const reviewedWrongIds = orderedKnownIds(value.reviewedWrongIds).filter((id) => wrongQuestionIds.includes(id));
    const attemptsById = {};
    for (const id of completedQuestionIds) {
      const raw = value.attemptsById && value.attemptsById[id];
      const attempts = Number.isInteger(raw?.attempts) ? Math.max(1, Math.min(999, raw.attempts)) : 1;
      const correctAttempts = Number.isInteger(raw?.correctAttempts) ? Math.max(0, Math.min(attempts, raw.correctAttempts)) : (correctQuestionIds.includes(id) ? 1 : 0);
      attemptsById[id] = { attempts, correctAttempts, firstTryCorrect: raw?.firstTryCorrect === true };
    }
    const firstIncomplete = QUESTION_IDS.find((id) => !completedQuestionIds.includes(id));
    const currentQuestionId = firstIncomplete || '200';
    const badges = UNIT_IDS.filter((unitId) => Questions.QUESTIONS.filter((question) => question.unitId === unitId).every((question) => completedQuestionIds.includes(question.id)));
    return {
      version: 1,
      currentQuestionId,
      completedQuestionIds,
      correctQuestionIds,
      attemptsById,
      wrongQuestionIds,
      reviewedWrongIds,
      totalStars: Number.isInteger(value.totalStars) ? Math.max(0, Math.min(9999, value.totalStars)) : 0,
      streak: Number.isInteger(value.streak) ? Math.max(0, Math.min(999, value.streak)) : 0,
      badges,
      hasTrophy: completedQuestionIds.length === 200,
      soundEnabled: value.soundEnabled !== false,
      lastPlayedAt: typeof value.lastPlayedAt === 'string' ? value.lastPlayedAt : null,
    };
  }

  function recordAnswer(progressValue, questionId, isCorrect, mode) {
    const progress = sanitizeProgress(progressValue);
    if (!QUESTION_IDS.includes(questionId)) return progress;
    const wasCorrect = progress.correctQuestionIds.includes(questionId);
    const completedQuestionIds = orderedKnownIds([...progress.completedQuestionIds, questionId]);
    const correctQuestionIds = isCorrect ? orderedKnownIds([...progress.correctQuestionIds, questionId]) : progress.correctQuestionIds;
    const wrongQuestionIds = isCorrect ? progress.wrongQuestionIds : orderedKnownIds([...progress.wrongQuestionIds, questionId]);
    const reviewedWrongIds = isCorrect && mode === 'wrong' && wrongQuestionIds.includes(questionId)
      ? orderedKnownIds([...progress.reviewedWrongIds, questionId]) : progress.reviewedWrongIds;
    const previousAttempt = progress.attemptsById[questionId] || { attempts: 0, correctAttempts: 0, firstTryCorrect: false };
    const attemptsById = {
      ...progress.attemptsById,
      [questionId]: {
        attempts: previousAttempt.attempts + 1,
        correctAttempts: previousAttempt.correctAttempts + (isCorrect ? 1 : 0),
        firstTryCorrect: previousAttempt.attempts === 0 ? Boolean(isCorrect) : previousAttempt.firstTryCorrect,
      },
    };
    const newlyCorrect = Boolean(isCorrect) && !wasCorrect;
    const streak = newlyCorrect ? progress.streak + 1 : (isCorrect ? progress.streak : 0);
    const totalStars = progress.totalStars + (newlyCorrect ? 1 : 0) + (newlyCorrect && streak % 5 === 0 ? 2 : 0);
    const badges = UNIT_IDS.filter((unitId) => Questions.QUESTIONS.filter((question) => question.unitId === unitId).every((question) => completedQuestionIds.includes(question.id)));
    const questionNumber = Number(questionId);
    const currentQuestionId = mode === 'adventure'
      ? String(Math.min(200, questionNumber + 1)).padStart(3, '0')
      : progress.currentQuestionId;
    return {
      ...progress,
      currentQuestionId,
      completedQuestionIds,
      correctQuestionIds,
      attemptsById,
      wrongQuestionIds,
      reviewedWrongIds,
      totalStars,
      streak,
      badges,
      hasTrophy: completedQuestionIds.length === 200,
      lastPlayedAt: new Date().toISOString(),
    };
  }

  function seededShuffle(values, seedValue) {
    let seed = Number.isInteger(seedValue) ? seedValue >>> 0 : Date.now() >>> 0;
    const output = [...values];
    for (let index = output.length - 1; index > 0; index -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const target = seed % (index + 1);
      [output[index], output[target]] = [output[target], output[index]];
    }
    return output;
  }

  function createQuestionSequence(mode, progressValue, options = {}) {
    const progress = sanitizeProgress(progressValue);
    if (mode === 'unit') return seededShuffle(Questions.QUESTIONS.filter((question) => question.unitId === Number(options.unitId)).map((question) => question.id), options.seed);
    if (mode === 'wrong') return progress.wrongQuestionIds.filter((id) => !progress.reviewedWrongIds.includes(id));
    if (mode === 'quick') return seededShuffle(QUESTION_IDS, options.seed).slice(0, 20);
    const start = Math.max(0, QUESTION_IDS.indexOf(progress.currentQuestionId));
    return QUESTION_IDS.slice(start);
  }

  function getStats(progressValue) {
    const progress = sanitizeProgress(progressValue);
    const attempts = Object.values(progress.attemptsById).reduce((sum, item) => sum + item.attempts, 0);
    const correctAttempts = Object.values(progress.attemptsById).reduce((sum, item) => sum + item.correctAttempts, 0);
    const firstTry = Object.values(progress.attemptsById).filter((item) => item.firstTryCorrect).length;
    const units = Questions.UNITS.map((unit) => {
      const ids = Questions.QUESTIONS.filter((question) => question.unitId === unit.id).map((question) => question.id);
      const completed = ids.filter((id) => progress.completedQuestionIds.includes(id));
      const unitAttempts = completed.reduce((sum, id) => sum + progress.attemptsById[id].attempts, 0);
      const unitCorrect = completed.reduce((sum, id) => sum + progress.attemptsById[id].correctAttempts, 0);
      return { ...unit, completed: completed.length, accuracy: unitAttempts ? Math.round(unitCorrect / unitAttempts * 100) : 0 };
    });
    return {
      completedCount: progress.completedQuestionIds.length,
      remainingCount: 200 - progress.completedQuestionIds.length,
      accuracy: attempts ? Math.round(correctAttempts / attempts * 100) : 0,
      firstTryAccuracy: attempts ? Math.round(firstTry / progress.completedQuestionIds.length * 100) || 0 : 0,
      wrongCount: progress.wrongQuestionIds.length,
      totalStars: progress.totalStars,
      units,
    };
  }

  return { createDefaultProgress, sanitizeProgress, recordAnswer, createQuestionSequence, getStats, seededShuffle };
});

