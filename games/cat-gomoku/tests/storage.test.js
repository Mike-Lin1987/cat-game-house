'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const Storage = require('../js/storage.js');

const DIFFICULTIES = ['novice', 'easy', 'challenge', 'master'];

function createMemoryStorage(initial = {}) {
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

function emptyStats() {
  return Object.fromEntries(DIFFICULTIES.map((difficulty) => [difficulty, {
    wins: 0,
    losses: 0,
    draws: 0,
    currentStreak: 0,
    bestStreak: 0,
  }]));
}

function createPlayingSession() {
  const moves = [
    { row: 7, column: 7, color: 'black' },
    { row: 0, column: 0, color: 'white' },
    { row: 7, column: 8, color: 'black' },
    { row: 0, column: 1, color: 'white' },
  ];
  const board = Array(225).fill(null);
  for (const move of moves) board[move.row * 15 + move.column] = move.color;
  return {
    id: 'game-2026-001',
    size: 15,
    board,
    currentTurn: 'black',
    playerColor: 'black',
    aiColor: 'white',
    moves,
    status: 'playing',
    winner: null,
    winningLine: [],
    lastMove: moves.at(-1),
  };
}

function createWinningSession() {
  const moves = [
    { row: 7, column: 2, color: 'black' },
    { row: 0, column: 0, color: 'white' },
    { row: 7, column: 3, color: 'black' },
    { row: 1, column: 0, color: 'white' },
    { row: 7, column: 4, color: 'black' },
    { row: 2, column: 0, color: 'white' },
    { row: 7, column: 6, color: 'black' },
    { row: 3, column: 0, color: 'white' },
    { row: 7, column: 7, color: 'black' },
    { row: 4, column: 1, color: 'white' },
    { row: 7, column: 5, color: 'black' },
  ];
  const board = Array(225).fill(null);
  for (const move of moves) board[move.row * 15 + move.column] = move.color;
  return {
    id: 'game-winning',
    size: 15,
    board,
    currentTurn: 'white',
    playerColor: 'black',
    aiColor: 'white',
    moves,
    status: 'won',
    winner: 'black',
    winningLine: [2, 3, 4, 5, 6, 7].map((column) => ({ row: 7, column })),
    lastMove: moves.at(-1),
  };
}

test('預設進度具有最近設定、四難度戰績及空棋局', () => {
  assert.deepEqual(Storage.createDefaultProgress(), {
    version: 1,
    lastDifficulty: 'challenge',
    playerColor: 'black',
    stats: emptyStats(),
    session: null,
    settledSessionIds: [],
    storageEpoch: 0,
  });
});

test('污染進度會正規化設定與戰績並只捨棄損壞棋局', () => {
  const progress = Storage.sanitizeProgress({
    version: 1,
    lastDifficulty: 'master',
    playerColor: 'white',
    stats: {
      master: {
        wins: 3.9,
        losses: 2,
        draws: -4,
        currentStreak: 2,
        bestStreak: 1,
      },
    },
    session: {
      size: 15,
      board: Array(225).fill(null),
      moves: [{ row: 7, column: 7, color: 'black' }],
      currentTurn: 'white',
      status: 'playing',
    },
    settledSessionIds: ['game-a', 'game-a', '', 42],
  });

  assert.equal(progress.lastDifficulty, 'master');
  assert.equal(progress.playerColor, 'white');
  assert.deepEqual(progress.stats.master, {
    wins: 3,
    losses: 2,
    draws: 0,
    currentStreak: 2,
    bestStreak: 2,
  });
  assert.deepEqual(progress.stats.novice, emptyStats().novice);
  assert.equal(progress.session, null);
  assert.deepEqual(progress.settledSessionIds, ['game-a']);
});

test('合法 session 完整保存且不保存預覽或 AI 搜尋狀態', () => {
  const session = createPlayingSession();
  const progress = Storage.sanitizeProgress({
    ...Storage.createDefaultProgress(),
    session: {
      ...session,
      preview: { row: 1, column: 1 },
      aiSearch: { depth: 4 },
    },
  });

  assert.deepEqual(progress.session, session);
  assert.equal('preview' in progress.session, false);
  assert.equal('aiSearch' in progress.session, false);
});

test('舊式 0/1/2 棋盤與 history 會正規化為 Core session', () => {
  const board = Array.from({ length: 15 }, () => Array(15).fill(0));
  board[7][7] = 1;
  board[7][8] = 2;
  const progress = Storage.sanitizeProgress({
    ...Storage.createDefaultProgress(),
    playerColor: 'white',
    session: {
      board,
      history: [
        { row: 7, col: 7, player: 1 },
        { row: 7, col: 8, player: 2 },
      ],
      turn: 1,
      status: 'playing',
      winningLine: [],
    },
  });

  assert.equal(progress.session.board[7 * 15 + 7], 'black');
  assert.equal(progress.session.board[7 * 15 + 8], 'white');
  assert.deepEqual(progress.session.moves, [
    { row: 7, column: 7, color: 'black' },
    { row: 7, column: 8, color: 'white' },
  ]);
  assert.equal(progress.session.playerColor, 'white');
  assert.equal(progress.session.aiColor, 'black');
  assert.deepEqual(progress.session.lastMove, { row: 7, column: 8, color: 'white' });
});

test('load/save 只用 cat-gomoku:v1 並在 LocalStorage 失敗時安全降級', async () => {
  const store = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    lastDifficulty: 'master',
    session: createPlayingSession(),
  };
  assert.equal(Storage.save(progress, store), true);
  assert.deepEqual(Storage.load(store), Storage.sanitizeProgress(progress));
  assert.equal(store.getItem('cat-gomoku:v1') !== null, true);

  const broken = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('quota exceeded'); },
  };
  assert.deepEqual(Storage.load(broken), Storage.createDefaultProgress());
  const malformedStore = createMemoryStorage({ 'cat-gomoku:v1': '{broken' });
  const recovered = Storage.load(malformedStore);
  assert.deepEqual(recovered, Storage.createDefaultProgress());
  await Storage.saveLocked(recovered, malformedStore);
  assert.equal(
    Storage.validateBackup(JSON.parse(malformedStore.getItem('cat-gomoku:v1'))),
    true,
  );
  assert.equal(Storage.save(progress, broken), false);
  assert.equal(Storage.save(progress, null), false);
});

test('load 搭配鎖定保存會清除損壞 session 並保留合法戰績', async () => {
  const damaged = {
    ...Storage.createDefaultProgress(),
    stats: {
      ...emptyStats(),
      challenge: {
        wins: 7,
        losses: 2,
        draws: 1,
        currentStreak: 3,
        bestStreak: 4,
      },
    },
    session: { ...createPlayingSession(), winner: 'blue' },
  };
  const store = createMemoryStorage({ 'cat-gomoku:v1': JSON.stringify(damaged) });

  const loaded = Storage.load(store);
  await Storage.saveLocked(loaded, store);
  const persisted = JSON.parse(store.getItem('cat-gomoku:v1'));

  assert.equal(loaded.session, null);
  assert.equal(loaded.stats.challenge.wins, 7);
  assert.deepEqual(persisted, loaded);
  assert.equal(Storage.validateBackup(persisted), true);
});

test('每局結果只結算一次並正確維護分難度連勝', () => {
  let progress = {
    ...Storage.createDefaultProgress(),
    session: createPlayingSession(),
  };
  progress = Storage.recordResult(progress, 'challenge', 'win', 'game-2026-001');
  assert.deepEqual(progress.stats.challenge, {
    wins: 1,
    losses: 0,
    draws: 0,
    currentStreak: 1,
    bestStreak: 1,
  });
  assert.equal(progress.session, null);

  const duplicate = Storage.recordResult(progress, 'challenge', 'win', 'game-2026-001');
  assert.deepEqual(duplicate.stats.challenge, progress.stats.challenge);
  assert.deepEqual(duplicate.settledSessionIds, ['game-2026-001']);

  progress = {
    ...duplicate,
    session: { ...createPlayingSession(), id: 'game-2026-002' },
  };
  progress = Storage.recordResult(progress, 'challenge', 'win');
  progress = Storage.recordResult({
    ...progress,
    session: { ...createPlayingSession(), id: 'game-2026-003' },
  }, 'challenge', 'loss');
  progress = Storage.recordResult({
    ...progress,
    session: { ...createPlayingSession(), id: 'game-2026-004' },
  }, 'challenge', 'draw');
  assert.deepEqual(progress.stats.challenge, {
    wins: 2,
    losses: 1,
    draws: 1,
    currentStreak: 0,
    bestStreak: 2,
  });
  assert.deepEqual(progress.stats.master, emptyStats().master);
});

test('結算會清除缺少 ID 的舊式當前棋局，避免同一局再次記分', async () => {
  const store = createMemoryStorage();
  const session = { ...createPlayingSession() };
  delete session.id;
  const progress = { ...Storage.createDefaultProgress(), session };
  Storage.save(progress, store);

  const settled = await Storage.recordAndSaveResultLocked(
    progress,
    'challenge',
    'loss',
    'generated-session-id',
    store,
  );

  assert.equal(settled.stats.challenge.losses, 1);
  assert.equal(settled.session, null);
  assert.equal(Storage.load(store).session, null);
});

test('兩個分頁依序結算不同棋局時會合併最新戰績', () => {
  const store = createMemoryStorage();
  Storage.save(Storage.createDefaultProgress(), store);
  const firstTab = Storage.load(store);
  const secondTab = Storage.load(store);
  firstTab.session = { ...createPlayingSession(), id: 'tab-first' };
  secondTab.session = { ...createPlayingSession(), id: 'tab-second' };

  Storage.recordAndSaveResult(firstTab, 'challenge', 'win', 'tab-first', store);
  Storage.recordAndSaveResult(secondTab, 'challenge', 'loss', 'tab-second', store);

  const merged = Storage.load(store);
  assert.deepEqual(merged.stats.challenge, {
    wins: 1,
    losses: 1,
    draws: 0,
    currentStreak: 0,
    bestStreak: 1,
  });
  assert.deepEqual(merged.settledSessionIds, ['tab-first', 'tab-second']);
  assert.equal(merged.session, null);
});

test('Web Lock 會序列化同時結算，避免交錯寫入遺失戰績', async () => {
  const store = createMemoryStorage();
  Storage.save(Storage.createDefaultProgress(), store);
  const firstTab = Storage.load(store);
  const secondTab = Storage.load(store);
  firstTab.session = { ...createPlayingSession(), id: 'locked-first' };
  secondTab.session = { ...createPlayingSession(), id: 'locked-second' };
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

  await Promise.all([
    Storage.recordAndSaveResultLocked(
      firstTab, 'challenge', 'win', 'locked-first', store, lockManager,
    ),
    Storage.recordAndSaveResultLocked(
      secondTab, 'challenge', 'loss', 'locked-second', store, lockManager,
    ),
  ]);

  const merged = Storage.load(store);
  assert.equal(merged.stats.challenge.wins, 1);
  assert.equal(merged.stats.challenge.losses, 1);
  assert.deepEqual(merged.settledSessionIds, ['locked-first', 'locked-second']);
  assert.deepEqual(lockNames, ['cat-gomoku:v1:write', 'cat-gomoku:v1:write']);
});

test('一般 session 保存與結果結算共用同一把 Web Lock', async () => {
  const store = createMemoryStorage();
  Storage.save(Storage.createDefaultProgress(), store);
  const activeTab = Storage.load(store);
  const resultTab = Storage.load(store);
  activeTab.session = { ...createPlayingSession(), id: 'active-during-result' };
  resultTab.session = { ...createPlayingSession(), id: 'finished-during-save' };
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

  await Promise.all([
    Storage.recordAndSaveResultLocked(
      resultTab, 'challenge', 'win', 'finished-during-save', store, lockManager,
    ),
    Storage.saveLocked(activeTab, store, lockManager),
  ]);

  const merged = Storage.load(store);
  assert.equal(merged.stats.challenge.wins, 1);
  assert.deepEqual(merged.settledSessionIds, ['finished-during-save']);
  assert.equal(merged.session.id, 'active-during-result');
  assert.deepEqual(lockNames, ['cat-gomoku:v1:write', 'cat-gomoku:v1:write']);
});

test('等待 Web Lock 時已同步保全棋局與結果，重新載入不會復活認輸棋局', async () => {
  const store = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'pending-resign' },
  };
  await Storage.saveLocked(progress, store);

  let releaseLock;
  const gate = new Promise((resolve) => { releaseLock = resolve; });
  const lockManager = {
    request(_name, callback) {
      return gate.then(callback);
    },
  };
  const pending = Storage.recordAndSaveResultLocked(
    progress, 'challenge', 'loss', 'pending-resign', store, lockManager,
  );

  assert.equal(
    Array.from({ length: store.length }, (_, index) => store.key(index))
      .some((key) => key.startsWith('cat-gomoku:v1:session:')),
    false,
  );
  const reloadedWhileWaiting = Storage.load(store);
  assert.equal(reloadedWhileWaiting.stats.challenge.losses, 1);
  assert.equal(reloadedWhileWaiting.session, null);
  assert.deepEqual(reloadedWhileWaiting.settledSessionIds, ['pending-resign']);

  releaseLock();
  await pending;
  const consolidated = Storage.load(store);
  assert.equal(consolidated.stats.challenge.losses, 1);
  assert.equal(consolidated.session, null);
});

test('Web Lock 請求失敗不會退回無鎖覆寫，棋局快照仍可安全恢復', async () => {
  const store = createMemoryStorage();
  const baseline = Storage.createDefaultProgress();
  Storage.save(baseline, store);
  const mainBefore = store.getItem('cat-gomoku:v1');
  const changed = {
    ...baseline,
    lastDifficulty: 'master',
    session: { ...createPlayingSession(), id: 'shadow-before-abort' },
  };
  const rejectingLockManager = {
    request() { return Promise.reject(new Error('lock aborted')); },
  };

  await assert.rejects(
    Storage.saveLocked(changed, store, rejectingLockManager),
    /lock aborted/,
  );
  assert.equal(store.getItem('cat-gomoku:v1'), mainBefore);
  const recovered = Storage.load(store);
  assert.equal(recovered.lastDifficulty, 'master');
  assert.equal(recovered.session.id, 'shadow-before-abort');
});

test('損壞的 tombstone key/value 不一致時會覆寫為正確結算', async () => {
  const store = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'target-session' },
  };
  await Storage.saveLocked(progress, store);
  store.setItem('cat-gomoku:v1:settlement:target-session', JSON.stringify({
    version: 1,
    sessionId: 'other-session',
    difficulty: 'challenge',
    outcome: 'win',
    createdAt: 1,
    state: 'pending',
  }));

  const settled = await Storage.recordAndSaveResultLocked(
    progress,
    'challenge',
    'loss',
    'target-session',
    store,
  );
  assert.equal(settled.stats.challenge.losses, 1);
  assert.equal(settled.stats.challenge.wins, 0);
  assert.equal(settled.session, null);
  assert.equal(
    JSON.parse(store.getItem('cat-gomoku:v1:settlement:target-session')).sessionId,
    'target-session',
  );
});

test('錯置在其他 key 的合法 auxiliary 紀錄不會影響棋局', async () => {
  const store = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'real-session' },
  };
  await Storage.saveLocked(progress, store);
  store.setItem('cat-gomoku:v1:settlement:wrong-key', JSON.stringify({
    version: 1,
    sessionId: 'real-session',
    difficulty: 'challenge',
    outcome: 'loss',
    createdAt: 1,
    state: 'pending',
  }));

  const loaded = Storage.load(store);
  assert.equal(loaded.stats.challenge.losses, 0);
  assert.equal(loaded.session.id, 'real-session');
});

test('session shadow 寫入失敗時以較新的 canonical 棋局為準', async () => {
  const baseStore = createMemoryStorage();
  const initial = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'quota-session' },
  };
  await Storage.saveLocked(initial, baseStore);
  const advancedSession = {
    ...createPlayingSession(),
    id: 'quota-session',
  };
  advancedSession.board = advancedSession.board.slice();
  advancedSession.board[1 * 15 + 1] = 'black';
  advancedSession.moves = [...advancedSession.moves, { row: 1, column: 1, color: 'black' }];
  advancedSession.currentTurn = 'white';
  advancedSession.lastMove = advancedSession.moves.at(-1);
  const advanced = { ...initial, session: advancedSession };
  const quotaStore = {
    get length() { return baseStore.length; },
    key(index) { return baseStore.key(index); },
    getItem: baseStore.getItem,
    removeItem: baseStore.removeItem,
    setItem(key, value) {
      if (key.startsWith('cat-gomoku:v1:session:')) throw new Error('quota');
      baseStore.setItem(key, value);
    },
  };

  await Storage.saveLocked(advanced, quotaStore);
  assert.equal(Storage.load(baseStore).session.moves.length, 5);
});

test('舊分頁 shadow 寫入失敗時也不能讓 canonical 棋局倒退', async () => {
  const baseStore = createMemoryStorage();
  const stale = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'quota-stale-session' },
  };
  const advancedSession = {
    ...stale.session,
    board: stale.session.board.slice(),
    moves: [...stale.session.moves, { row: 1, column: 1, color: 'black' }],
    currentTurn: 'white',
    lastMove: { row: 1, column: 1, color: 'black' },
  };
  advancedSession.board[1 * 15 + 1] = 'black';
  await Storage.saveLocked({ ...stale, session: advancedSession }, baseStore);
  const quotaStore = {
    get length() { return baseStore.length; },
    key(index) { return baseStore.key(index); },
    getItem: baseStore.getItem,
    removeItem: baseStore.removeItem,
    setItem(key, value) {
      if (key.startsWith('cat-gomoku:v1:session:')) throw new Error('quota');
      baseStore.setItem(key, value);
    },
  };

  await Storage.saveLocked(stale, quotaStore);

  assert.equal(Storage.load(baseStore).session.moves.length, 5);
});

test('還原後同 ID 的舊分頁也不能覆寫備份中的較早棋局', async () => {
  const store = createMemoryStorage();
  const staleSession = { ...createPlayingSession(), id: 'same-session-after-restore' };
  const stale = {
    ...Storage.createDefaultProgress(),
    session: staleSession,
  };
  await Storage.saveLocked(stale, store);

  const restoredSession = {
    ...staleSession,
    board: Array(225).fill(null),
    moves: staleSession.moves.slice(0, 2),
    lastMove: staleSession.moves[1],
    currentTurn: 'black',
  };
  for (const move of restoredSession.moves) {
    restoredSession.board[move.row * 15 + move.column] = move.color;
  }
  const restored = {
    ...Storage.createDefaultProgress(),
    lastDifficulty: 'master',
    session: restoredSession,
  };
  store.setItem(Storage.STORAGE_KEY, JSON.stringify(restored));
  store.setItem('cat-gomoku:v1:restore-epoch', JSON.stringify(1));
  for (let index = store.length - 1; index >= 0; index -= 1) {
    const key = store.key(index);
    if (key?.startsWith('cat-gomoku:v1:session:')) store.removeItem(key);
  }

  await Storage.saveLocked(stale, store);

  const loaded = Storage.load(store);
  assert.equal(loaded.session.id, 'same-session-after-restore');
  assert.equal(loaded.session.moves.length, 2);
  assert.equal(loaded.lastDifficulty, 'master');
});

test('不同 epoch 的同 ID 快照互不覆寫，舊分頁不能刪除新落子', async () => {
  const store = createMemoryStorage();
  const sessionId = 'same-id-overlapping-saves';
  const source = { ...createPlayingSession(), id: sessionId };
  const restoredSession = {
    ...source,
    board: Array(225).fill(null),
    moves: [],
    currentTurn: 'black',
    lastMove: null,
  };
  const restored = {
    ...Storage.createDefaultProgress(),
    storageEpoch: 1,
    session: restoredSession,
  };
  store.setItem(Storage.STORAGE_KEY, JSON.stringify(restored));
  store.setItem('cat-gomoku:v1:restore-epoch', JSON.stringify(1));

  const stale = {
    ...Storage.createDefaultProgress(),
    session: source,
  };
  const latestSession = {
    ...restoredSession,
    board: Array(225).fill(null),
    moves: source.moves.slice(0, 1),
    currentTurn: 'white',
    lastMove: source.moves[0],
  };
  latestSession.board[latestSession.lastMove.row * 15 + latestSession.lastMove.column] = 'black';
  const latest = { ...restored, session: latestSession };
  const queued = [];
  const lockManager = {
    request(_name, callback) {
      return new Promise((resolve, reject) => {
        queued.push(async () => {
          try { resolve(await callback()); } catch (error) { reject(error); }
        });
      });
    },
  };

  const staleSave = Storage.saveLocked(stale, store, lockManager);
  const latestSave = Storage.saveLocked(latest, store, lockManager);
  await queued.shift()();
  await queued.shift()();
  await Promise.all([staleSave, latestSave]);

  const loaded = Storage.load(store);
  assert.equal(loaded.session.id, sessionId);
  assert.equal(loaded.session.moves.length, 1);
  assert.deepEqual(loaded.session.lastMove, source.moves[0]);
});

test('同 epoch 同 ID 的交錯保存只前進、不會被較少步數快照倒退', async () => {
  const store = createMemoryStorage();
  const sessionId = 'same-epoch-overlapping-saves';
  const source = { ...createPlayingSession(), id: sessionId };
  const emptySession = {
    ...source,
    board: Array(225).fill(null),
    moves: [],
    currentTurn: 'black',
    lastMove: null,
  };
  const baseline = {
    ...Storage.createDefaultProgress(),
    session: emptySession,
  };
  Storage.save(baseline, store);
  const oneMoveSession = {
    ...emptySession,
    board: Array(225).fill(null),
    moves: source.moves.slice(0, 1),
    currentTurn: 'white',
    lastMove: source.moves[0],
  };
  oneMoveSession.board[oneMoveSession.lastMove.row * 15 + oneMoveSession.lastMove.column] = 'black';
  const latest = { ...baseline, session: oneMoveSession };
  const stale = { ...baseline, session: emptySession };
  const queued = [];
  const lockManager = {
    request(_name, callback) {
      return new Promise((resolve, reject) => {
        queued.push(async () => {
          try { resolve(await callback()); } catch (error) { reject(error); }
        });
      });
    },
  };

  const latestSave = Storage.saveLocked(latest, store, lockManager);
  const staleSave = Storage.saveLocked(stale, store, lockManager);
  await queued.shift()();
  await queued.shift()();
  await Promise.all([latestSave, staleSave]);

  const loaded = Storage.load(store);
  assert.equal(loaded.session.id, sessionId);
  assert.equal(loaded.session.moves.length, 1);
  assert.deepEqual(loaded.session.lastMove, source.moves[0]);
});

test('明確清除只移除目標棋局與其快照，不會清除另一分頁的新棋局', async () => {
  const store = createMemoryStorage();
  const target = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'clear-target' },
  };
  await Storage.saveLocked(target, store);

  const cleared = await Storage.clearSessionLocked(target, 'clear-target', store);
  assert.equal(cleared.session, null);
  assert.equal(Storage.load(store).session, null);
  assert.equal(
    Array.from({ length: store.length }, (_, index) => store.key(index))
      .some((key) => key?.startsWith('cat-gomoku:v1:session:')),
    false,
  );

  const newer = {
    ...Storage.load(store),
    session: { ...createPlayingSession(), id: 'newer-session' },
  };
  await Storage.saveLocked(newer, store);
  const staleClear = await Storage.clearSessionLocked(target, 'clear-target', store);
  assert.equal(staleClear.session.id, 'newer-session');
});

test('還原後舊分頁的結算不會污染備份戰績或清除備份棋局', async () => {
  const store = createMemoryStorage();
  const stale = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'stale-result-after-restore' },
  };
  await Storage.saveLocked(stale, store);

  const restored = {
    ...Storage.createDefaultProgress(),
    lastDifficulty: 'master',
    session: { ...createPlayingSession(), id: 'restored-active-session' },
  };
  store.setItem(Storage.STORAGE_KEY, JSON.stringify(restored));
  store.setItem('cat-gomoku:v1:restore-epoch', JSON.stringify(1));
  for (let index = store.length - 1; index >= 0; index -= 1) {
    const key = store.key(index);
    if (key?.startsWith('cat-gomoku:v1:session:')) store.removeItem(key);
  }

  await Storage.recordAndSaveResultLocked(
    stale,
    'challenge',
    'loss',
    'stale-result-after-restore',
    store,
  );

  const loaded = Storage.load(store);
  assert.equal(loaded.stats.challenge.losses, 0);
  assert.equal(loaded.session.id, 'restored-active-session');
  assert.equal(loaded.lastDifficulty, 'master');
  assert.equal(loaded.settledSessionIds.includes('stale-result-after-restore'), false);
});

test('結算主進度寫入失敗時保留 pending tombstone 並明確拒絕', async () => {
  const store = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'canonical-quota-result' },
  };
  await Storage.saveLocked(progress, store);
  const failingStore = {
    get length() { return store.length; },
    key(index) { return store.key(index); },
    getItem: store.getItem,
    removeItem: store.removeItem,
    setItem(key, value) {
      if (key === Storage.STORAGE_KEY) throw new Error('quota');
      store.setItem(key, value);
    },
  };

  await assert.rejects(
    Storage.recordAndSaveResultLocked(
      progress,
      'challenge',
      'loss',
      'canonical-quota-result',
      failingStore,
    ),
    /無法保存這局結果/,
  );

  assert.equal(JSON.parse(store.getItem('cat-gomoku:v1:restore-epoch') || '0'), 0);
  const projected = Storage.load(store);
  assert.equal(projected.stats.challenge.losses, 1);
  assert.equal(projected.session, null);
  await Storage.reconcileSettlementsLocked(store);
  assert.equal(Storage.load(store).stats.challenge.losses, 1);
  assert.equal(Storage.load(store).session, null);
});

test('一般棋局的 shadow 與 canonical 都寫入失敗時不會假裝成功', async () => {
  const store = createMemoryStorage();
  const saved = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'keep-existing-session' },
  };
  await Storage.saveLocked(saved, store);
  const changed = {
    ...saved,
    session: { ...createPlayingSession(), id: 'unsaved-new-session' },
  };
  const failingStore = {
    get length() { return store.length; },
    key(index) { return store.key(index); },
    getItem: store.getItem,
    removeItem: store.removeItem,
    setItem(key, value) {
      if (key === Storage.STORAGE_KEY || key.startsWith('cat-gomoku:v1:session:')) {
        throw new Error('quota');
      }
      store.setItem(key, value);
    },
  };

  await assert.rejects(
    Storage.saveLocked(changed, failingStore),
    /無法保存這局結果/,
  );
  assert.equal(Storage.load(store).session.id, 'keep-existing-session');
});

test('applied tombstone 會維持在 50 筆內，避免耗盡儲存空間', async () => {
  const store = createMemoryStorage();
  let progress = Storage.createDefaultProgress();
  for (let index = 0; index < 80; index += 1) {
    const id = `bounded-${index}`;
    progress = {
      ...Storage.load(store),
      session: { ...createPlayingSession(), id },
    };
    await Storage.saveLocked(progress, store);
    progress = await Storage.recordAndSaveResultLocked(
      progress,
      'challenge',
      'win',
      id,
      store,
    );
  }
  const settlementKeys = Array.from({ length: store.length }, (_, index) => store.key(index))
    .filter((key) => key.startsWith('cat-gomoku:v1:settlement:'));
  assert.equal(settlementKeys.length <= 50, true);
  assert.equal(Storage.load(store).stats.challenge.wins, 80);
});

test('無法建立結果 tombstone 時會明確拒絕且不假裝已保存', async () => {
  const baseStore = createMemoryStorage();
  const progress = {
    ...Storage.createDefaultProgress(),
    session: { ...createPlayingSession(), id: 'quota-result' },
  };
  await Storage.saveLocked(progress, baseStore);
  const quotaStore = {
    get length() { return baseStore.length; },
    key(index) { return baseStore.key(index); },
    getItem: baseStore.getItem,
    removeItem: baseStore.removeItem,
    setItem(key, value) {
      if (key.startsWith('cat-gomoku:v1:settlement:')) throw new Error('quota');
      baseStore.setItem(key, value);
    },
  };

  await assert.rejects(
    Storage.recordAndSaveResultLocked(
      progress,
      'challenge',
      'loss',
      'quota-result',
      quotaStore,
    ),
    /無法保全這局結果/,
  );
  assert.equal(Storage.load(baseStore).stats.challenge.losses, 0);
  assert.equal(Storage.load(baseStore).session.id, 'quota-result');
});

test('舊分頁的 50 筆紀錄不會擠掉較新的結算 ID 或讓棋局重複計分', () => {
  const store = createMemoryStorage();
  const target = 'already-settled-target';
  const latest = Storage.createDefaultProgress();
  latest.stats.challenge.losses = 100;
  latest.settledSessionIds = [target, ...Array.from({ length: 49 }, (_, i) => `new-${i}`)];
  Storage.save(latest, store);

  const stale = Storage.createDefaultProgress();
  stale.stats.challenge.losses = 100;
  stale.settledSessionIds = Array.from({ length: 50 }, (_, i) => `old-${i}`);
  stale.session = { ...createPlayingSession(), id: target };
  Storage.save(stale, store);

  let merged = Storage.load(store);
  assert.equal(merged.settledSessionIds.includes(target), true);
  assert.equal(merged.session, null);
  merged = Storage.recordAndSaveResult(merged, 'challenge', 'loss', target, store);
  assert.equal(merged.stats.challenge.losses, 100);
});

test('舊分頁再次保存棋局不會覆蓋另一分頁剛結算的戰績', () => {
  const store = createMemoryStorage();
  Storage.save(Storage.createDefaultProgress(), store);
  const staleTab = Storage.load(store);
  const resultTab = Storage.load(store);
  staleTab.session = { ...createPlayingSession(), id: 'still-playing' };
  resultTab.session = { ...createPlayingSession(), id: 'just-finished' };

  Storage.recordAndSaveResult(resultTab, 'challenge', 'win', 'just-finished', store);
  Storage.save(staleTab, store);

  const merged = Storage.load(store);
  assert.equal(merged.stats.challenge.wins, 1);
  assert.deepEqual(merged.settledSessionIds, ['just-finished']);
  assert.equal(merged.session.id, 'still-playing');
});

test('舊分頁結算時不會清除另一分頁較新的未完成棋局', () => {
  const store = createMemoryStorage();
  const finishedTab = Storage.createDefaultProgress();
  finishedTab.session = { ...createPlayingSession(), id: 'old-finished' };
  const activeTab = {
    ...Storage.createDefaultProgress(),
    playerColor: 'white',
    lastDifficulty: 'master',
  };
  activeTab.session = {
    ...createPlayingSession(),
    id: 'new-active',
    playerColor: 'white',
    aiColor: 'black',
  };
  Storage.save(activeTab, store);

  Storage.recordAndSaveResult(finishedTab, 'challenge', 'loss', 'old-finished', store);

  const merged = Storage.load(store);
  assert.equal(merged.stats.challenge.losses, 1);
  assert.equal(merged.session.id, 'new-active');
  assert.equal(merged.playerColor, 'white');
  assert.equal(merged.lastDifficulty, 'master');
});

test('validateBackup 只接受完整、可安全還原的 v1 進度', () => {
  const valid = {
    ...Storage.createDefaultProgress(),
    lastDifficulty: 'easy',
    playerColor: 'white',
    session: { ...createPlayingSession(), playerColor: 'white', aiColor: 'black' },
  };
  assert.equal(Storage.validateBackup(valid), true);
  assert.equal(Storage.validateBackup({ ...valid, version: 2 }), false);
  assert.equal(Storage.validateBackup({ ...valid, lastDifficulty: 'impossible' }), false);
  assert.equal(Storage.validateBackup({ ...valid, playerColor: 'blue' }), false);
  assert.equal(Storage.validateBackup({ ...valid, stats: { master: valid.stats.master } }), false);
  assert.equal(Storage.validateBackup({ ...valid, session: { ...valid.session, currentTurn: 'white' } }), false);
  assert.equal(Storage.validateBackup({ ...valid, session: { ...valid.session, id: undefined } }), false);
  assert.equal(Storage.validateBackup({ ...valid, settledSessionIds: [42] }), false);
  assert.equal(Storage.validateBackup({
    ...valid,
    session: { ...valid.session, id: '\ud800' },
  }), false);
  assert.equal(Storage.validateBackup(null), false);
});

test('只保留未完成 session，終局資料不會進入備份或續局', () => {
  const session = createWinningSession();
  const terminalProgress = {
    ...Storage.createDefaultProgress(),
    session,
  };
  const valid = Storage.sanitizeProgress(terminalProgress);
  assert.equal(valid.session, null);
  assert.equal(Storage.validateBackup(terminalProgress), false);

  const truncated = {
    ...session,
    winningLine: session.winningLine.slice(1),
  };
  assert.equal(Storage.sanitizeProgress({
    ...Storage.createDefaultProgress(),
    session: truncated,
  }).session, null);
  assert.equal(Storage.sanitizeProgress({
    ...Storage.createDefaultProgress(),
    session: { ...session, winner: 'blue' },
  }).session, null);
});

test('session 棋色必須與進度的玩家棋色一致', () => {
  assert.equal(Storage.sanitizeProgress({
    ...Storage.createDefaultProgress(),
    playerColor: 'white',
    session: createPlayingSession(),
  }).session, null);
});

test('瀏覽器無模組 runtime 公開 CatGomokuStorage 全域介面', () => {
  const store = createMemoryStorage();
  const context = { localStorage: store };
  for (const filename of ['config.js', 'core.js', 'storage.js']) {
    const source = fs.readFileSync(path.join(__dirname, '../js', filename), 'utf8');
    vm.runInNewContext(source, context, { filename });
  }

  assert.equal(typeof context.CatGomokuStorage.load, 'function');
  const progress = context.CatGomokuStorage.createDefaultProgress();
  assert.equal(context.CatGomokuStorage.save(progress), true);
  assert.equal(JSON.parse(store.getItem('cat-gomoku:v1')).version, 1);
});
