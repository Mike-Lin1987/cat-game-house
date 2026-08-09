(function (root, factory) {
  const core = typeof module === 'object' && module.exports ? require('./core.js') : root.MathAdventureCore;
  const api = factory(core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Core) {
  'use strict';
  const STORAGE_KEY = 'math-adventure:v1';

  function loadProgress(storage) {
    try {
      const raw = storage && storage.getItem(STORAGE_KEY);
      return Core.sanitizeProgress(raw ? JSON.parse(raw) : null);
    } catch (_error) {
      return Core.createDefaultProgress();
    }
  }

  function saveProgress(storage, progress) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(Core.sanitizeProgress(progress)));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function clearProgress(storage) {
    try { storage.removeItem(STORAGE_KEY); return true; } catch (_error) { return false; }
  }

  return { STORAGE_KEY, loadProgress, saveProgress, clearProgress };
});

