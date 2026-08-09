(function initializeZhuyinCore(root, factory) {
  'use strict';

  const commonJs = typeof module === 'object' && module.exports;
  const config = commonJs ? require('./config.js') : root.CAT_ZHUYIN_CONFIG;
  const api = factory(config);
  if (commonJs) {
    module.exports = api;
  } else {
    root.CatZhuyinCore = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createCore(config) {
  'use strict';

  if (!config || config.TOTAL_LEVELS !== 500
    || !Array.isArray(config.ACCESSORIES)
    || !Array.isArray(config.CAT_STYLES)) {
    throw new Error('注音遊戲設定載入失敗');
  }

  const { ACCESSORIES, CAT_STYLES, TOTAL_LEVELS } = config;
  const MILESTONE_ORDER = Object.freeze({ reward: 0, cat: 1, chapter: 2, complete: 3 });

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

  function createInitialProgress() {
    return {
      version: 2,
      currentLevelId: 1,
      completedLevelIds: [],
      totalFish: 0,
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

  function deriveCompletedLevelIds(source) {
    const numericIds = new Set(
      Array.isArray(source.completedLevelIds)
        ? source.completedLevelIds.filter(
          (id) => Number.isInteger(id) && id >= 1 && id <= TOTAL_LEVELS,
        )
        : [],
    );
    const completedLevelIds = [];
    for (let id = 1; id <= TOTAL_LEVELS && numericIds.has(id); id += 1) {
      completedLevelIds.push(id);
    }
    return completedLevelIds;
  }

  function sanitizeProgress(input) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const completedLevelIds = deriveCompletedLevelIds(source);
    const totalFish = completedLevelIds.length;
    const unlockedAccessories = ACCESSORIES
      .slice(0, Math.min(ACCESSORIES.length, Math.floor(totalFish / 5)))
      .map((item) => item.id);
    const unlockedCatStyles = CAT_STYLES
      .filter((style) => style.unlockLevel <= totalFish)
      .map((style) => style.id);
    const levelStars = {};
    const sourceStars = source.levelStars && typeof source.levelStars === 'object'
      && !Array.isArray(source.levelStars) ? source.levelStars : {};
    for (const id of completedLevelIds) {
      const value = Number(sourceStars[String(id)]);
      levelStars[String(id)] = Number.isInteger(value) ? Math.max(1, Math.min(3, value)) : 1;
    }

    const validMilestones = Array.isArray(source.pendingMilestones)
      ? source.pendingMilestones.flatMap((item) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return [];
        if (item.type === 'reward') {
          const accessory = ACCESSORIES[(totalFish / 5) - 1];
          return totalFish <= 100
            && totalFish % 5 === 0
            && item.fish === totalFish
            && accessory
            && item.accessoryId === accessory.id
            ? [{ type: 'reward', accessoryId: accessory.id, fish: totalFish }]
            : [];
        }
        if (item.type === 'cat') {
          const style = CAT_STYLES.find((candidate) => candidate.unlockLevel === totalFish);
          return totalFish > 0
            && totalFish % 100 === 0
            && style
            && item.catStyleId === style.id
            ? [{ type: 'cat', catStyleId: style.id, level: totalFish }]
            : [];
        }
        if (item.type === 'chapter') {
          const chapter = totalFish / 10;
          if (!Number.isInteger(chapter) || item.chapter !== chapter) return [];
          const start = totalFish - 9;
          const stars = Array.from(
            { length: 10 },
            (_, offset) => levelStars[String(start + offset)] || 1,
          ).reduce((sum, value) => sum + value, 0);
          return item.stars === stars ? [{ type: 'chapter', chapter, stars }] : [];
        }
        return item.type === 'complete' && totalFish === TOTAL_LEVELS
          ? [{ type: 'complete' }]
          : [];
      })
      : [];
    const pendingMilestones = [...new Map(
      validMilestones.map((item) => [item.type, item]),
    ).values()].sort((left, right) => MILESTONE_ORDER[left.type] - MILESTONE_ORDER[right.type]);

    return {
      version: 2,
      currentLevelId: totalFish >= TOTAL_LEVELS ? TOTAL_LEVELS : totalFish + 1,
      completedLevelIds,
      totalFish,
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

  function loadStoredProgress(storage) {
    let currentRaw = null;
    try {
      currentRaw = storage.getItem(config.STORAGE_KEY);
      if (currentRaw !== null) {
        const current = JSON.parse(currentRaw);
        if (!current || typeof current !== 'object' || Array.isArray(current) || current.version !== 2) {
          throw new TypeError('invalid v2 progress');
        }
        return sanitizeProgress(current);
      }
    } catch {
      // A malformed v2 must not hide the retained v1 progress.
    }

    try {
      const legacyRaw = storage.getItem(config.LEGACY_STORAGE_KEY);
      if (legacyRaw === null) return createInitialProgress();
      const migrated = sanitizeProgress(JSON.parse(legacyRaw));
      try {
        storage.setItem(config.STORAGE_KEY, JSON.stringify(migrated));
      } catch {
        // Keep playing with the migrated in-memory value when storage is unavailable.
      }
      return migrated;
    } catch {
      return createInitialProgress();
    }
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
      if (level.id !== index + 1 || ids.has(level.id)) {
        errors.push(`第 ${index + 1} 關 ID 必須唯一且連續`);
      }
      ids.add(level.id);
      if (!level.word || !level.zhuyin || !level.distractorZhuyin
        || !level.learningFocus || !level.category || level.speechText !== level.word) {
        errors.push(`第 ${index + 1} 關缺少必要欄位`);
      }
      if (level.chapter !== Math.ceil((index + 1) / 10)) {
        errors.push(`第 ${index + 1} 關章節編號錯誤`);
      }
      if (level.zhuyin === level.distractorZhuyin) {
        errors.push(`第 ${index + 1} 關正解與干擾答案不可相同`);
      }
      if (level.zhuyin && level.distractorZhuyin
        && phonemeDistance(level.zhuyin, level.distractorZhuyin) !== 1) {
        errors.push(`第 ${index + 1} 關干擾答案必須只改變一個主要音素`);
      }
      if (!level.visual || !['image', 'emoji'].includes(level.visual.type)
        || !level.visual.value || !level.visual.alt) {
        errors.push(`第 ${index + 1} 關缺少有效圖片或替代文字`);
      }

      if (index >= 100) {
        const expectedLength = index < 200 ? 1 : index < 400 ? 2 : 3;
        if ([...level.word].length !== expectedLength) {
          errors.push(`第 ${index + 1} 關詞長不符合分段規則`);
        }
        if (String(level.zhuyin).trim().split(/\s+/u).length !== expectedLength) {
          errors.push(`第 ${index + 1} 關注音音節數不符合詞長`);
        }
        if (originalWords.has(level.word) || addedWords.has(level.word)) {
          errors.push(`第 ${index + 1} 關新增詞彙重複`);
        }
        addedWords.add(level.word);
        const expectedImage = `./assets/questions/level-${level.id}.webp`;
        if (level.visual?.type !== 'image'
          || level.visual?.value !== expectedImage
          || typeof level.visual?.alt !== 'string'
          || !level.visual.alt.includes(level.word)
          || addedImages.has(level.visual?.value)) {
          errors.push(`第 ${index + 1} 關必須使用獨立本機圖片`);
        }
        if (level.visual?.value) addedImages.add(level.visual.value);
      }
    }
    if (addedWords.size !== 400) errors.push('新增題庫必須包含 400 個全新詞彙');
    if (addedImages.size !== 400) errors.push('新增題庫必須包含 400 張獨立圖片');
    return errors;
  }

  function completeLevel(input, levelId, wrongAttempts) {
    const progress = sanitizeProgress(input);
    if (!Number.isInteger(levelId)
      || levelId !== progress.currentLevelId
      || progress.completedLevelIds.includes(levelId)) {
      return { progress, addedMilestones: [] };
    }

    const stars = wrongAttempts <= 0 ? 3 : wrongAttempts === 1 ? 2 : 1;
    const completedLevelIds = [...progress.completedLevelIds, levelId];
    const totalFish = completedLevelIds.length;
    const levelStars = { ...progress.levelStars, [String(levelId)]: stars };
    const unlockedAccessories = [...progress.unlockedAccessories];
    const unlockedCatStyles = [...progress.unlockedCatStyles];
    const addedMilestones = [];

    if (totalFish <= 100 && totalFish % 5 === 0) {
      const accessory = ACCESSORIES[(totalFish / 5) - 1];
      if (accessory && !unlockedAccessories.includes(accessory.id)) {
        unlockedAccessories.push(accessory.id);
        addedMilestones.push({ type: 'reward', accessoryId: accessory.id, fish: totalFish });
      }
    }

    if (levelId % 100 === 0) {
      const style = CAT_STYLES.find((candidate) => candidate.unlockLevel === levelId);
      if (style && !unlockedCatStyles.includes(style.id)) {
        unlockedCatStyles.push(style.id);
        addedMilestones.push({ type: 'cat', catStyleId: style.id, level: levelId });
      }
    }

    if (levelId % 10 === 0) {
      const start = levelId - 9;
      const chapterStars = Array.from(
        { length: 10 },
        (_, offset) => levelStars[String(start + offset)] || 1,
      ).reduce((sum, value) => sum + value, 0);
      addedMilestones.push({ type: 'chapter', chapter: levelId / 10, stars: chapterStars });
    }

    if (levelId === TOTAL_LEVELS) {
      addedMilestones.push({ type: 'complete' });
    }

    return {
      progress: {
        ...progress,
        currentLevelId: levelId === TOTAL_LEVELS ? TOTAL_LEVELS : levelId + 1,
        completedLevelIds,
        totalFish,
        unlockedAccessories,
        unlockedCatStyles,
        levelStars,
        gameComplete: levelId === TOTAL_LEVELS,
        pendingMilestones: [...progress.pendingMilestones, ...addedMilestones],
      },
      addedMilestones,
    };
  }

  return Object.freeze({
    ACCESSORIES,
    CAT_STYLES,
    completeLevel,
    createInitialProgress,
    loadStoredProgress,
    phonemeDistance,
    sanitizeProgress,
    validateLevels,
  });
});
