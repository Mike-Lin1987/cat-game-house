(function initializeZhuyinCore(root, factory) {
  'use strict';

  const commonJs = typeof module === 'object' && module.exports;
  const config = commonJs ? require('./config.js') : root.CAT_ZHUYIN_CONFIG;
  const randomSequence = commonJs
    ? require('../../../js/random-sequence.js')
    : root.CatRandomSequence;
  const api = factory(config, randomSequence);
  if (commonJs) module.exports = api;
  else root.CatZhuyinCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createCore(config, RandomSequence) {
  'use strict';

  if (!config || config.TOTAL_LEVELS !== 500
    || !Array.isArray(config.ACCESSORIES)
    || !Array.isArray(config.CAT_STYLES)
    || !RandomSequence) {
    throw new Error('注音遊戲設定載入失敗');
  }

  const { ACCESSORIES, CAT_STYLES, TOTAL_LEVELS } = config;
  const ALL_LEVEL_IDS = Object.freeze(Array.from({ length: TOTAL_LEVELS }, (_, index) => index + 1));
  const MILESTONE_ORDER = Object.freeze({ reward: 0, group: 0, cat: 1, complete: 2 });

  function phonemeDistance(left, right) {
    const toneMarks = new Set(['ˊ', 'ˇ', 'ˋ', '˙']);
    const tokens = (value) => String(value).trim().split(/\s+/u).flatMap((syllable) => {
      const characters = [...syllable];
      const tone = toneMarks.has(characters.at(-1)) ? characters.pop() : 'ˉ';
      return [...characters, tone];
    });
    const leftTokens = tokens(left);
    const rightTokens = tokens(right);
    if (leftTokens.length !== rightTokens.length) return Number.POSITIVE_INFINITY;
    return leftTokens.reduce(
      (total, value, index) => total + (value === rightTokens[index] ? 0 : 1),
      0,
    );
  }

  function shuffle(values, options) {
    return RandomSequence.shuffle(values, options || {});
  }

  function orderedUniqueLevelIds(value) {
    const source = new Set(Array.isArray(value)
      ? value.filter((id) => Number.isInteger(id) && id >= 1 && id <= TOTAL_LEVELS)
      : []);
    return ALL_LEVEL_IDS.filter((id) => source.has(id));
  }

  function createMasteryDeck(completedLevelIds, options) {
    const completed = new Set(completedLevelIds);
    return [
      ...shuffle(completedLevelIds, options),
      ...shuffle(ALL_LEVEL_IDS.filter((id) => !completed.has(id)), options),
    ];
  }

  function isPermutation(value) {
    return Array.isArray(value)
      && value.length === TOTAL_LEVELS
      && value.every((id) => Number.isInteger(id) && id >= 1 && id <= TOTAL_LEVELS)
      && new Set(value).size === TOTAL_LEVELS;
  }

  function createInitialProgress(options = {}) {
    const questionDeck = shuffle(ALL_LEVEL_IDS, options);
    return {
      version: 3,
      currentLevelId: questionDeck[0],
      completedLevelIds: [],
      totalFish: 0,
      totalCorrectAnswers: 0,
      questionDeck,
      deckIndex: 0,
      unlockedAccessories: [],
      equippedAccessory: null,
      unlockedCatStyles: [CAT_STYLES[0].id],
      equippedCatStyle: CAT_STYLES[0].id,
      levelStars: {},
      soundEnabled: true,
      gameComplete: false,
      pendingMilestones: [],
    };
  }

  function sanitizeMilestones(source, context) {
    if (!Array.isArray(source.pendingMilestones)) return [];
    const { totalCorrectAnswers, totalFish, unlockedAccessories, levelStars } = context;
    const groupNumber = Math.floor(totalCorrectAnswers / 5);
    const valid = source.pendingMilestones.flatMap((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return [];
      if (item.type === 'reward') {
        return groupNumber >= 1
          && groupNumber <= ACCESSORIES.length
          && item.groupNumber === groupNumber
          && item.accessoryId === ACCESSORIES[groupNumber - 1].id
          && unlockedAccessories.includes(item.accessoryId)
          ? [{ type: 'reward', accessoryId: item.accessoryId, groupNumber }]
          : [];
      }
      if (item.type === 'group') {
        return groupNumber > ACCESSORIES.length
          && item.groupNumber === groupNumber
          && item.collectionComplete === true
          ? [{ type: 'group', groupNumber, collectionComplete: true }]
          : [];
      }
      if (item.type === 'cat') {
        const style = CAT_STYLES.find((candidate) => candidate.unlockLevel === totalFish);
        return style && item.catStyleId === style.id
          ? [{ type: 'cat', catStyleId: style.id, learnedCount: totalFish }]
          : [];
      }
      if (item.type === 'complete' && totalFish === TOTAL_LEVELS) return [{ type: 'complete' }];

      // v2 milestones are converted while loading; fixed chapter milestones are intentionally discarded.
      if (item.type === 'reward' && item.fish === totalFish) {
        const index = (item.fish / 5) - 1;
        return Number.isInteger(index) && ACCESSORIES[index]?.id === item.accessoryId
          ? [{ type: 'reward', accessoryId: item.accessoryId, groupNumber: index + 1 }]
          : [];
      }
      if (item.type === 'cat' && item.level === totalFish) {
        const style = CAT_STYLES.find((candidate) => candidate.id === item.catStyleId);
        return style?.unlockLevel === totalFish
          ? [{ type: 'cat', catStyleId: style.id, learnedCount: totalFish }]
          : [];
      }
      return [];
    });
    return [...new Map(valid.map((item) => [item.type, item])).values()]
      .sort((left, right) => MILESTONE_ORDER[left.type] - MILESTONE_ORDER[right.type]);
  }

  function sanitizeProgress(input, options = {}) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const completedLevelIds = orderedUniqueLevelIds(source.completedLevelIds);
    const completedSet = new Set(completedLevelIds);
    const totalFish = completedLevelIds.length;
    const totalCorrectAnswers = Number.isInteger(source.totalCorrectAnswers)
      ? Math.max(totalFish, Math.min(999999, source.totalCorrectAnswers))
      : totalFish;

    let questionDeck = isPermutation(source.questionDeck) ? [...source.questionDeck] : null;
    let deckIndex = Number.isInteger(source.deckIndex)
      ? Math.max(0, Math.min(TOTAL_LEVELS - 1, source.deckIndex))
      : 0;
    const masteryPrefixValid = totalFish === TOTAL_LEVELS || (questionDeck
      && deckIndex === totalFish
      && questionDeck.slice(0, deckIndex).every((id) => completedSet.has(id))
      && questionDeck.slice(deckIndex).every((id) => !completedSet.has(id)));
    if (!questionDeck || !masteryPrefixValid) {
      questionDeck = totalFish === TOTAL_LEVELS
        ? shuffle(ALL_LEVEL_IDS, options)
        : createMasteryDeck(completedLevelIds, options);
      deckIndex = totalFish === TOTAL_LEVELS ? 0 : totalFish;
    }

    const unlockedAccessories = ACCESSORIES
      .slice(0, Math.min(ACCESSORIES.length, Math.floor(totalCorrectAnswers / 5)))
      .map((item) => item.id);
    const unlockedCatStyles = CAT_STYLES
      .filter((style) => style.unlockLevel <= totalFish)
      .map((style) => style.id);
    const sourceStars = source.levelStars && typeof source.levelStars === 'object'
      && !Array.isArray(source.levelStars) ? source.levelStars : {};
    const levelStars = {};
    for (const id of completedLevelIds) {
      const value = Number(sourceStars[String(id)]);
      levelStars[String(id)] = Number.isInteger(value) ? Math.max(1, Math.min(3, value)) : 1;
    }
    const context = { totalCorrectAnswers, totalFish, unlockedAccessories, levelStars };
    const pendingMilestones = sanitizeMilestones(source, context);

    return {
      version: 3,
      currentLevelId: questionDeck[deckIndex],
      completedLevelIds,
      totalFish,
      totalCorrectAnswers,
      questionDeck,
      deckIndex,
      unlockedAccessories,
      equippedAccessory: unlockedAccessories.includes(source.equippedAccessory)
        ? source.equippedAccessory
        : null,
      unlockedCatStyles,
      equippedCatStyle: unlockedCatStyles.includes(source.equippedCatStyle)
        ? source.equippedCatStyle
        : CAT_STYLES[0].id,
      levelStars,
      soundEnabled: source.soundEnabled !== false,
      gameComplete: totalFish === TOTAL_LEVELS,
      pendingMilestones,
    };
  }

  function migrateLegacyProgress(source, options = {}) {
    const completedLevelIds = orderedUniqueLevelIds(source?.completedLevelIds);
    const totalFish = completedLevelIds.length;
    const pendingMilestones = Array.isArray(source?.pendingMilestones)
      ? source.pendingMilestones.flatMap((item) => {
        if (item?.type === 'reward' && item.fish === totalFish) {
          return [{ type: 'reward', accessoryId: item.accessoryId, groupNumber: totalFish / 5 }];
        }
        if (item?.type === 'cat' && item.level === totalFish) {
          return [{ type: 'cat', catStyleId: item.catStyleId, learnedCount: totalFish }];
        }
        return item?.type === 'complete' && totalFish === TOTAL_LEVELS ? [{ type: 'complete' }] : [];
      })
      : [];
    const questionDeck = totalFish === TOTAL_LEVELS
      ? shuffle(ALL_LEVEL_IDS, options)
      : createMasteryDeck(completedLevelIds, options);
    return sanitizeProgress({
      ...source,
      version: 3,
      completedLevelIds,
      totalCorrectAnswers: totalFish,
      questionDeck,
      deckIndex: totalFish === TOTAL_LEVELS ? 0 : totalFish,
      pendingMilestones,
    }, options);
  }

  function loadStoredProgress(storage, options = {}) {
    try {
      const raw = storage.getItem(config.STORAGE_KEY);
      if (raw !== null) {
        const current = JSON.parse(raw);
        if (current?.version !== 3) throw new TypeError('invalid v3 progress');
        return sanitizeProgress(current, options);
      }
    } catch {
      // A malformed current value must not hide a retained legacy value.
    }

    for (const key of config.LEGACY_STORAGE_KEYS || [config.LEGACY_STORAGE_KEY]) {
      try {
        const raw = storage.getItem(key);
        if (raw === null) continue;
        const legacy = JSON.parse(raw);
        if (!legacy || ![1, 2].includes(legacy.version)) continue;
        const migrated = migrateLegacyProgress(legacy, options);
        try { storage.setItem(config.STORAGE_KEY, JSON.stringify(migrated)); } catch { /* in-memory fallback */ }
        return migrated;
      } catch {
        // Continue to the next supported legacy key.
      }
    }
    return createInitialProgress(options);
  }

  function validateLevels(levels) {
    const errors = [];
    if (!Array.isArray(levels) || levels.length !== TOTAL_LEVELS) {
      return [`題庫必須剛好包含 ${TOTAL_LEVELS} 關`];
    }

    const ids = new Set();
    const addedWords = new Set();
    const originalWords = new Set(levels.slice(0, 100).map((level) => level?.word));
    const addedImages = new Set();
    for (const [index, level] of levels.entries()) {
      if (!level || typeof level !== 'object') {
        errors.push(`第 ${index + 1} 關資料無效`);
        continue;
      }
      if (level.id !== index + 1 || ids.has(level.id)) errors.push(`第 ${index + 1} 關 ID 必須唯一且連續`);
      ids.add(level.id);
      if (!level.word || !level.zhuyin || !level.distractorZhuyin
        || !level.learningFocus || !level.category || level.speechText !== level.word) {
        errors.push(`第 ${index + 1} 關缺少必要欄位`);
      }
      if (level.chapter !== Math.ceil((index + 1) / 10)) errors.push(`第 ${index + 1} 關章節編號錯誤`);
      if (level.zhuyin === level.distractorZhuyin) errors.push(`第 ${index + 1} 關正解與干擾答案不可相同`);
      if (level.zhuyin && level.distractorZhuyin
        && phonemeDistance(level.zhuyin, level.distractorZhuyin) !== 1) {
        errors.push(`第 ${index + 1} 關干擾答案必須只改變一個主要音素`);
      }
      if (!level.visual || !['image', 'emoji'].includes(level.visual.type)
        || !level.visual.value || !level.visual.alt) errors.push(`第 ${index + 1} 關缺少有效圖片或替代文字`);

      if (index >= 100) {
        const expectedLength = index < 200 ? 1 : index < 400 ? 2 : 3;
        if ([...level.word].length !== expectedLength) errors.push(`第 ${index + 1} 關詞長不符合分段規則`);
        if (String(level.zhuyin).trim().split(/\s+/u).length !== expectedLength) errors.push(`第 ${index + 1} 關注音音節數不符合詞長`);
        if (originalWords.has(level.word) || addedWords.has(level.word)) errors.push(`第 ${index + 1} 關新增詞彙重複`);
        addedWords.add(level.word);
        const expectedImage = `./assets/questions/level-${level.id}.webp`;
        if (level.visual?.type !== 'image'
          || level.visual?.value !== expectedImage
          || typeof level.visual?.alt !== 'string'
          || !level.visual.alt.includes(level.word)
          || addedImages.has(level.visual?.value)) errors.push(`第 ${index + 1} 關必須使用獨立本機圖片`);
        if (level.visual?.value) addedImages.add(level.visual.value);
      }
    }
    if (addedWords.size !== 400) errors.push('新增題庫必須包含 400 個全新詞彙');
    if (addedImages.size !== 400) errors.push('新增題庫必須包含 400 張獨立圖片');
    return errors;
  }

  function completeQuestion(input, levelId, wrongAttempts, options = {}) {
    const progress = sanitizeProgress(input, options);
    if (!Number.isInteger(levelId) || levelId !== progress.currentLevelId) {
      return { progress, addedMilestones: [] };
    }

    const wasNew = !progress.completedLevelIds.includes(levelId);
    const completedLevelIds = wasNew
      ? orderedUniqueLevelIds([...progress.completedLevelIds, levelId])
      : progress.completedLevelIds;
    const totalFish = completedLevelIds.length;
    const totalCorrectAnswers = progress.totalCorrectAnswers + 1;
    const stars = wrongAttempts <= 0 ? 3 : wrongAttempts === 1 ? 2 : 1;
    const previousStars = progress.levelStars[String(levelId)] || 0;
    const levelStars = {
      ...progress.levelStars,
      [String(levelId)]: Math.max(previousStars, stars),
    };
    const unlockedAccessories = [...progress.unlockedAccessories];
    const unlockedCatStyles = [...progress.unlockedCatStyles];
    const addedMilestones = [];

    if (totalCorrectAnswers % 5 === 0) {
      const groupNumber = totalCorrectAnswers / 5;
      const accessory = ACCESSORIES[groupNumber - 1];
      if (accessory && !unlockedAccessories.includes(accessory.id)) {
        unlockedAccessories.push(accessory.id);
        addedMilestones.push({ type: 'reward', accessoryId: accessory.id, groupNumber });
      } else {
        addedMilestones.push({ type: 'group', groupNumber, collectionComplete: true });
      }
    }

    if (wasNew) {
      const style = CAT_STYLES.find((candidate) => candidate.unlockLevel === totalFish);
      if (style && !unlockedCatStyles.includes(style.id)) {
        unlockedCatStyles.push(style.id);
        addedMilestones.push({ type: 'cat', catStyleId: style.id, learnedCount: totalFish });
      }
      if (totalFish === TOTAL_LEVELS) addedMilestones.push({ type: 'complete' });
    }

    let questionDeck = progress.questionDeck;
    let deckIndex = progress.deckIndex + 1;
    if (deckIndex >= questionDeck.length) {
      questionDeck = shuffle(ALL_LEVEL_IDS, options);
      deckIndex = 0;
    }

    return {
      progress: {
        ...progress,
        currentLevelId: questionDeck[deckIndex],
        completedLevelIds,
        totalFish,
        totalCorrectAnswers,
        questionDeck,
        deckIndex,
        unlockedAccessories,
        unlockedCatStyles,
        levelStars,
        gameComplete: totalFish === TOTAL_LEVELS,
        pendingMilestones: [...progress.pendingMilestones, ...addedMilestones],
      },
      addedMilestones,
    };
  }

  return Object.freeze({
    ACCESSORIES,
    CAT_STYLES,
    completeLevel: completeQuestion,
    completeQuestion,
    createInitialProgress,
    loadStoredProgress,
    migrateLegacyProgress,
    phonemeDistance,
    sanitizeProgress,
    validateLevels,
  });
});
