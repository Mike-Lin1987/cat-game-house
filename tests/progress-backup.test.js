'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const ProgressBackup = require('../js/progress-backup.js');
const GomokuStorage = require('../games/cat-gomoku/js/storage.js');

const CATALOG = [
  {
    id: 'cat-grid',
    title: '貓咪方格',
    storageKey: 'cat-grid-game:v1',
  },
  {
    id: 'cat-color-connect',
    title: '貓咪彩色連線',
    storageKey: 'cat-color-connect:v1',
  },
];

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    get length() { return values.size; },
    key(index) { return Array.from(values.keys())[index] ?? null; },
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
  };
}

function createGomokuSession(id) {
  return {
    id,
    size: 15,
    board: Array(225).fill(null),
    currentTurn: 'black',
    playerColor: 'black',
    aiColor: 'white',
    moves: [],
    status: 'playing',
    winner: null,
    winningLine: [],
    lastMove: null,
  };
}

test('備份檔收錄 catalog 宣告的全部既有遊戲進度', () => {
  const storage = createStorage({
    'cat-grid-game:v1': JSON.stringify({
      records: { 'beginner-6-001': { stars: 3 } },
    }),
    'cat-color-connect:v1': JSON.stringify({
      records: { '6x6-001': { stars: 2 } },
    }),
    'unrelated:key': JSON.stringify({ private: true }),
  });

  const backup = ProgressBackup.createBackup(
    storage,
    CATALOG,
    '2026-07-28T00:00:00.000Z',
  );

  assert.deepEqual(backup, {
    format: 'cat-game-house-progress',
    version: 1,
    exportedAt: '2026-07-28T00:00:00.000Z',
    games: {
      'cat-grid': {
        storageKey: 'cat-grid-game:v1',
        data: {
          records: { 'beginner-6-001': { stars: 3 } },
        },
      },
      'cat-color-connect': {
        storageKey: 'cat-color-connect:v1',
        data: {
          records: { '6x6-001': { stars: 2 } },
        },
      },
    },
  });
});

test('還原只寫回 catalog 對應的遊戲進度', () => {
  const backupStorage = createStorage({
    'cat-grid-game:v1': JSON.stringify({
      records: { 'beginner-6-004': { stars: 2 } },
    }),
    'cat-color-connect:v1': JSON.stringify({
      records: { '6x6-007': { stars: 3 } },
    }),
  });
  const restoreStorage = createStorage({
    'cat-grid-game:v1': JSON.stringify({ records: {} }),
  });
  const backup = ProgressBackup.createBackup(
    backupStorage,
    CATALOG,
    '2026-07-28T00:00:00.000Z',
  );

  const restoredGameIds = ProgressBackup.restoreBackup(
    restoreStorage,
    CATALOG,
    JSON.stringify(backup),
  );

  assert.deepEqual(restoredGameIds, ['cat-grid', 'cat-color-connect']);
  assert.deepEqual(
    JSON.parse(restoreStorage.getItem('cat-grid-game:v1')),
    backup.games['cat-grid'].data,
  );
  assert.deepEqual(
    JSON.parse(restoreStorage.getItem('cat-color-connect:v1')),
    backup.games['cat-color-connect'].data,
  );
});

test('五子棋備份會匯出安全投影，還原時清除舊的輔助紀錄', async () => {
  const storage = createStorage();
  const session = createGomokuSession('resigned-before-backup');
  const progress = { ...GomokuStorage.createDefaultProgress(), session };
  await GomokuStorage.saveLocked(progress, storage);
  const gate = new Promise(() => {});
  const pendingResult = GomokuStorage.recordAndSaveResultLocked(
    progress,
    'challenge',
    'loss',
    session.id,
    storage,
    { request(_name, callback) { return gate.then(callback); } },
  );
  const catalog = [{
    id: 'cat-gomoku',
    title: '貓咪五子棋',
    storageKey: GomokuStorage.STORAGE_KEY,
    validateBackup: GomokuStorage.validateBackup,
    readBackup: GomokuStorage.load,
    auxiliaryStoragePrefixes: [
      'cat-gomoku:v1:settlement:',
      'cat-gomoku:v1:session:',
    ],
    restoreEpochKey: 'cat-gomoku:v1:restore-epoch',
  }];

  const backup = ProgressBackup.createBackup(storage, catalog);
  assert.equal(backup.games['cat-gomoku'].data.stats.challenge.losses, 1);
  assert.equal(backup.games['cat-gomoku'].data.session, null);

  const restoredSession = createGomokuSession('restored-from-backup');
  const restore = {
    ...backup,
    games: {
      'cat-gomoku': {
        storageKey: GomokuStorage.STORAGE_KEY,
        data: {
          ...GomokuStorage.createDefaultProgress(),
          session: restoredSession,
        },
      },
    },
  };
  ProgressBackup.restoreBackup(storage, catalog, restore);
  assert.equal(GomokuStorage.load(storage).session.id, restoredSession.id);
  assert.equal(JSON.parse(storage.getItem('cat-gomoku:v1:restore-epoch')), 1);
  assert.equal(
    Array.from({ length: storage.length }, (_, index) => storage.key(index))
      .some((key) => key.startsWith('cat-gomoku:v1:settlement:')
        || key.startsWith('cat-gomoku:v1:session:')),
    false,
  );

  // 模擬原頁已卸載：不再等待其被瀏覽器取消的鎖請求。
  void pendingResult;
});

test('還原後舊分頁的 session snapshot 無法推翻已還原棋局', async () => {
  const storage = createStorage();
  const stale = {
    ...GomokuStorage.createDefaultProgress(),
    lastDifficulty: 'challenge',
    session: createGomokuSession('stale-open-tab'),
  };
  await GomokuStorage.saveLocked(stale, storage);
  const catalog = [{
    id: 'cat-gomoku',
    title: '貓咪五子棋',
    storageKey: GomokuStorage.STORAGE_KEY,
    validateBackup: GomokuStorage.validateBackup,
    readBackup: GomokuStorage.load,
    auxiliaryStoragePrefixes: [
      'cat-gomoku:v1:settlement:',
      'cat-gomoku:v1:session:',
    ],
    restoreEpochKey: 'cat-gomoku:v1:restore-epoch',
  }];
  const restored = {
    ...GomokuStorage.createDefaultProgress(),
    lastDifficulty: 'master',
    session: createGomokuSession('from-backup'),
  };
  ProgressBackup.restoreBackup(storage, catalog, {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      'cat-gomoku': { storageKey: GomokuStorage.STORAGE_KEY, data: restored },
    },
  });

  await GomokuStorage.saveLocked(stale, storage);
  const loaded = GomokuStorage.load(storage);
  assert.equal(loaded.session.id, 'from-backup');
  assert.equal(loaded.lastDifficulty, 'master');
});

test('鎖定還原與遊戲保存共用 Web Lock，舊分頁不能在還原後寫回', async () => {
  const storage = createStorage();
  const stale = {
    ...GomokuStorage.createDefaultProgress(),
    session: createGomokuSession('locked-stale-session'),
  };
  await GomokuStorage.saveLocked(stale, storage);
  const restored = {
    ...GomokuStorage.createDefaultProgress(),
    lastDifficulty: 'master',
    stats: {
      ...GomokuStorage.createDefaultProgress().stats,
      master: {
        wins: 7,
        losses: 0,
        draws: 0,
        currentStreak: 2,
        bestStreak: 4,
      },
    },
    session: createGomokuSession('locked-restored-session'),
  };
  const catalog = [{
    id: 'cat-gomoku',
    title: '貓咪五子棋',
    storageKey: GomokuStorage.STORAGE_KEY,
    validateBackup: GomokuStorage.validateBackup,
    readBackup: GomokuStorage.load,
    auxiliaryStoragePrefixes: [
      'cat-gomoku:v1:settlement:',
      'cat-gomoku:v1:session:',
    ],
    restoreEpochKey: 'cat-gomoku:v1:restore-epoch',
    storageLockName: 'cat-gomoku:v1:write',
  }];
  const backup = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      'cat-gomoku': { storageKey: GomokuStorage.STORAGE_KEY, data: restored },
    },
  };
  let queue = Promise.resolve();
  const lockNames = [];
  const lockManager = {
    request(name, callback) {
      lockNames.push(name);
      const result = queue.then(callback);
      queue = result.catch(() => {});
      return result;
    },
  };

  const restoring = ProgressBackup.restoreBackupLocked(
    storage,
    catalog,
    backup,
    lockManager,
  );
  const staleSave = GomokuStorage.saveLocked(stale, storage, lockManager);
  const [restoredIds] = await Promise.all([restoring, staleSave]);

  assert.deepEqual(restoredIds, ['cat-gomoku']);
  assert.deepEqual(lockNames, ['cat-gomoku:v1:write', 'cat-gomoku:v1:write']);
  const loaded = GomokuStorage.load(storage);
  assert.equal(loaded.session.id, 'locked-restored-session');
  assert.equal(loaded.lastDifficulty, 'master');
  assert.equal(loaded.stats.master.wins, 7);
});

test('任一遊戲寫入失敗時會回復所有原有進度', () => {
  const originalGrid = JSON.stringify({ records: { old: { stars: 1 } } });
  const originalConnect = JSON.stringify({ records: { old: { stars: 2 } } });
  const storage = createStorage({
    'cat-grid-game:v1': originalGrid,
    'cat-color-connect:v1': originalConnect,
  });
  const failingStorage = {
    get length() { return storage.length; },
    key(index) { return storage.key(index); },
    getItem: storage.getItem,
    removeItem: storage.removeItem,
    setItem(key, value) {
      if (key === 'cat-color-connect:v1') {
        throw new Error('quota exceeded');
      }
      storage.setItem(key, value);
    },
  };
  const backup = {
    format: 'cat-game-house-progress',
    version: 1,
    exportedAt: '2026-07-28T00:00:00.000Z',
    games: {
      'cat-grid': {
        storageKey: 'cat-grid-game:v1',
        data: { records: { new: { stars: 3 } } },
      },
      'cat-color-connect': {
        storageKey: 'cat-color-connect:v1',
        data: { records: { new: { stars: 3 } } },
      },
    },
  };

  assert.throws(
    () => ProgressBackup.restoreBackup(failingStorage, CATALOG, backup),
    /無法完整還原進度/,
  );
  assert.equal(storage.getItem('cat-grid-game:v1'), originalGrid);
  assert.equal(storage.getItem('cat-color-connect:v1'), originalConnect);
});

test('還原遊戲主鍵寫入失敗時也會保留其輔助紀錄', () => {
  const original = JSON.stringify({ version: 1, value: 'old' });
  const storage = createStorage({
    'example:v1': original,
    'example:v1:session:active': JSON.stringify({ value: 'shadow' }),
  });
  const failingStorage = {
    get length() { return storage.length; },
    key(index) { return storage.key(index); },
    getItem: storage.getItem,
    removeItem: storage.removeItem,
    setItem(key, value) {
      if (key === 'example:v1' && value !== original) throw new Error('quota exceeded');
      storage.setItem(key, value);
    },
  };
  const catalog = [{
    id: 'example',
    title: '測試遊戲',
    storageKey: 'example:v1',
    auxiliaryStoragePrefixes: ['example:v1:session:'],
  }];
  const backup = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      example: { storageKey: 'example:v1', data: { version: 1, value: 'new' } },
    },
  };

  assert.throws(
    () => ProgressBackup.restoreBackup(failingStorage, catalog, backup),
    /無法完整還原進度/,
  );
  assert.equal(storage.getItem('example:v1'), original);
  assert.deepEqual(
    JSON.parse(storage.getItem('example:v1:session:active')),
    { value: 'shadow' },
  );
});

test('還原輔助紀錄移除失敗時會回復主鍵與已移除紀錄', () => {
  const original = JSON.stringify({ version: 1, value: 'old' });
  const firstAuxiliary = JSON.stringify({ value: 'first' });
  const secondAuxiliary = JSON.stringify({ value: 'second' });
  const storage = createStorage({
    'example:v1': original,
    'example:v1:session:first': firstAuxiliary,
    'example:v1:session:second': secondAuxiliary,
  });
  const failingStorage = {
    get length() { return storage.length; },
    key(index) { return storage.key(index); },
    getItem: storage.getItem,
    setItem: storage.setItem,
    removeItem(key) {
      if (key === 'example:v1:session:second') throw new Error('remove blocked');
      storage.removeItem(key);
    },
  };
  const catalog = [{
    id: 'example',
    title: '測試遊戲',
    storageKey: 'example:v1',
    auxiliaryStoragePrefixes: ['example:v1:session:'],
  }];
  const backup = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      example: { storageKey: 'example:v1', data: { version: 1, value: 'new' } },
    },
  };

  assert.throws(
    () => ProgressBackup.restoreBackup(failingStorage, catalog, backup),
    /無法完整還原進度/,
  );
  assert.equal(storage.getItem('example:v1'), original);
  assert.equal(storage.getItem('example:v1:session:first'), firstAuxiliary);
  assert.equal(storage.getItem('example:v1:session:second'), secondAuxiliary);
});

test('自動持久化會先檢查狀態並在需要時提出申請', async () => {
  let persistCalls = 0;
  const result = await ProgressBackup.requestPersistentStorage({
    async persisted() {
      return false;
    },
    async persist() {
      persistCalls += 1;
      return true;
    },
  });

  assert.deepEqual(result, {
    supported: true,
    persisted: true,
  });
  assert.equal(persistCalls, 1);
});

test('遊戲專用 validator 拒絕無效備份且不覆寫原進度', () => {
  const original = JSON.stringify({ version: 1, completedLevelIds: [1] });
  const storage = createStorage({ 'cat-zhuyin-treasure:v1': original });
  const catalog = [{
    id: 'cat-zhuyin-treasure',
    title: '貓咪注音尋寶隊',
    storageKey: 'cat-zhuyin-treasure:v1',
    validateBackup(data) {
      return data.version === 1 && Array.isArray(data.completedLevelIds);
    },
  }];
  const invalidBackup = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      'cat-zhuyin-treasure': {
        storageKey: 'cat-zhuyin-treasure:v1',
        data: {},
      },
    },
  };

  assert.throws(
    () => ProgressBackup.restoreBackup(storage, catalog, invalidBackup),
    /備份資料格式無效/,
  );
  assert.equal(storage.getItem('cat-zhuyin-treasure:v1'), original);
});

test('舊版遊戲進度可在匯出與還原時遷移到目前 storage key', () => {
  const legacyData = { version: 1, completedLevelIds: [1, 2] };
  const migratedData = { version: 2, completedLevelIds: [1, 2], currentLevelId: 3 };
  const catalog = [{
    id: 'cat-zhuyin-treasure',
    title: '貓咪注音尋寶隊',
    storageKey: 'cat-zhuyin-treasure:v2',
    legacyStorageKeys: ['cat-zhuyin-treasure:v1'],
    validateBackup(data) {
      return data?.version === 1 || data?.version === 2;
    },
    migrateBackupData(storageKey, data) {
      assert.equal(storageKey, 'cat-zhuyin-treasure:v1');
      assert.deepEqual(data, legacyData);
      return migratedData;
    },
  }];
  const storage = createStorage({
    'cat-zhuyin-treasure:v1': JSON.stringify(legacyData),
  });

  const backup = ProgressBackup.createBackup(storage, catalog, '2026-08-09T00:00:00.000Z');
  assert.deepEqual(backup.games['cat-zhuyin-treasure'], {
    storageKey: 'cat-zhuyin-treasure:v2',
    data: migratedData,
  });
  assert.deepEqual(JSON.parse(storage.getItem('cat-zhuyin-treasure:v1')), legacyData);

  const oldEnvelope = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      'cat-zhuyin-treasure': {
        storageKey: 'cat-zhuyin-treasure:v1',
        data: legacyData,
      },
    },
  };
  const restored = createStorage();
  assert.deepEqual(ProgressBackup.restoreBackup(restored, catalog, oldEnvelope), ['cat-zhuyin-treasure']);
  assert.deepEqual(JSON.parse(restored.getItem('cat-zhuyin-treasure:v2')), migratedData);
  assert.equal(restored.getItem('cat-zhuyin-treasure:v1'), null);
});

test('目前 storage key 不接受舊版 schema，避免錯配備份覆寫進度', () => {
  const original = JSON.stringify({ version: 2, completedLevelIds: [1, 2] });
  const storage = createStorage({ 'cat-zhuyin-treasure:v2': original });
  const catalog = [{
    id: 'cat-zhuyin-treasure',
    title: '貓咪注音尋寶隊',
    storageKey: 'cat-zhuyin-treasure:v2',
    legacyStorageKeys: ['cat-zhuyin-treasure:v1'],
    validateBackup(data) {
      return data?.version === 1 || data?.version === 2;
    },
    validateBackupForStorageKey(storageKey, data) {
      return storageKey.endsWith(':v1') ? data?.version === 1 : data?.version === 2;
    },
  }];
  const mismatched = {
    format: 'cat-game-house-progress',
    version: 1,
    games: {
      'cat-zhuyin-treasure': {
        storageKey: 'cat-zhuyin-treasure:v2',
        data: { version: 1, completedLevelIds: [1] },
      },
    },
  };

  assert.throws(() => ProgressBackup.restoreBackup(storage, catalog, mismatched), /備份資料格式無效/);
  assert.equal(storage.getItem('cat-zhuyin-treasure:v2'), original);
});
