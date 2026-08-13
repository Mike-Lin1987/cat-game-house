(function (root, factory) {
  const commonJs = typeof module === 'object' && module.exports;
  const packs =
    commonJs
      ? require('./packs.js')
      : root.CAT_PUZZLE_PACKS;
  const tripleConfig = commonJs
    ? require('../games/cat-triple-match/js/config.js')
    : root.CAT_TRIPLE_CONFIG;
  const zhuyinConfig = commonJs
    ? require('../games/cat-zhuyin-treasure/js/config.js')
    : root.CAT_ZHUYIN_CONFIG;
  const gomokuStorage = commonJs
    ? require('../games/cat-gomoku/js/storage.js')
    : root.CatGomokuStorage;
  const randomSequence = commonJs
    ? require('./random-sequence.js')
    : root.CatRandomSequence;
  const api = factory(packs, tripleConfig, zhuyinConfig, gomokuStorage, randomSequence);
  if (commonJs) {
    module.exports = api;
  } else {
    root.CAT_GAME_CATALOG = api.CAT_GAME_CATALOG;
    root.CatGameCatalog = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (
  packs,
  tripleConfig,
  zhuyinConfig,
  gomokuStorage,
  randomSequence,
) {
  'use strict';

  if (!Array.isArray(packs)) {
    throw new Error('貓咪方格關卡包尚未載入');
  }
  if (!tripleConfig || !Number.isInteger(tripleConfig.totalLevels)) {
    throw new Error('貓咪三層配對設定尚未載入');
  }
  if (!zhuyinConfig || zhuyinConfig.TOTAL_LEVELS !== 500
    || !Array.isArray(zhuyinConfig.ACCESSORIES)
    || !Array.isArray(zhuyinConfig.QUESTION_ASSETS)
    || !Array.isArray(zhuyinConfig.CAT_STYLES)) {
    throw new Error('貓咪注音尋寶隊設定尚未載入');
  }
  if (!gomokuStorage || typeof gomokuStorage.validateBackup !== 'function') {
    throw new Error('貓咪五子棋存檔驗證器尚未載入');
  }
  if (!randomSequence || typeof randomSequence.shuffle !== 'function') {
    throw new Error('共用隨機順序工具尚未載入');
  }

  const catGridLevelCount = packs.reduce(
    (total, pack) => total + pack.levelCount,
    0,
  );
  const padLevel = (number) => String(number).padStart(3, '0');
  const tripleLevelAssets = tripleConfig.chapters.map(
    (chapter) => './games/cat-triple-match/js/data/'
      + `levels-${padLevel(chapter.startLevel)}-${padLevel(chapter.endLevel)}.js`,
  );
  const zhuyinQuestionAssets = zhuyinConfig.QUESTION_ASSETS;
  const abcWordAssets = Object.freeze([
    'apple', 'ball', 'cat', 'dog', 'egg', 'fish', 'goat', 'hat', 'igloo', 'juice',
    'kite', 'lion', 'moon', 'nest', 'octopus', 'pig', 'queen', 'rabbit', 'sun', 'tiger',
    'umbrella', 'van', 'whale', 'x-ray', 'yoyo', 'zebra',
  ].map((slug) => `./games/abc-sound/assets/words/${slug}.webp`));
  const zhuyinAccessoryIds = Object.freeze(zhuyinConfig.ACCESSORIES.map((item) => item.id));
  const zhuyinCatStyleIds = Object.freeze(zhuyinConfig.CAT_STYLES.map((style) => style.id));

  function validateZhuyinBackup(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)
      || ![1, 2, 3].includes(data.version)) return false;
    if (data.version === 3) {
      const validIds = (value, length) => Array.isArray(value)
        && value.length === length
        && value.every((id) => Number.isInteger(id) && id >= 1 && id <= zhuyinConfig.TOTAL_LEVELS)
        && new Set(value).size === value.length;
      if (!validIds(data.questionDeck, zhuyinConfig.TOTAL_LEVELS)
        || !validIds(data.completedLevelIds, data.completedLevelIds?.length || 0)
        || !Number.isInteger(data.deckIndex) || data.deckIndex < 0 || data.deckIndex >= zhuyinConfig.TOTAL_LEVELS
        || data.currentLevelId !== data.questionDeck[data.deckIndex]
        || !Number.isInteger(data.totalCorrectAnswers) || data.totalCorrectAnswers < data.completedLevelIds.length
        || data.totalFish !== data.completedLevelIds.length
        || data.gameComplete !== (data.completedLevelIds.length === zhuyinConfig.TOTAL_LEVELS)
        || typeof data.soundEnabled !== 'boolean') return false;
      const completedIds = new Set(data.completedLevelIds);
      if (data.completedLevelIds.length < zhuyinConfig.TOTAL_LEVELS
        && (data.deckIndex !== data.completedLevelIds.length
          || data.questionDeck.slice(0, data.deckIndex).some((id) => !completedIds.has(id))
          || data.questionDeck.slice(data.deckIndex).some((id) => completedIds.has(id)))) return false;
      const expectedAccessories = zhuyinAccessoryIds.slice(
        0,
        Math.min(zhuyinAccessoryIds.length, Math.floor(data.totalCorrectAnswers / 5)),
      );
      const expectedCats = zhuyinConfig.CAT_STYLES
        .filter((style) => style.unlockLevel <= data.totalFish)
        .map((style) => style.id);
      return Array.isArray(data.unlockedAccessories)
        && data.unlockedAccessories.every((id, index) => id === expectedAccessories[index])
        && data.unlockedAccessories.length === expectedAccessories.length
        && (data.equippedAccessory === null || expectedAccessories.includes(data.equippedAccessory))
        && Array.isArray(data.unlockedCatStyles)
        && data.unlockedCatStyles.every((id, index) => id === expectedCats[index])
        && data.unlockedCatStyles.length === expectedCats.length
        && expectedCats.includes(data.equippedCatStyle)
        && data.levelStars && typeof data.levelStars === 'object' && !Array.isArray(data.levelStars)
        && data.completedLevelIds.every((id) => Number.isInteger(data.levelStars[String(id)])
          && data.levelStars[String(id)] >= 1 && data.levelStars[String(id)] <= 3)
        && Array.isArray(data.pendingMilestones)
        && data.pendingMilestones.length <= 3
        && new Set(data.pendingMilestones.map((item) => item?.type)).size === data.pendingMilestones.length
        && data.pendingMilestones.every((item, index, items) => {
          if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
          const order = { reward: 0, group: 0, cat: 1, complete: 2 };
          if (!(item.type in order) || (index > 0 && order[item.type] <= order[items[index - 1].type])) return false;
          const expectedGroupNumber = Math.floor(data.totalCorrectAnswers / 5);
          if (item.type === 'reward') {
            return item.groupNumber === expectedGroupNumber
              && expectedGroupNumber >= 1
              && expectedGroupNumber <= zhuyinAccessoryIds.length
              && item.accessoryId === zhuyinAccessoryIds[expectedGroupNumber - 1];
          }
          if (item.type === 'group') {
            return item.collectionComplete === true
              && item.groupNumber === expectedGroupNumber
              && expectedGroupNumber > zhuyinAccessoryIds.length;
          }
          if (item.type === 'cat') return expectedCats.includes(item.catStyleId) && item.learnedCount === data.totalFish;
          return item.type === 'complete' && data.gameComplete;
        });
    }
    const maxLevels = data.version === 1 ? 100 : zhuyinConfig.TOTAL_LEVELS;
    if (!Array.isArray(data.completedLevelIds) || data.completedLevelIds.length > maxLevels) return false;
    if (data.completedLevelIds.some((id, index) => id !== index + 1)) return false;

    const totalFish = data.completedLevelIds.length;
    const expectedCurrentLevel = totalFish === maxLevels ? maxLevels : totalFish + 1;
    const expectedAccessories = zhuyinAccessoryIds.slice(
      0,
      Math.min(zhuyinAccessoryIds.length, Math.floor(totalFish / 5)),
    );
    if (data.totalFish !== totalFish || data.currentLevelId !== expectedCurrentLevel) return false;
    if (data.gameComplete !== (totalFish === maxLevels) || typeof data.soundEnabled !== 'boolean') return false;
    if (!Array.isArray(data.unlockedAccessories)
      || data.unlockedAccessories.length !== expectedAccessories.length
      || data.unlockedAccessories.some((id, index) => id !== expectedAccessories[index])) return false;
    if (data.equippedAccessory !== null && !expectedAccessories.includes(data.equippedAccessory)) return false;
    if (!data.levelStars || typeof data.levelStars !== 'object' || Array.isArray(data.levelStars)) return false;
    if (Object.keys(data.levelStars).length !== totalFish) return false;
    if (data.completedLevelIds.some((id) => !Number.isInteger(data.levelStars[String(id)])
      || data.levelStars[String(id)] < 1
      || data.levelStars[String(id)] > 3)) return false;
    if (data.version === 2) {
      const expectedCats = zhuyinConfig.CAT_STYLES
        .filter((style) => style.unlockLevel <= totalFish)
        .map((style) => style.id);
      if (!Array.isArray(data.unlockedCatStyles)
        || data.unlockedCatStyles.length !== expectedCats.length
        || data.unlockedCatStyles.some((id, index) => id !== expectedCats[index])
        || !expectedCats.includes(data.equippedCatStyle)) return false;
    }
    if (!Array.isArray(data.pendingMilestones) || data.pendingMilestones.length > 4) return false;

    const milestoneOrder = { reward: 0, cat: 1, chapter: 2, complete: 3 };
    const milestoneTypes = data.pendingMilestones.map((item) => item?.type);
    if (new Set(milestoneTypes).size !== milestoneTypes.length
      || milestoneTypes.some((type, index) => type === undefined
        || (index > 0 && milestoneOrder[type] <= milestoneOrder[milestoneTypes[index - 1]]))) {
      return false;
    }

    return data.pendingMilestones.every((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
      if (item.type === 'reward') {
        const index = (totalFish / 5) - 1;
        return totalFish <= 100
          && totalFish % 5 === 0
          && item.fish === totalFish
          && item.accessoryId === zhuyinAccessoryIds[index];
      }
      if (item.type === 'cat') {
        const style = zhuyinConfig.CAT_STYLES.find((candidate) => candidate.unlockLevel === totalFish);
        return data.version === 2
          && totalFish > 0
          && totalFish % 100 === 0
          && style
          && item.level === totalFish
          && item.catStyleId === style.id;
      }
      if (item.type === 'chapter') {
        if (totalFish % 10 !== 0 || item.chapter !== totalFish / 10) return false;
        const start = totalFish - 9;
        const stars = Array.from({ length: 10 }, (_, offset) => data.levelStars[String(start + offset)])
          .reduce((sum, value) => sum + value, 0);
        return item.stars === stars;
      }
      return item.type === 'complete' && totalFish === maxLevels;
    });
  }

  function validateZhuyinBackupForStorageKey(storageKey, data) {
    if (storageKey === zhuyinConfig.STORAGE_KEY) return data?.version === 3;
    if (storageKey === zhuyinConfig.LEGACY_STORAGE_KEY) return data?.version === 2;
    if (storageKey === zhuyinConfig.ORIGINAL_STORAGE_KEY) return data?.version === 1;
    return false;
  }

  function migrateZhuyinBackupData(storageKey, data) {
    if (storageKey === zhuyinConfig.STORAGE_KEY && data.version === 3) return data;
    if (![zhuyinConfig.LEGACY_STORAGE_KEY, zhuyinConfig.ORIGINAL_STORAGE_KEY].includes(storageKey)
      || ![1, 2].includes(data.version)
      || !validateZhuyinBackup(data)) {
      throw new TypeError('舊版注音進度格式無效');
    }
    const totalFish = data.completedLevelIds.length;
    const unlockedCatStyles = zhuyinConfig.CAT_STYLES
      .filter((style) => style.unlockLevel <= totalFish)
      .map((style) => style.id);
    const completed = new Set(data.completedLevelIds);
    const remaining = Array.from({ length: zhuyinConfig.TOTAL_LEVELS }, (_, index) => index + 1)
      .filter((id) => !completed.has(id));
    const questionDeck = totalFish >= zhuyinConfig.TOTAL_LEVELS
      ? randomSequence.shuffle(Array.from({ length: zhuyinConfig.TOTAL_LEVELS }, (_, index) => index + 1))
      : [...data.completedLevelIds, ...randomSequence.shuffle(remaining)];
    return {
      ...data,
      version: 3,
      currentLevelId: questionDeck[totalFish >= zhuyinConfig.TOTAL_LEVELS ? 0 : totalFish],
      totalCorrectAnswers: totalFish,
      questionDeck,
      deckIndex: totalFish >= zhuyinConfig.TOTAL_LEVELS ? 0 : totalFish,
      unlockedCatStyles,
      equippedCatStyle: unlockedCatStyles.includes(data.equippedCatStyle)
        ? data.equippedCatStyle
        : zhuyinCatStyleIds[0],
      gameComplete: totalFish === zhuyinConfig.TOTAL_LEVELS,
      pendingMilestones: [],
    };
  }

  const alphabetLetters = Object.freeze('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));

  function validateAbcBackup(data) {
    if (data?.version === 2) {
      const deck = data.letterDeck;
      const completedLetters = data.completedLetters;
      const run = data.currentRunCompletedLetters;
      const milestoneCount = data.deckIndex;
      const milestoneSize = milestoneCount === 26 ? 6 : 5;
      const expectedMilestoneLetters = Array.isArray(run)
        ? run.slice(Math.max(0, milestoneCount - milestoneSize))
        : [];
      const milestoneValid = data.pendingMilestone === null
        || (data.pendingMilestone
          && typeof data.pendingMilestone === 'object'
          && !Array.isArray(data.pendingMilestone)
          && [5, 10, 15, 20, 26].includes(milestoneCount)
          && data.pendingMilestone.learnedCount === milestoneCount
          && Array.isArray(data.pendingMilestone.letters)
          && data.pendingMilestone.letters.length === expectedMilestoneLetters.length
          && data.pendingMilestone.letters.every(
            (letter, index) => letter === expectedMilestoneLetters[index],
          ));
      return Array.isArray(deck) && deck.length === 26 && new Set(deck).size === 26
        && deck.every((letter) => alphabetLetters.includes(letter))
        && Number.isInteger(data.deckIndex) && data.deckIndex >= 0 && data.deckIndex <= 26
        && Array.isArray(run)
        && run.length === data.deckIndex
        && run.every((letter, index) => letter === deck[index])
        && data.completedGame === (data.deckIndex === 26)
        && (data.completedGame ? data.currentLetter === null : data.currentLetter === deck[data.deckIndex])
        && data.currentLevel === (data.completedGame ? 26 : data.deckIndex + 1)
        && Array.isArray(completedLetters)
        && completedLetters.every((letter) => alphabetLetters.includes(letter))
        && new Set(completedLetters).size === completedLetters.length
        && run.every((letter) => completedLetters.includes(letter))
        && data.highestUnlockedLevel === Math.min(26, Math.max(1, completedLetters.length + 1))
        && Number.isInteger(data.totalStars) && data.totalStars >= completedLetters.length
        && Number.isInteger(data.totalWrongAnswers) && data.totalWrongAnswers >= 0
        && data.wrongAnswerCountByLetter && typeof data.wrongAnswerCountByLetter === 'object'
        && !Array.isArray(data.wrongAnswerCountByLetter)
        && Object.entries(data.wrongAnswerCountByLetter).every(([letter, count]) => alphabetLetters.includes(letter)
          && Number.isInteger(count) && count > 0)
        && Object.values(data.wrongAnswerCountByLetter).reduce((sum, count) => sum + count, 0) === data.totalWrongAnswers
        && typeof data.soundEnabled === 'boolean'
        && milestoneValid;
    }
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.version !== 1) return false;
    if (!Array.isArray(data.completedLetters) || !Array.isArray(data.currentRunCompletedLetters)) return false;
    const completedLetters = data.completedLetters;
    if (completedLetters.length > 26
      || completedLetters.some((letter, index) => letter !== alphabetLetters[index])) return false;
    const runLength = data.currentRunCompletedLetters.length;
    if (runLength > 26 || data.currentRunCompletedLetters.some((letter, index) => letter !== alphabetLetters[index])) return false;
    if (runLength > completedLetters.length) return false;
    const expectedCurrentLevel = runLength === 26 ? 26 : runLength + 1;
    const furthestCompleted = completedLetters.length;
    const expectedHighest = Math.min(26, Math.max(1, furthestCompleted + (furthestCompleted < 26 ? 1 : 0)));
    if (data.currentLevel !== expectedCurrentLevel || data.highestUnlockedLevel !== expectedHighest) return false;
    if (!Number.isInteger(data.totalStars) || data.totalStars < completedLetters.length
      || !Number.isInteger(data.totalWrongAnswers) || data.totalWrongAnswers < 0
      || typeof data.soundEnabled !== 'boolean'
      || data.completedGame !== (runLength === 26)) return false;
    if (!data.wrongAnswerCountByLetter || typeof data.wrongAnswerCountByLetter !== 'object'
      || Array.isArray(data.wrongAnswerCountByLetter)) return false;
    const wrongEntries = Object.entries(data.wrongAnswerCountByLetter);
    if (wrongEntries.some(([letter, count]) => !alphabetLetters.includes(letter)
      || !Number.isInteger(count) || count <= 0)) return false;
    if (wrongEntries.reduce((sum, entry) => sum + entry[1], 0) !== data.totalWrongAnswers) return false;
    if (data.pendingMilestone === null) return true;
    if (!data.pendingMilestone || typeof data.pendingMilestone !== 'object' || Array.isArray(data.pendingMilestone)) return false;
    const isMilestone = [5, 10, 15, 20, 26].includes(runLength);
    const groupSize = runLength === 26 ? 6 : 5;
    return isMilestone
      && data.pendingMilestone.startLetter === alphabetLetters[runLength - groupSize]
      && data.pendingMilestone.endLetter === alphabetLetters[runLength - 1]
      && data.pendingMilestone.learnedCount === runLength;
  }

  function validateMathBackup(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data) || ![1, 2].includes(data.version)) return false;
    const validId = (id) => typeof id === 'string' && /^(?:00[1-9]|0[1-9]\d|1\d\d|200)$/.test(id);
    const orderedUniqueIds = (value) => Array.isArray(value)
      && value.every(validId)
      && new Set(value).size === value.length
      && value.every((id, index) => index === 0 || Number(value[index - 1]) < Number(id));
    if (data.version === 2 && (!Array.isArray(data.adventureDeck)
      || data.adventureDeck.length !== 200
      || data.adventureDeck.some((id) => !validId(id))
      || new Set(data.adventureDeck).size !== 200
      || !Number.isInteger(data.adventureIndex)
      || data.adventureIndex < 0
      || data.adventureIndex >= 200
      || data.currentQuestionId !== data.adventureDeck[data.adventureIndex]
      || !Number.isInteger(data.adventureAnswerSeed)
      || data.adventureAnswerSeed < 0
      || data.adventureAnswerSeed > 0xFFFFFFFF)) return false;
    if (!validId(data.currentQuestionId)
      || !orderedUniqueIds(data.completedQuestionIds)
      || !orderedUniqueIds(data.correctQuestionIds)
      || !orderedUniqueIds(data.wrongQuestionIds)
      || !orderedUniqueIds(data.reviewedWrongIds)
      || data.correctQuestionIds.some((id) => !data.completedQuestionIds.includes(id))
      || data.wrongQuestionIds.some((id) => !data.completedQuestionIds.includes(id))
      || data.reviewedWrongIds.some((id) => !data.wrongQuestionIds.includes(id))) return false;
    if (!data.attemptsById || typeof data.attemptsById !== 'object' || Array.isArray(data.attemptsById)
      || Object.keys(data.attemptsById).some((id) => !data.completedQuestionIds.includes(id))) return false;
    if (data.completedQuestionIds.some((id) => {
      const attempt = data.attemptsById[id];
      return !attempt || !Number.isInteger(attempt.attempts) || attempt.attempts < 1
        || !Number.isInteger(attempt.correctAttempts) || attempt.correctAttempts < 0
        || attempt.correctAttempts > attempt.attempts || typeof attempt.firstTryCorrect !== 'boolean';
    })) return false;
    return Number.isInteger(data.totalStars) && data.totalStars >= 0
      && Number.isInteger(data.streak) && data.streak >= 0
      && Array.isArray(data.badges) && data.badges.every((id) => Number.isInteger(id) && id >= 1 && id <= 9)
      && new Set(data.badges).size === data.badges.length
      && data.hasTrophy === (data.completedQuestionIds.length === 200)
      && typeof data.soundEnabled === 'boolean'
      && (data.lastPlayedAt === null || typeof data.lastPlayedAt === 'string');
  }

  const CAT_GAME_CATALOG = Object.freeze([
    Object.freeze({
      id: 'cat-grid',
      title: '貓咪方格',
      eyebrow: '邏輯益智 · 單人',
      description: '在每列、每欄與每個彩色區域放入一隻貓咪',
      href: './games/cat-grid/index.html',
      tutorialHref: './tutorials/cat-grid/index.html',
      storageKey: 'cat-grid-game:v1',
      cover: './assets/game-covers/cat-grid.webp',
      levelCount: catGridLevelCount,
      offline: true,
      accent: '#ff8e68',
      offlineAssets: Object.freeze([
        './games/cat-grid/index.html',
        './tutorials/cat-grid/index.html',
        './games/cat-grid/tutorial.webm',
        './styles.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './js/packs.js',
        './js/core.js',
        './js/levels.js',
        './js/app.js',
        './games/cat-grid/assets/icons/cat-tricolor.webp',
        './games/cat-grid/assets/icons/cat-orange.webp',
        './games/cat-grid/assets/icons/cat-gray.webp',
        './games/cat-grid/assets/icons/paw.webp',
        './games/cat-grid/assets/icons/fish.webp',
        './games/cat-grid/assets/icons/yarn.webp',
        './games/cat-grid/assets/icons/undo.webp',
        './games/cat-grid/assets/icons/replay.webp',
        './games/cat-grid/assets/icons/grid.webp',
        './games/cat-grid/assets/icons/gear.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/clock.webp',
        './games/cat-grid/assets/icons/book.webp',
        './games/cat-grid/assets/icons/close.webp',
        './games/cat-grid/assets/icons/chevron.webp',
        './games/cat-grid/assets/icons/star.webp',
        './games/cat-grid/assets/icons/lock.webp',
        './assets/game-covers/cat-grid.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-color-connect',
      title: '貓咪彩色連線',
      eyebrow: '路線益智 · 單人',
      description: '連接相同貓咪，讓繽紛路線填滿每一格',
      href: './games/cat-color-connect/index.html',
      tutorialHref: './tutorials/cat-color-connect/index.html',
      storageKey: 'cat-color-connect:v1',
      cover: './assets/game-covers/cat-color-connect.webp',
      levelCount: 100,
      offline: true,
      accent: '#118a83',
      offlineAssets: Object.freeze([
        './games/cat-color-connect/index.html',
        './tutorials/cat-color-connect/index.html',
        './games/cat-color-connect/tutorial.webm',
        './games/cat-color-connect/styles.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-color-connect/js/config.js',
        './games/cat-color-connect/js/core.js',
        './games/cat-color-connect/js/storage.js',
        './games/cat-color-connect/js/renderer.js',
        './games/cat-color-connect/js/app.js',
        './games/cat-color-connect/js/levels-6x6.js',
        './games/cat-color-connect/js/levels-8x8.js',
        './games/cat-color-connect/js/levels-10x10.js',
        './games/cat-color-connect/js/levels-6x8.js',
        './games/cat-color-connect/js/levels-6x10.js',
        './games/cat-color-connect/js/levels-8x10.js',
        './games/cat-color-connect/js/levels.js',
        './games/cat-color-connect/assets/icons/tuxedo.webp',
        './games/cat-color-connect/assets/icons/siamese.webp',
        './games/cat-color-connect/assets/icons/brown-tabby.webp',
        './games/cat-color-connect/assets/icons/white-black.webp',
        './games/cat-color-connect/assets/icons/tortoiseshell.webp',
        './games/cat-color-connect/assets/icons/fold.webp',
        './games/cat-color-connect/assets/icons/blue-gray.webp',
        './games/cat-color-connect/assets/icons/eraser.webp',
        './games/cat-grid/assets/icons/cat-tricolor.webp',
        './games/cat-grid/assets/icons/cat-orange.webp',
        './games/cat-grid/assets/icons/cat-gray.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/gear.webp',
        './games/cat-grid/assets/icons/replay.webp',
        './games/cat-grid/assets/icons/undo.webp',
        './games/cat-grid/assets/icons/fish.webp',
        './games/cat-grid/assets/icons/lock.webp',
        './games/cat-grid/assets/icons/star.webp',
        './games/cat-grid/assets/icons/close.webp',
        './games/cat-grid/assets/icons/chevron.webp',
        './assets/game-covers/cat-color-connect.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-word-solitaire',
      title: '喵語分類接龍',
      eyebrow: '分類接龍 · 單人',
      description: '翻開階梯牌堆，把提示牌送回正確的貓咪分類',
      href: './games/cat-word-solitaire/index.html',
      tutorialHref: './tutorials/cat-word-solitaire/index.html',
      storageKey: 'cat-word-solitaire:v2',
      cover: './assets/game-covers/cat-word-solitaire.webp',
      levelCount: 100,
      offline: true,
      accent: '#dcae56',
      offlineAssets: Object.freeze([
        './games/cat-word-solitaire/index.html',
        './games/cat-word-solitaire/review.html',
        './tutorials/cat-word-solitaire/index.html',
        './games/cat-word-solitaire/tutorial.webm',
        './games/cat-word-solitaire/css/app.css',
        './games/cat-word-solitaire/css/review.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-word-solitaire/js/config.js',
        './games/cat-word-solitaire/js/core.js',
        './games/cat-word-solitaire/js/solver.js',
        './games/cat-word-solitaire/js/storage.js',
        './games/cat-word-solitaire/js/motion.js',
        './games/cat-word-solitaire/js/renderer.js',
        './games/cat-word-solitaire/js/app.js',
        './games/cat-word-solitaire/js/review.js',
        './games/cat-word-solitaire/js/data/levels-001-020.js',
        './games/cat-word-solitaire/js/data/levels-021-040.js',
        './games/cat-word-solitaire/js/data/levels-041-060.js',
        './games/cat-word-solitaire/js/data/levels-061-080.js',
        './games/cat-word-solitaire/js/data/levels-081-100.js',
        './games/cat-word-solitaire/js/data/levels-index.js',
        './assets/game-covers/cat-word-solitaire.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-milk-pipes',
      title: '貓咪鮮奶管線',
      eyebrow: '旋轉管線 · 單人',
      description: '轉動管線，把鮮奶送到每一只貓咪碗',
      href: './games/cat-milk-pipes/index.html',
      tutorialHref: './tutorials/cat-milk-pipes/index.html',
      storageKey: 'cat-milk-pipes:v1',
      cover: './assets/game-covers/cat-milk-pipes.webp',
      levelCount: 100,
      offline: true,
      accent: '#4d91a8',
      offlineAssets: Object.freeze([
        './games/cat-milk-pipes/index.html',
        './games/cat-milk-pipes/review.html',
        './tutorials/cat-milk-pipes/index.html',
        './games/cat-milk-pipes/tutorial.webm',
        './games/cat-milk-pipes/css/app.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-milk-pipes/js/config.js',
        './games/cat-milk-pipes/js/core.js',
        './games/cat-milk-pipes/js/solver.js',
        './games/cat-milk-pipes/js/storage.js',
        './games/cat-milk-pipes/js/renderer.js',
        './games/cat-milk-pipes/js/app.js',
        './games/cat-milk-pipes/js/review.js',
        './games/cat-milk-pipes/js/data/levels-001-020.js',
        './games/cat-milk-pipes/js/data/levels-021-040.js',
        './games/cat-milk-pipes/js/data/levels-041-060.js',
        './games/cat-milk-pipes/js/data/levels-061-080.js',
        './games/cat-milk-pipes/js/data/levels-081-100.js',
        './games/cat-milk-pipes/js/data/levels-index.js',
        './games/cat-milk-pipes/assets/icons/milk-source.webp',
        './games/cat-milk-pipes/assets/icons/bowl-tricolor.webp',
        './games/cat-milk-pipes/assets/icons/bowl-orange.webp',
        './games/cat-milk-pipes/assets/icons/bowl-gray.webp',
        './games/cat-milk-pipes/assets/icons/bowl-siamese.webp',
        './games/cat-milk-pipes/assets/icons/zoom.webp',
        './games/cat-grid/assets/icons/cat-tricolor.webp',
        './games/cat-grid/assets/icons/gear.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/star.webp',
        './games/cat-grid/assets/icons/fish.webp',
        './games/cat-grid/assets/icons/undo.webp',
        './games/cat-grid/assets/icons/replay.webp',
        './games/cat-grid/assets/icons/close.webp',
        './games/cat-grid/assets/icons/lock.webp',
        './assets/game-covers/cat-milk-pipes.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-storage-master',
      title: '貓咪收納大師',
      eyebrow: '空間拼圖 · 單人',
      description: '旋轉與翻面貓咪用品，把每件物品完整收進木箱',
      href: './games/cat-storage-master/index.html',
      tutorialHref: './tutorials/cat-storage-master/index.html',
      storageKey: 'cat-storage-master:v1',
      cover: './assets/game-covers/cat-storage-master.webp',
      levelCount: 100,
      offline: true,
      accent: '#d59059',
      offlineAssets: Object.freeze([
        './games/cat-storage-master/index.html',
        './games/cat-storage-master/review.html',
        './tutorials/cat-storage-master/index.html',
        './games/cat-storage-master/tutorial.webm',
        './games/cat-storage-master/css/app.css',
        './games/cat-storage-master/css/review.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-storage-master/js/config.js',
        './games/cat-storage-master/js/core.js',
        './games/cat-storage-master/js/solver.js',
        './games/cat-storage-master/js/storage.js',
        './games/cat-storage-master/js/renderer.js',
        './games/cat-storage-master/js/app.js',
        './games/cat-storage-master/js/review.js',
        './games/cat-storage-master/js/data/levels-001-020.js',
        './games/cat-storage-master/js/data/levels-021-040.js',
        './games/cat-storage-master/js/data/levels-041-060.js',
        './games/cat-storage-master/js/data/levels-061-080.js',
        './games/cat-storage-master/js/data/levels-081-100.js',
        './games/cat-storage-master/js/data/levels-index.js',
        './games/cat-storage-master/assets/icons/dried-fish.webp',
        './games/cat-storage-master/assets/icons/cat-can.webp',
        './games/cat-storage-master/assets/icons/yarn.webp',
        './games/cat-storage-master/assets/icons/milk.webp',
        './games/cat-storage-master/assets/icons/paw-cookie.webp',
        './games/cat-storage-master/assets/icons/scratcher.webp',
        './games/cat-storage-master/assets/icons/sleep-mat.webp',
        './games/cat-storage-master/assets/icons/fish-toy.webp',
        './games/cat-storage-master/assets/icons/cardboard.webp',
        './games/cat-storage-master/assets/icons/grass-mat.webp',
        './games/cat-storage-master/assets/icons/teaser.webp',
        './games/cat-storage-master/assets/icons/cat-pillow.webp',
        './games/cat-storage-master/assets/icons/rotate.webp',
        './games/cat-storage-master/assets/icons/flip.webp',
        './games/cat-storage-master/assets/icons/replay.webp',
        './games/cat-storage-master/assets/icons/zoom.webp',
        './games/cat-storage-master/assets/icons/mascot.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/gear.webp',
        './games/cat-grid/assets/icons/fish.webp',
        './games/cat-grid/assets/icons/undo.webp',
        './games/cat-grid/assets/icons/paw.webp',
        './games/cat-grid/assets/icons/star.webp',
        './games/cat-grid/assets/icons/clock.webp',
        './assets/game-covers/cat-storage-master.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-triple-match',
      title: '貓咪三層配對',
      eyebrow: '三消配對 · 單人',
      description: '挑出沒有被遮住的卡牌，集滿三張相同圖案',
      href: './games/cat-triple-match/index.html',
      tutorialHref: './tutorials/cat-triple-match/index.html',
      storageKey: 'cat-triple-match:v1',
      cover: './assets/game-covers/cat-triple-match.webp',
      levelCount: tripleConfig.totalLevels,
      offline: true,
      accent: '#bd7441',
      offlineAssets: Object.freeze([
        './games/cat-triple-match/index.html',
        './games/cat-triple-match/review.html',
        './tutorials/cat-triple-match/index.html',
        './games/cat-triple-match/tutorial.webm',
        './games/cat-triple-match/css/app.css',
        './games/cat-triple-match/css/review.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-triple-match/js/config.js',
        './games/cat-triple-match/js/icons.js',
        './games/cat-triple-match/js/core.js',
        './games/cat-triple-match/js/solver.js',
        './games/cat-triple-match/js/storage.js',
        './games/cat-triple-match/js/renderer.js',
        './games/cat-triple-match/js/app.js',
        './games/cat-triple-match/js/review.js',
        './games/cat-triple-match/js/levels-loader.js',
        ...tripleLevelAssets,
        './games/cat-triple-match/js/data/levels-index.js',
        './games/cat-triple-match/assets/icons/fishbone.webp',
        './games/cat-triple-match/assets/icons/milk.webp',
        './games/cat-triple-match/assets/icons/yarn.webp',
        './games/cat-triple-match/assets/icons/can.webp',
        './games/cat-triple-match/assets/icons/paw.webp',
        './games/cat-triple-match/assets/icons/box.webp',
        './games/cat-triple-match/assets/icons/mouse.webp',
        './games/cat-triple-match/assets/icons/bell.webp',
        './games/cat-triple-match/assets/icons/fish.webp',
        './games/cat-triple-match/assets/icons/scratcher.webp',
        './games/cat-triple-match/assets/icons/cushion.webp',
        './games/cat-triple-match/assets/icons/blue-cushion.webp',
        './games/cat-triple-match/assets/icons/salmon.webp',
        './games/cat-triple-match/assets/icons/grass.webp',
        './games/cat-triple-match/assets/icons/bowl.webp',
        './games/cat-triple-match/assets/icons/feather.webp',
        './games/cat-triple-match/assets/icons/shuffle.webp',
        './games/cat-grid/assets/icons/cat-tricolor.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/star.webp',
        './games/cat-grid/assets/icons/gear.webp',
        './games/cat-grid/assets/icons/paw.webp',
        './games/cat-grid/assets/icons/clock.webp',
        './games/cat-grid/assets/icons/fish.webp',
        './games/cat-grid/assets/icons/undo.webp',
        './games/cat-grid/assets/icons/replay.webp',
        './games/cat-grid/assets/icons/lock.webp',
        './assets/game-covers/cat-triple-match.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-courier',
      title: '貓咪快遞員',
      eyebrow: '路線規劃 · 單人',
      description: '依照順序畫出不回頭的道路，把物品送到每個貓咪家',
      href: './games/cat-courier/index.html',
      tutorialHref: './tutorials/cat-courier/index.html',
      storageKey: 'cat-courier:v1',
      cover: './assets/game-covers/cat-courier.webp',
      levelCount: 100,
      offline: true,
      accent: '#d8893f',
      offlineAssets: Object.freeze([
        './games/cat-courier/index.html',
        './games/cat-courier/review.html',
        './tutorials/cat-courier/index.html',
        './games/cat-courier/tutorial.webm',
        './games/cat-courier/css/app.css',
        './games/cat-courier/css/review.css',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './games/cat-courier/js/config.js',
        './games/cat-courier/js/icons.js',
        './games/cat-courier/js/core.js',
        './games/cat-courier/js/solver.js',
        './games/cat-courier/js/storage.js',
        './games/cat-courier/js/renderer.js',
        './games/cat-courier/js/app.js',
        './games/cat-courier/js/review.js',
        './games/cat-courier/js/data/levels-001-020.js',
        './games/cat-courier/js/data/levels-021-040.js',
        './games/cat-courier/js/data/levels-041-060.js',
        './games/cat-courier/js/data/levels-061-080.js',
        './games/cat-courier/js/data/levels-081-100.js',
        './games/cat-courier/js/data/levels-index.js',
        './games/cat-courier/assets/icons/courier.webp',
        './games/cat-courier/assets/icons/milk.webp',
        './games/cat-courier/assets/icons/dried-fish.webp',
        './games/cat-courier/assets/icons/parcel.webp',
        './games/cat-courier/assets/icons/cat-food.webp',
        './games/cat-courier/assets/icons/yarn.webp',
        './games/cat-courier/assets/icons/mouse.webp',
        './games/cat-courier/assets/icons/cat-grass.webp',
        './games/cat-courier/assets/icons/letter.webp',
        './games/cat-courier/assets/icons/flowers.webp',
        './games/cat-courier/assets/icons/paw-cookie.webp',
        './games/cat-courier/assets/icons/tree.webp',
        './games/cat-courier/assets/icons/crate.webp',
        './games/cat-courier/assets/icons/barrier.webp',
        './games/cat-courier/assets/icons/fence.webp',
        './games/cat-courier/assets/icons/water.webp',
        './games/cat-courier/assets/icons/bridge.webp',
        './games/cat-courier/assets/icons/hint.webp',
        './games/cat-courier/assets/icons/eraser.webp',
        './games/cat-courier/assets/icons/restart.webp',
        './games/cat-courier/assets/icons/depart.webp',
        './games/cat-courier/assets/icons/settings.webp',
        './games/cat-courier/assets/icons/star.webp',
        './games/cat-courier/assets/icons/fuel.webp',
        './games/cat-courier/assets/icons/map-pin.webp',
        './games/cat-grid/assets/icons/back.webp',
        './games/cat-grid/assets/icons/close.webp',
        './assets/game-covers/cat-courier.webp',
      ]),
    }),
    Object.freeze({
      id: 'cat-gomoku',
      title: '貓咪五子棋',
      eyebrow: '策略對弈・四種難度',
      description: '先預覽再確認落子，和貓咪 AI 在 15×15 木質棋盤上連成五子。',
      href: './games/cat-gomoku/index.html',
      tutorialHref: './tutorials/cat-gomoku/index.html',
      storageKey: 'cat-gomoku:v1',
      validateBackup: gomokuStorage.validateBackup,
      readBackup: gomokuStorage.load,
      auxiliaryStoragePrefixes: Object.freeze([
        'cat-gomoku:v1:settlement:',
        'cat-gomoku:v1:session:',
      ]),
      restoreEpochKey: 'cat-gomoku:v1:restore-epoch',
      storageLockName: 'cat-gomoku:v1:write',
      cover: './assets/game-covers/cat-gomoku.webp',
      levelCount: 0,
      metaLabel: '4 種難度',
      offline: true,
      accent: '#c76c42',
      offlineAssets: Object.freeze([
        './games/cat-gomoku/index.html',
        './games/cat-gomoku/css/app.css',
        './games/cat-gomoku/js/config.js',
        './games/cat-gomoku/js/core.js',
        './games/cat-gomoku/js/ai.js',
        './games/cat-gomoku/js/storage.js',
        './games/cat-gomoku/js/renderer.js',
        './games/cat-gomoku/js/app.js',
        './assets/game-covers/cat-gomoku.webp',
        './games/cat-gomoku/assets/victory.webp',
        './games/cat-gomoku/assets/defeat.webp',
        './games/cat-gomoku/tutorial.webm',
        './tutorials/cat-gomoku/index.html',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
      ]),
    }),
    Object.freeze({
      id: 'cat-zhuyin-treasure',
      title: '貓咪注音尋寶隊',
      eyebrow: '注音學習 · 單人',
      description: '500 題隨機注音練習，每五題完成一組並收集貓咪裝飾',
      href: './games/cat-zhuyin-treasure/index.html',
      tutorialHref: './tutorials/cat-zhuyin-treasure/index.html',
      storageKey: zhuyinConfig.STORAGE_KEY,
      legacyStorageKeys: zhuyinConfig.LEGACY_STORAGE_KEYS,
      validateBackup: validateZhuyinBackup,
      validateBackupForStorageKey: validateZhuyinBackupForStorageKey,
      migrateBackupData: migrateZhuyinBackupData,
      cover: './assets/game-covers/cat-zhuyin-treasure.webp',
      levelCount: zhuyinConfig.TOTAL_LEVELS,
      offline: true,
      accent: '#f4776f',
      offlineAssets: Object.freeze([
        './games/cat-zhuyin-treasure/index.html',
        './games/cat-zhuyin-treasure/styles.css',
        './games/cat-zhuyin-treasure/js/config.js',
        './games/cat-zhuyin-treasure/js/data/levels-001-100.js',
        './games/cat-zhuyin-treasure/js/data/levels-101-200.js',
        './games/cat-zhuyin-treasure/js/data/levels-201-300.js',
        './games/cat-zhuyin-treasure/js/data/levels-301-400.js',
        './games/cat-zhuyin-treasure/js/data/levels-401-500.js',
        './games/cat-zhuyin-treasure/js/levels.js',
        './games/cat-zhuyin-treasure/js/core.js',
        './games/cat-zhuyin-treasure/js/app.js',
        './games/cat-zhuyin-treasure/tutorial.webm',
        './games/cat-zhuyin-treasure/assets/mascot/cat-idle.webp',
        './games/cat-zhuyin-treasure/assets/mascot/cat-happy.webp',
        './games/cat-zhuyin-treasure/assets/mascot/cat-encourage.webp',
        ...zhuyinConfig.CAT_STYLES.slice(1).flatMap((style) => Object.values(style.assets)
          .map((asset) => `./games/cat-zhuyin-treasure/${asset.replace(/^\.\//, '')}`)),
        './games/cat-zhuyin-treasure/assets/accessories/accessories-sprite.png',
        './tutorials/cat-zhuyin-treasure/index.html',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './assets/game-covers/cat-zhuyin-treasure.webp',
        ...zhuyinQuestionAssets,
      ]),
    }),
    Object.freeze({
      id: 'abc-sound-adventure',
      title: 'ABC 發音小冒險',
      eyebrow: '英文字母 · 單人',
      description: '每輪隨機練習 A～Z，看圖片、聽單字並找出正確字母',
      href: './games/abc-sound/index.html',
      tutorialHref: './tutorials/abc-sound/index.html',
      storageKey: 'abc-sound-adventure:v2',
      legacyStorageKeys: Object.freeze(['abc-sound-adventure:v1']),
      validateBackup: validateAbcBackup,
      validateBackupForStorageKey(storageKey, data) {
        return storageKey === 'abc-sound-adventure:v2' ? data?.version === 2 : data?.version === 1;
      },
      migrateBackupData(storageKey, data) {
        if (storageKey === 'abc-sound-adventure:v2' && data.version === 2) return data;
        if (storageKey !== 'abc-sound-adventure:v1' || !validateAbcBackup(data)) throw new TypeError('舊版英文進度格式無效');
        const run = data.currentRunCompletedLetters;
        const remaining = randomSequence.shuffle(
          alphabetLetters.filter((letter) => !run.includes(letter)),
        );
        const letterDeck = run.length === 26 ? [...run] : [...run, ...remaining];
        return {
          ...data,
          version: 2,
          currentLetter: run.length === 26 ? null : letterDeck[run.length],
          letterDeck,
          deckIndex: run.length,
          pendingMilestone: data.pendingMilestone ? {
            letters: run.slice(run.length - (run.length === 26 ? 6 : 5)),
            learnedCount: run.length,
          } : null,
        };
      },
      cover: './assets/game-covers/abc-sound-adventure.webp',
      levelCount: 26,
      offline: true,
      accent: '#f4776f',
      offlineAssets: Object.freeze([
        './games/abc-sound/index.html',
        './games/abc-sound/css/app.css',
        './games/abc-sound/js/levels.js',
        './games/abc-sound/js/core.js',
        './games/abc-sound/js/storage.js',
        './games/abc-sound/js/speech.js',
        './games/abc-sound/js/renderer.js',
        './games/abc-sound/js/app.js',
        './games/abc-sound/tutorial.webm',
        './games/cat-zhuyin-treasure/assets/mascot/cat-idle.webp',
        './games/cat-zhuyin-treasure/assets/mascot/cat-happy.webp',
        './games/cat-zhuyin-treasure/assets/mascot/cat-encourage.webp',
        './tutorials/abc-sound/index.html',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './assets/game-covers/abc-sound-adventure.webp',
        ...abcWordAssets,
      ]),
    }),
    Object.freeze({
      id: 'math-adventure',
      title: '一年級數學冒險',
      eyebrow: '一年級數學 · 單人',
      description: '跟小兔子老師完成 200 題數數、比較、加減法與整點挑戰',
      href: './games/math-adventure/index.html',
      tutorialHref: './tutorials/math-adventure/index.html',
      storageKey: 'math-adventure:v2',
      legacyStorageKeys: Object.freeze(['math-adventure:v1']),
      validateBackup: validateMathBackup,
      validateBackupForStorageKey(storageKey, data) {
        return storageKey === 'math-adventure:v2' ? data?.version === 2 : data?.version === 1;
      },
      migrateBackupData(storageKey, data) {
        if (storageKey === 'math-adventure:v2' && data.version === 2) return data;
        if (storageKey !== 'math-adventure:v1' || !validateMathBackup(data)) throw new TypeError('舊版數學進度格式無效');
        const allIds = Array.from({ length: 200 }, (_, index) => String(index + 1).padStart(3, '0'));
        const completed = new Set(data.completedQuestionIds);
        const adventureDeck = data.completedQuestionIds.length >= 200
          ? randomSequence.shuffle(allIds)
          : [
            ...data.completedQuestionIds,
            ...randomSequence.shuffle(allIds.filter((id) => !completed.has(id))),
          ];
        const adventureIndex = data.completedQuestionIds.length >= 200
          ? 0
          : data.completedQuestionIds.length;
        return {
          ...data,
          version: 2,
          currentQuestionId: adventureDeck[adventureIndex],
          adventureDeck,
          adventureIndex,
          adventureAnswerSeed: Math.floor(Math.random() * 0x100000000) >>> 0,
        };
      },
      cover: './assets/game-covers/math-adventure.webp',
      levelCount: 200,
      offline: true,
      accent: '#199fdf',
      offlineAssets: Object.freeze([
        './games/math-adventure/index.html',
        './games/math-adventure/css/app.css',
        './games/math-adventure/css/visual-extras.css',
        './games/math-adventure/js/questions.js',
        './games/math-adventure/js/core.js',
        './games/math-adventure/js/storage.js',
        './games/math-adventure/js/visual.js',
        './games/math-adventure/js/speech.js',
        './games/math-adventure/js/app.js',
        './games/math-adventure/assets/backgrounds/classroom.webp',
        './games/math-adventure/assets/mascot/bunny-idle.webp',
        './games/math-adventure/assets/mascot/bunny-happy.webp',
        './games/math-adventure/assets/mascot/bunny-encourage.webp',
        './games/math-adventure/assets/icons/star.webp',
        './games/math-adventure/assets/objects/apple.webp',
        './games/math-adventure/assets/objects/pencil.webp',
        './games/math-adventure/assets/objects/ball.webp',
        './games/math-adventure/assets/objects/cat.webp',
        './games/math-adventure/assets/objects/dog.webp',
        './games/math-adventure/assets/objects/blocks.webp',
        './games/math-adventure/assets/objects/gift.webp',
        './games/math-adventure/assets/objects/can.webp',
        './games/math-adventure/assets/objects/sphere.webp',
        './games/math-adventure/assets/rewards/star-badge.webp',
        './games/math-adventure/assets/rewards/unit-badge.webp',
        './games/math-adventure/assets/rewards/trophy.webp',
        './tutorials/math-adventure/index.html',
        './assets/tutorials/tutorial.css',
        './js/tutorial-page.js',
        './assets/game-covers/math-adventure.webp',
      ]),
    }),
  ]);

  function normalizeLocalAssetPath(value) {
    if (
      typeof value !== 'string' ||
      !value.startsWith('./') ||
      /^(?:https?:)?\/\//i.test(value) ||
      /[\\?#:]/.test(value)
    ) {
      return null;
    }

    const segments = value.slice(2).split('/');
    if (
      segments.length === 0 ||
      segments.some(
        (segment) => segment === '' || segment === '.' || segment === '..',
      )
    ) {
      return null;
    }

    return segments.join('/');
  }

  function isLocalRelativePath(value) {
    return normalizeLocalAssetPath(value) !== null;
  }

  function validateGameCatalog(catalog) {
    const errors = [];
    const ids = new Set();
    const storageKeys = new Set();

    if (!Array.isArray(catalog)) {
      return ['catalog 必須是陣列'];
    }

    for (const [index, game] of catalog.entries()) {
      const label = game?.id || `第 ${index + 1} 筆`;
      if (!game || typeof game !== 'object') {
        errors.push(`${label} 必須是物件`);
        continue;
      }

      if (typeof game.id !== 'string' || !/^[a-z0-9-]+$/.test(game.id)) {
        errors.push(`${label} 的 id 格式無效`);
      } else if (ids.has(game.id)) {
        errors.push(`${label} 的 id 重複`);
      } else {
        ids.add(game.id);
      }

      for (const field of ['title', 'eyebrow', 'description']) {
        if (typeof game[field] !== 'string' || game[field].trim() === '') {
          errors.push(`${label} 缺少 ${field}`);
        }
      }

      if (
        typeof game.storageKey !== 'string' ||
        !/^[a-z0-9-]+:v[1-9]\d*$/.test(game.storageKey)
      ) {
        errors.push(`${label} 的 storageKey 格式無效`);
      } else if (storageKeys.has(game.storageKey)) {
        errors.push(`${label} 的 storageKey 重複`);
      } else {
        storageKeys.add(game.storageKey);
      }

      if (game.legacyStorageKeys !== undefined) {
        if (!Array.isArray(game.legacyStorageKeys)) {
          errors.push(`${label} 的 legacyStorageKeys 必須是陣列`);
        } else {
          for (const legacyKey of game.legacyStorageKeys) {
            if (typeof legacyKey !== 'string'
              || !/^[a-z0-9-]+:v[1-9]\d*$/.test(legacyKey)
              || legacyKey === game.storageKey
              || storageKeys.has(legacyKey)) {
              errors.push(`${label} 的 legacyStorageKeys 格式無效或重複`);
            } else {
              storageKeys.add(legacyKey);
            }
          }
        }
      }

      for (const field of ['href', 'tutorialHref', 'cover']) {
        if (!isLocalRelativePath(game[field])) {
          errors.push(`${label} 的 ${field} 必須是本機相對路徑`);
        }
      }

      if (!Number.isInteger(game.levelCount) || game.levelCount < 0) {
        errors.push(`${label} 的 levelCount 必須是非負整數`);
      }

      if (!Array.isArray(game.offlineAssets)) {
        errors.push(`${label} 缺少 offlineAssets`);
      } else {
        for (const asset of game.offlineAssets) {
          if (!isLocalRelativePath(asset)) {
            errors.push(`${label} 的 offlineAssets 必須是本機相對路徑`);
          }
        }
      }
    }

    return errors;
  }

  return {
    CAT_GAME_CATALOG,
    normalizeLocalAssetPath,
    validateGameCatalog,
  };
});
