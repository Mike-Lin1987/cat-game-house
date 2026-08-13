(function (root, factory) {
  'use strict';

  const core = typeof module === 'object' && module.exports ? require('./core.js') : root.AbcSoundCore;
  const api = factory(core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (core) {
  'use strict';

  const STORAGE_KEY = 'abc-sound-adventure:v2';
  const LEGACY_STORAGE_KEY = 'abc-sound-adventure:v1';

  function loadProgress(storage, options = {}) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const current = JSON.parse(raw);
        if (current?.version !== 2) throw new TypeError('invalid v2 progress');
        return core.sanitizeProgress(current, options);
      }
    } catch {
      // Continue to the retained v1 value.
    }
    try {
      const raw = storage.getItem(LEGACY_STORAGE_KEY);
      if (raw === null) return core.createDefaultProgress(options);
      const legacy = JSON.parse(raw);
      if (legacy?.version !== 1) return core.createDefaultProgress(options);
      const migrated = core.migrateV1(legacy, options);
      try { storage.setItem(STORAGE_KEY, JSON.stringify(migrated)); } catch { /* in-memory fallback */ }
      return migrated;
    } catch {
      return core.createDefaultProgress(options);
    }
  }

  function saveProgress(storage, input) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(core.sanitizeProgress(input)));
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

  return Object.freeze({ STORAGE_KEY, LEGACY_STORAGE_KEY, clearProgress, loadProgress, saveProgress });
});
