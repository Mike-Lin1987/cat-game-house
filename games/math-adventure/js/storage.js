(function (root, factory) {
  'use strict';

  const core = typeof module === 'object' && module.exports ? require('./core.js') : root.MathAdventureCore;
  const api = factory(core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Core) {
  'use strict';

  const STORAGE_KEY = 'math-adventure:v2';
  const LEGACY_STORAGE_KEY = 'math-adventure:v1';

  function loadProgress(storage, options = {}) {
    try {
      const raw = storage && storage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const current = JSON.parse(raw);
        if (current?.version !== 2) throw new TypeError('invalid v2 progress');
        return Core.sanitizeProgress(current, options);
      }
    } catch {
      // Continue to the retained v1 progress.
    }
    try {
      const raw = storage && storage.getItem(LEGACY_STORAGE_KEY);
      if (raw === null) return Core.createDefaultProgress(options);
      const legacy = JSON.parse(raw);
      if (legacy?.version !== 1) return Core.createDefaultProgress(options);
      const migrated = Core.migrateV1(legacy, options);
      try { storage.setItem(STORAGE_KEY, JSON.stringify(migrated)); } catch { /* in-memory fallback */ }
      return migrated;
    } catch {
      return Core.createDefaultProgress(options);
    }
  }

  function saveProgress(storage, progress) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(Core.sanitizeProgress(progress)));
      return true;
    } catch {
      return false;
    }
  }

  function clearProgress(storage) {
    try {
      storage.removeItem(STORAGE_KEY);
      storage.removeItem(LEGACY_STORAGE_KEY);
      return true;
    } catch {
      return false;
    }
  }

  return Object.freeze({ STORAGE_KEY, LEGACY_STORAGE_KEY, loadProgress, saveProgress, clearProgress });
});
