(function (root, factory) {
  const core = typeof module === 'object' && module.exports ? require('./core.js') : root.AbcSoundCore;
  const api = factory(core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (core) {
  'use strict';

  const STORAGE_KEY = 'abc-sound-adventure:v1';

  function loadProgress(storage) {
    try {
      return core.sanitizeProgress(JSON.parse(storage.getItem(STORAGE_KEY) || 'null'));
    } catch {
      return core.createDefaultProgress();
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
      return true;
    } catch {
      return false;
    }
  }

  return Object.freeze({ STORAGE_KEY, clearProgress, loadProgress, saveProgress });
});
