(function initializeProgressBackup(root, factory) {
  'use strict';

  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CatGameProgressBackup = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createApi(root) {
  'use strict';

  const BACKUP_FORMAT = 'cat-game-house-progress';
  const BACKUP_VERSION = 1;
  const MAX_BACKUP_CHARACTERS = 2 * 1024 * 1024;

  function isDataObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function validateGameProgress(game, data) {
    return typeof game.validateBackup !== 'function' || game.validateBackup(data) === true;
  }

  function gameStorageKeys(game) {
    const legacy = Array.isArray(game.legacyStorageKeys)
      ? game.legacyStorageKeys.filter((key) => typeof key === 'string' && key !== game.storageKey)
      : [];
    return [game.storageKey, ...legacy];
  }

  function normalizeGameProgress(game, storageKey, data) {
    if (!validateGameProgress(game, data)) {
      throw new TypeError(`${game.title} 的進度格式無效`);
    }
    if (typeof game.validateBackupForStorageKey === 'function'
      && game.validateBackupForStorageKey(storageKey, data) !== true) {
      throw new TypeError(`${game.title} 的進度格式無效`);
    }
    if (storageKey === game.storageKey) return data;
    if (!gameStorageKeys(game).includes(storageKey)
      || typeof game.migrateBackupData !== 'function') {
      throw new TypeError(`${game.title} 的進度格式無效`);
    }
    const migrated = game.migrateBackupData(storageKey, data);
    if (!isDataObject(migrated) || !validateGameProgress(game, migrated)) {
      throw new TypeError(`${game.title} 的進度格式無效`);
    }
    return migrated;
  }

  function createBackup(storage, catalog, exportedAt = new Date().toISOString()) {
    const games = {};

    for (const game of catalog) {
      let sourceStorageKey = game.storageKey;
      let rawProgress = storage.getItem(game.storageKey);
      if (rawProgress === null && typeof game.readBackup !== 'function') {
        for (const storageKey of gameStorageKeys(game).slice(1)) {
          rawProgress = storage.getItem(storageKey);
          if (rawProgress !== null) {
            sourceStorageKey = storageKey;
            break;
          }
        }
      }
      if (rawProgress === null && typeof game.readBackup !== 'function') {
        continue;
      }

      const data = typeof game.readBackup === 'function'
        ? game.readBackup(storage)
        : JSON.parse(rawProgress);
      if (!isDataObject(data)) {
        throw new TypeError(`${game.title} 的進度格式無效`);
      }
      const normalizedData = normalizeGameProgress(game, sourceStorageKey, data);

      games[game.id] = {
        storageKey: game.storageKey,
        data: normalizedData,
      };
    }

    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt,
      games,
    };
  }

  function auxiliaryKeys(storage, game) {
    if (!Array.isArray(game.auxiliaryStoragePrefixes)) return [];
    const prefixes = game.auxiliaryStoragePrefixes.filter(
      (prefix) => typeof prefix === 'string' && prefix.length > 0,
    );
    if (prefixes.length === 0) return [];
    const keys = [];
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (typeof key === 'string' && prefixes.some((prefix) => key.startsWith(prefix))) {
        keys.push(key);
      }
    }
    return keys;
  }

  function parseBackup(input, catalog) {
    if (
      typeof input === 'string' &&
      input.length > MAX_BACKUP_CHARACTERS
    ) {
      throw new RangeError('備份檔超過 2 MB 上限');
    }

    const parsed = typeof input === 'string' ? JSON.parse(input) : input;
    if (
      !isDataObject(parsed) ||
      parsed.format !== BACKUP_FORMAT ||
      parsed.version !== BACKUP_VERSION ||
      !isDataObject(parsed.games)
    ) {
      throw new TypeError('這不是有效的遊戲小屋進度備份');
    }

    const gamesById = new Map(catalog.map((game) => [game.id, game]));
    const games = {};
    for (const [gameId, entry] of Object.entries(parsed.games)) {
      const game = gamesById.get(gameId);
      if (!game) {
        continue;
      }
      if (!isDataObject(entry)
        || !gameStorageKeys(game).includes(entry.storageKey)
        || !isDataObject(entry.data)) {
        throw new TypeError(`${game.title} 的備份資料格式無效`);
      }
      let normalizedData;
      try {
        normalizedData = normalizeGameProgress(game, entry.storageKey, entry.data);
      } catch {
        throw new TypeError(`${game.title} 的備份資料格式無效`);
      }
      games[gameId] = {
        storageKey: game.storageKey,
        data: normalizedData,
      };
    }

    if (Object.keys(games).length === 0) {
      throw new TypeError('備份檔沒有目前遊戲可還原的進度');
    }

    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt:
        typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      games,
    };
  }

  function restoreBackup(storage, catalog, input) {
    const backup = parseBackup(input, catalog);
    const restoredGameIds = [];
    const previousValues = new Map();
    const updatedGames = [];

    try {
      for (const game of catalog) {
        const entry = backup.games[game.id];
        if (!entry) {
          continue;
        }
        const auxiliary = auxiliaryKeys(storage, game);
        previousValues.set(game.id, {
          canonical: storage.getItem(game.storageKey),
          auxiliary: auxiliary.map((key) => [key, storage.getItem(key)]),
          restoreEpoch: game.restoreEpochKey
            ? storage.getItem(game.restoreEpochKey)
            : null,
        });
        updatedGames.push(game);
        storage.setItem(game.storageKey, JSON.stringify(entry.data));
        for (const key of auxiliary) storage.removeItem(key);
        if (game.restoreEpochKey) {
          const previousEpoch = Number.parseInt(previousValues.get(game.id).restoreEpoch, 10);
          const nextEpoch = Number.isInteger(previousEpoch) && previousEpoch >= 0
            ? previousEpoch + 1 : 1;
          storage.setItem(game.restoreEpochKey, JSON.stringify(nextEpoch));
        }
        restoredGameIds.push(game.id);
      }
    } catch {
      for (const game of updatedGames.reverse()) {
        try {
          const previousValue = previousValues.get(game.id);
          if (previousValue.canonical === null) {
            storage.removeItem(game.storageKey);
          } else {
            storage.setItem(game.storageKey, previousValue.canonical);
          }
          for (const [key, value] of previousValue.auxiliary) {
            storage.setItem(key, value);
          }
          if (game.restoreEpochKey) {
            if (previousValue.restoreEpoch === null) storage.removeItem(game.restoreEpochKey);
            else storage.setItem(game.restoreEpochKey, previousValue.restoreEpoch);
          }
        } catch {
          // Continue attempting to restore the remaining original values.
        }
      }
      throw new Error('儲存空間不足，無法完整還原進度');
    }

    return restoredGameIds;
  }

  function resolveLockManager(lockManager) {
    if (lockManager) return lockManager;
    try {
      return root?.navigator?.locks || null;
    } catch {
      return null;
    }
  }

  async function restoreBackupLocked(storage, catalog, input, lockManager) {
    const backup = parseBackup(input, catalog);
    const lockNames = [...new Set(catalog
      .filter((game) => backup.games[game.id]
        && typeof game.storageLockName === 'string'
        && game.storageLockName.length > 0)
      .map((game) => game.storageLockName))]
      .sort((left, right) => left.localeCompare(right));
    const manager = resolveLockManager(lockManager);
    if (!manager || typeof manager.request !== 'function' || lockNames.length === 0) {
      return restoreBackup(storage, catalog, backup);
    }

    let work = async () => {
      try {
        return { ok: true, value: restoreBackup(storage, catalog, backup) };
      } catch (error) {
        return { ok: false, error };
      }
    };
    for (const lockName of lockNames.reverse()) {
      const next = work;
      work = async () => {
        try {
          return await manager.request(lockName, next);
        } catch (error) {
          return { ok: false, error };
        }
      };
    }
    const result = await work();
    if (!result.ok) throw result.error;
    return result.value;
  }

  async function requestPersistentStorage(storageManager) {
    if (!storageManager || typeof storageManager.persist !== 'function') {
      return {
        supported: false,
        persisted: false,
      };
    }

    try {
      if (
        typeof storageManager.persisted === 'function' &&
        (await storageManager.persisted())
      ) {
        return {
          supported: true,
          persisted: true,
        };
      }

      return {
        supported: true,
        persisted: (await storageManager.persist()) === true,
      };
    } catch {
      return {
        supported: true,
        persisted: false,
      };
    }
  }

  return Object.freeze({
    BACKUP_FORMAT,
    BACKUP_VERSION,
    MAX_BACKUP_CHARACTERS,
    createBackup,
    parseBackup,
    requestPersistentStorage,
    restoreBackup,
    restoreBackupLocked,
  });
});
