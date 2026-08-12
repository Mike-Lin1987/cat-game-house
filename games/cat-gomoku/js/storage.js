(function initializeCatGomokuStorage(root, factory) {
  'use strict';

  const config = typeof module === 'object' && module.exports
    ? require('./config.js') : root.CAT_GOMOKU_CONFIG;
  const core = typeof module === 'object' && module.exports
    ? require('./core.js') : root.CatGomokuCore;
  const api = factory(root, config, core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CatGomokuStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createStorageApi(root, Config, Core) {
  'use strict';

  const STORAGE_KEY = Config.storageKey;
  const SETTLEMENT_PREFIX = `${STORAGE_KEY}:settlement:`;
  const SESSION_PREFIX = `${STORAGE_KEY}:session:`;
  const RESTORE_EPOCH_KEY = `${STORAGE_KEY}:restore-epoch`;
  const DATA_VERSION = Config.dataVersion;
  const BOARD_SIZE = Config.boardSize;
  const CELL_COUNT = BOARD_SIZE * BOARD_SIZE;
  const DIFFICULTIES = Config.difficulties;
  const COLORS = Object.freeze(['black', 'white']);
  const STATUSES = Object.freeze(['playing']);
  const WRITE_FAILURE = Object.freeze({ storageWriteFailed: true });

  function createDefaultStats() {
    return Object.fromEntries(DIFFICULTIES.map((difficulty) => [difficulty, {
      wins: 0,
      losses: 0,
      draws: 0,
      currentStreak: 0,
      bestStreak: 0,
    }]));
  }

  function createDefaultProgress() {
    return {
      version: DATA_VERSION,
      lastDifficulty: Config.defaultDifficulty,
      playerColor: 'black',
      stats: createDefaultStats(),
      session: null,
      settledSessionIds: [],
      storageEpoch: 0,
    };
  }

  function toCount(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(0, Math.trunc(number)) : 0;
  }

  function sanitizeStat(value) {
    const currentStreak = toCount(value?.currentStreak);
    return {
      wins: toCount(value?.wins),
      losses: toCount(value?.losses),
      draws: toCount(value?.draws),
      currentStreak,
      bestStreak: Math.max(currentStreak, toCount(value?.bestStreak)),
    };
  }

  function sanitizeSettledSessionIds(value) {
    if (!Array.isArray(value)) return [];
    const unique = [];
    for (const id of value) {
      if (typeof id !== 'string' || id.length < 1 || id.length > 128 || unique.includes(id)) continue;
      unique.push(id);
    }
    return unique.slice(-50);
  }

  function decodeCell(value) {
    if (value === null || value === 0) return null;
    if (value === 'black' || value === 1) return 'black';
    if (value === 'white' || value === 2) return 'white';
    return undefined;
  }

  function decodeColor(value) {
    const color = decodeCell(value);
    return color === 'black' || color === 'white' ? color : null;
  }

  function normalizeBoard(value) {
    let cells = value;
    if (Array.isArray(value) && value.length === BOARD_SIZE
      && value.every((row) => Array.isArray(row) && row.length === BOARD_SIZE)) {
      cells = value.flat();
    }
    if (!Array.isArray(cells) || cells.length !== CELL_COUNT) return null;
    const board = cells.map(decodeCell);
    return board.includes(undefined) ? null : board;
  }

  function normalizeCoordinate(value) {
    let row;
    let column;
    if (Array.isArray(value)) [row, column] = value;
    else if (value && typeof value === 'object') {
      row = value.row;
      column = value.column ?? value.col;
    }
    if (!Core.isInsideBoard(row, column)) return null;
    return { row, column };
  }

  function normalizeMove(value) {
    const coordinate = normalizeCoordinate(value);
    const color = decodeColor(value?.color ?? value?.player ?? value?.value);
    return coordinate && color ? { ...coordinate, color } : null;
  }

  function normalizeSession(value, fallbackPlayerColor) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    if (value.size !== undefined && value.size !== BOARD_SIZE) return null;
    const board = normalizeBoard(value.board);
    const rawMoves = value.moves ?? value.history;
    if (!board || !Array.isArray(rawMoves) || rawMoves.length > CELL_COUNT) return null;
    const moves = rawMoves.map(normalizeMove);
    if (moves.some((move) => move === null)) return null;

    const currentTurn = decodeColor(value.currentTurn ?? value.turn);
    if (!currentTurn) return null;
    const providedPlayerColor = value.playerColor === undefined
      ? null : decodeColor(value.playerColor);
    if (value.playerColor !== undefined && providedPlayerColor === null) return null;
    const playerColor = providedPlayerColor || fallbackPlayerColor;
    if (!COLORS.includes(playerColor) || playerColor !== fallbackPlayerColor) return null;
    const providedAiColor = value.aiColor === undefined ? null : decodeColor(value.aiColor);
    if (value.aiColor !== undefined && providedAiColor === null) return null;
    const aiColor = providedAiColor || Core.getOpponentColor(playerColor);
    if (aiColor === playerColor) return null;
    if (!STATUSES.includes(value.status)) return null;

    const derivedLastMove = moves.length > 0 ? moves[moves.length - 1] : null;
    const providedLastMove = value.lastMove === undefined
      ? derivedLastMove
      : (value.lastMove === null ? null : normalizeMove(value.lastMove));
    if ((derivedLastMove === null) !== (providedLastMove === null)
      || (derivedLastMove && (!providedLastMove
        || derivedLastMove.row !== providedLastMove.row
        || derivedLastMove.column !== providedLastMove.column
        || derivedLastMove.color !== providedLastMove.color))) return null;

    if (value.winner !== null && value.winner !== undefined) return null;
    const canonical = Core.deserializeSession({
      size: BOARD_SIZE,
      board,
      currentTurn,
      playerColor,
      aiColor,
      moves,
      status: value.status,
      winner: null,
      winningLine: value.winningLine ?? [],
      lastMove: derivedLastMove,
    });
    if (!canonical || canonical.status !== 'playing') return null;
    const session = Core.serializeSession(canonical);
    if (typeof value.id === 'string' && value.id.length >= 1 && value.id.length <= 128
      && !/[\uD800-\uDFFF]/.test(value.id)) {
      session.id = value.id;
    }
    return value.id === undefined || session.id ? session : null;
  }

  function sanitizeProgress(value) {
    const progress = createDefaultProgress();
    if (!value || typeof value !== 'object' || Array.isArray(value)
      || value.version !== DATA_VERSION) return progress;
    if (DIFFICULTIES.includes(value.lastDifficulty)) {
      progress.lastDifficulty = value.lastDifficulty;
    }
    if (value.playerColor === 'black' || value.playerColor === 'white') {
      progress.playerColor = value.playerColor;
    }
    for (const difficulty of DIFFICULTIES) {
      progress.stats[difficulty] = sanitizeStat(value.stats?.[difficulty]);
    }
    progress.session = normalizeSession(value.session, progress.playerColor);
    progress.settledSessionIds = sanitizeSettledSessionIds(value.settledSessionIds);
    if (Number.isInteger(value.storageEpoch) && value.storageEpoch >= 0) {
      progress.storageEpoch = value.storageEpoch;
    }
    return progress;
  }

  function resolveStorage(storage) {
    if (storage) return storage;
    try {
      return root?.localStorage || null;
    } catch {
      return null;
    }
  }

  function safeWrite(target, progress) {
    try {
      target.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch {
      return false;
    }
  }

  function safeWriteValue(target, key, value) {
    try {
      target.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function safeRemoveValue(target, key) {
    try {
      target.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }

  function encodedRecordKey(prefix, sessionId, storageEpoch = 0) {
    try {
      const generation = Number.isInteger(storageEpoch) && storageEpoch > 0
        ? `${storageEpoch}:` : '';
      return `${prefix}${generation}${encodeURIComponent(sessionId)}`;
    } catch {
      return null;
    }
  }

  function sessionRevision(session) {
    if (!session || !Array.isArray(session.moves)) return null;
    const path = session.moves.map((move) => (
      `${move.row.toString(15)}${move.column.toString(15)}${move.color === 'black' ? 'b' : 'w'}`
    )).join('');
    return `${session.moves.length}-${path || 'empty'}`;
  }

  function encodedSessionSnapshotKey(session, storageEpoch = 0) {
    const base = session?.id && encodedRecordKey(SESSION_PREFIX, session.id, storageEpoch);
    const revision = sessionRevision(session);
    return base && revision ? `${base}:${revision}` : null;
  }

  function storedEntries(target, prefix) {
    const entries = [];
    try {
      for (let index = 0; index < target.length; index += 1) {
        const key = target.key(index);
        if (typeof key !== 'string' || !key.startsWith(prefix)) continue;
        try {
          entries.push({ key, value: JSON.parse(target.getItem(key)) });
        } catch {
          // Ignore a damaged auxiliary record; the canonical progress remains usable.
        }
      }
    } catch {
      return [];
    }
    return entries;
  }

  function normalizeSettlement(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)
      || value.version !== DATA_VERSION
      || typeof value.sessionId !== 'string'
      || value.sessionId.length < 1 || value.sessionId.length > 128
      || /[\uD800-\uDFFF]/.test(value.sessionId)
      || (value.storageEpoch !== undefined
        && (!Number.isInteger(value.storageEpoch) || value.storageEpoch < 0))
      || !DIFFICULTIES.includes(value.difficulty)
      || !['win', 'loss', 'draw'].includes(value.outcome)
      || !Number.isFinite(value.createdAt)
      || !['pending', 'applied'].includes(value.state)) return null;
    return {
      version: DATA_VERSION,
      sessionId: value.sessionId,
      difficulty: value.difficulty,
      outcome: value.outcome,
      createdAt: Math.max(0, Math.trunc(value.createdAt)),
      state: value.state,
      storageEpoch: value.storageEpoch ?? 0,
    };
  }

  function readSettlements(target) {
    return storedEntries(target, SETTLEMENT_PREFIX)
      .map(({ key, value }) => {
        const settlement = normalizeSettlement(value);
        if (!settlement || key !== encodedRecordKey(
          SETTLEMENT_PREFIX,
          settlement.sessionId,
          settlement.storageEpoch,
        )) {
          return null;
        }
        return { key, settlement };
      })
      .filter((entry) => entry !== null)
      .sort((left, right) => left.settlement.createdAt - right.settlement.createdAt
        || left.settlement.sessionId.localeCompare(right.settlement.sessionId));
  }

  function normalizeSessionSnapshot(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)
      || value.version !== DATA_VERSION
      || !DIFFICULTIES.includes(value.lastDifficulty)
      || !COLORS.includes(value.playerColor)
      || (value.restoreEpoch !== undefined
        && (!Number.isInteger(value.restoreEpoch) || value.restoreEpoch < 0))
      || !Number.isFinite(value.updatedAt)) return null;
    const session = normalizeSession(value.session, value.playerColor);
    if (!session?.id) return null;
    return {
      version: DATA_VERSION,
      lastDifficulty: value.lastDifficulty,
      playerColor: value.playerColor,
      session,
      restoreEpoch: value.restoreEpoch ?? 0,
      updatedAt: Math.max(0, Math.trunc(value.updatedAt)),
    };
  }

  function readSessionSnapshots(target) {
    return storedEntries(target, SESSION_PREFIX)
      .map(({ key, value }) => {
        const snapshot = normalizeSessionSnapshot(value);
        if (!snapshot) return null;
        const legacyKey = encodedRecordKey(
          SESSION_PREFIX,
          snapshot.session.id,
          snapshot.restoreEpoch,
        );
        const revisionKey = encodedSessionSnapshotKey(snapshot.session, snapshot.restoreEpoch);
        if (key !== legacyKey && key !== revisionKey) return null;
        return { key, snapshot };
      })
      .filter((entry) => entry !== null)
      .sort((left, right) => left.snapshot.updatedAt - right.snapshot.updatedAt
        || left.snapshot.session.id.localeCompare(right.snapshot.session.id));
  }

  function stageSessionSnapshot(value, target) {
    const progress = sanitizeProgress(value);
    if (!progress.session?.id) return null;
    const snapshot = {
      version: DATA_VERSION,
      lastDifficulty: progress.lastDifficulty,
      playerColor: progress.playerColor,
      session: progress.session,
      restoreEpoch: progress.storageEpoch,
      updatedAt: Date.now(),
    };
    const key = encodedSessionSnapshotKey(progress.session, progress.storageEpoch);
    return key && safeWriteValue(target, key, snapshot) ? { key, snapshot } : null;
  }

  function removeSessionSnapshots(target, sessionId, storageEpoch) {
    if (!sessionId) return;
    for (const { key, snapshot } of readSessionSnapshots(target)) {
      if (snapshot.session.id === sessionId && snapshot.restoreEpoch === storageEpoch) {
        safeRemoveValue(target, key);
      }
    }
  }

  function moveEquals(left, right) {
    return left.row === right.row
      && left.column === right.column
      && left.color === right.color;
  }

  function extendsSession(candidate, baseline) {
    if (!baseline || candidate.id !== baseline.id) return true;
    return candidate.moves.length >= baseline.moves.length
      && baseline.moves.every((move, index) => moveEquals(move, candidate.moves[index]));
  }

  function selectPreferredSnapshot(entries, baselineSession = null) {
    return entries
      .filter(({ snapshot }) => extendsSession(snapshot.session, baselineSession))
      .reduce((preferred, entry) => {
        if (!preferred) return entry;
        const current = preferred.snapshot;
        const candidate = entry.snapshot;
        if (current.session.id === candidate.session.id
          && current.session.moves.length !== candidate.session.moves.length) {
          return candidate.session.moves.length > current.session.moves.length ? entry : preferred;
        }
        if (candidate.updatedAt !== current.updatedAt) {
          return candidate.updatedAt > current.updatedAt ? entry : preferred;
        }
        return candidate.session.id.localeCompare(current.session.id) > 0 ? entry : preferred;
      }, null);
  }

  function readRestoreEpoch(target) {
    try {
      const value = JSON.parse(target.getItem(RESTORE_EPOCH_KEY));
      return Number.isInteger(value) && value >= 0 ? value : 0;
    } catch {
      return 0;
    }
  }

  function stageSettlement(value, difficulty, outcome, sessionId, target) {
    const current = sanitizeProgress(value);
    const resolvedSessionId = typeof sessionId === 'string' ? sessionId : current.session?.id;
    if (!resolvedSessionId || resolvedSessionId.length > 128
      || /[\uD800-\uDFFF]/.test(resolvedSessionId)
      || !DIFFICULTIES.includes(difficulty)
      || !['win', 'loss', 'draw'].includes(outcome)) return null;
    const key = encodedRecordKey(SETTLEMENT_PREFIX, resolvedSessionId, current.storageEpoch);
    if (!key) return null;
    try {
      const existing = normalizeSettlement(JSON.parse(target.getItem(key)));
      if (existing?.sessionId === resolvedSessionId
        && existing.storageEpoch === current.storageEpoch) {
        removeSessionSnapshots(target, resolvedSessionId, current.storageEpoch);
        return { key, settlement: existing };
      }
    } catch {
      // Replace a damaged marker with a valid tombstone below.
    }
    const settlement = {
      version: DATA_VERSION,
      sessionId: resolvedSessionId,
      difficulty,
      outcome,
      createdAt: Date.now(),
      state: 'pending',
      storageEpoch: current.storageEpoch,
    };
    if (!safeWriteValue(target, key, settlement)) return null;
    removeSessionSnapshots(target, resolvedSessionId, current.storageEpoch);
    return { key, settlement };
  }

  function readSanitized(target) {
    try {
      const raw = target.getItem(STORAGE_KEY);
      if (raw === null) return { progress: createDefaultProgress(), raw: null };
      return { progress: sanitizeProgress(JSON.parse(raw)), raw };
    } catch {
      return { progress: createDefaultProgress(), raw: undefined };
    }
  }

  function statTotal(stat) {
    return stat.wins + stat.losses + stat.draws;
  }

  function mergeStoredProgress(latestValue, currentValue) {
    const latest = sanitizeProgress(latestValue);
    const current = sanitizeProgress(currentValue);
    const allSettledSessionIds = [
      ...latest.settledSessionIds,
      ...current.settledSessionIds,
    ];
    const settledSessionIds = sanitizeSettledSessionIds([
      ...current.settledSessionIds,
      ...latest.settledSessionIds,
    ]);
    const stats = {};
    for (const difficulty of DIFFICULTIES) {
      stats[difficulty] = statTotal(current.stats[difficulty]) > statTotal(latest.stats[difficulty])
        ? current.stats[difficulty]
        : latest.stats[difficulty];
    }
    const settledSet = new Set(allSettledSessionIds);
    const currentSession = current.session && !settledSet.has(current.session.id)
      ? current.session : null;
    const latestSession = latest.session && !settledSet.has(latest.session.id)
      ? latest.session : null;
    const session = currentSession || latestSession;
    const sessionOwner = currentSession ? current : latest;
    return {
      ...sessionOwner,
      stats,
      session,
      settledSessionIds,
    };
  }

  function applyAuxiliaryRecords(progressValue, settlements, snapshots, restoreEpoch = 0) {
    let progress = sanitizeProgress(progressValue);
    const activeSettlements = settlements.filter(
      ({ settlement }) => settlement.storageEpoch === restoreEpoch,
    );
    const tombstones = new Set(activeSettlements.map(({ settlement }) => settlement.sessionId));
    for (const { settlement } of activeSettlements) {
      if (settlement.state === 'pending') {
        progress = recordResult(
          progress,
          settlement.difficulty,
          settlement.outcome,
          settlement.sessionId,
        );
      }
    }
    if (progress.session && tombstones.has(progress.session.id)) progress.session = null;
    const latestSnapshot = selectPreferredSnapshot(
      snapshots.filter(({ snapshot }) => snapshot.restoreEpoch === restoreEpoch
        && !tombstones.has(snapshot.session.id)
        && !progress.settledSessionIds.includes(snapshot.session.id)),
      progress.session,
    )?.snapshot;
    if (latestSnapshot) {
      progress = sanitizeProgress({
        ...progress,
        lastDifficulty: latestSnapshot.lastDifficulty,
        playerColor: latestSnapshot.playerColor,
        session: latestSnapshot.session,
      });
    }
    return progress;
  }

  function projectedStoredProgress(target) {
    const restoreEpoch = readRestoreEpoch(target);
    const progress = applyAuxiliaryRecords(
      readSanitized(target).progress,
      readSettlements(target),
      readSessionSnapshots(target),
      restoreEpoch,
    );
    progress.storageEpoch = restoreEpoch;
    return progress;
  }

  function reconcileStoredProgress(target) {
    const settlements = readSettlements(target);
    const previousEpoch = readRestoreEpoch(target);
    const canonicalBefore = readSanitized(target);
    const progress = applyAuxiliaryRecords(
      canonicalBefore.progress,
      settlements,
      readSessionSnapshots(target),
      previousEpoch,
    );
    const activeSettlements = settlements.filter(
      ({ settlement }) => settlement.storageEpoch === previousEpoch,
    );
    const hasPendingSettlements = activeSettlements.some(
      ({ settlement }) => settlement.state === 'pending',
    );
    const nextEpoch = hasPendingSettlements ? previousEpoch + 1 : previousEpoch;
    progress.storageEpoch = nextEpoch;
    if (!safeWrite(target, progress)) {
      return WRITE_FAILURE;
    }
    if (hasPendingSettlements && !safeWriteValue(target, RESTORE_EPOCH_KEY, nextEpoch)) {
      try {
        if (canonicalBefore.raw === null) target.removeItem(STORAGE_KEY);
        else if (typeof canonicalBefore.raw === 'string') {
          target.setItem(STORAGE_KEY, canonicalBefore.raw);
        }
      } catch {
        // Pending tombstones remain readable at the previous epoch even if rollback is blocked.
      }
      return WRITE_FAILURE;
    }
    for (const { key, settlement } of activeSettlements) {
      if (settlement.state === 'pending') {
        safeWriteValue(target, key, { ...settlement, state: 'applied' });
      }
    }
    const protectedSessionIds = new Set(settlements.map(({ settlement }) => settlement.sessionId));
    const snapshots = readSessionSnapshots(target);
    const activeSnapshotKey = selectPreferredSnapshot(
      snapshots.filter(({ snapshot }) => snapshot.restoreEpoch === nextEpoch
        && !protectedSessionIds.has(snapshot.session.id))
      ,
      progress.session,
    )?.key;
    for (const { key } of snapshots) {
      if (key !== activeSnapshotKey) safeRemoveValue(target, key);
    }
    const appliedSettlements = readSettlements(target)
      .filter(({ settlement }) => settlement.state === 'applied');
    const keepApplied = new Set(appliedSettlements.slice(-50).map(({ key }) => key));
    for (const { key } of appliedSettlements) {
      if (!keepApplied.has(key)) safeRemoveValue(target, key);
    }
    return progress;
  }

  function load(storage) {
    const target = resolveStorage(storage);
    if (!target) return createDefaultProgress();
    return projectedStoredProgress(target);
  }

  function save(progress, storage) {
    const target = resolveStorage(storage);
    if (!target) return false;
    const latest = readSanitized(target).progress;
    return safeWrite(target, mergeStoredProgress(latest, progress));
  }

  function recordResult(value, difficulty, outcome, sessionId) {
    const progress = sanitizeProgress(value);
    if (!DIFFICULTIES.includes(difficulty) || !['win', 'loss', 'draw'].includes(outcome)) {
      return progress;
    }
    const id = typeof sessionId === 'string' && sessionId.length >= 1 && sessionId.length <= 128
      ? sessionId
      : progress.session?.id;
    if (!id) {
      return progress;
    }
    if (progress.settledSessionIds.includes(id)) {
      if (progress.session?.id === id) progress.session = null;
      return progress;
    }
    const stat = progress.stats[difficulty];
    if (outcome === 'win') {
      stat.wins += 1;
      stat.currentStreak += 1;
      stat.bestStreak = Math.max(stat.bestStreak, stat.currentStreak);
    } else {
      if (outcome === 'loss') stat.losses += 1;
      else stat.draws += 1;
      stat.currentStreak = 0;
    }
    if (progress.session && (!progress.session.id || progress.session.id === id)) {
      progress.session = null;
    }
    progress.settledSessionIds.push(id);
    progress.settledSessionIds = progress.settledSessionIds.slice(-50);
    return progress;
  }

  function recordAndSaveResult(value, difficulty, outcome, sessionId, storage) {
    const target = resolveStorage(storage);
    if (!target) return recordResult(value, difficulty, outcome, sessionId);
    const latest = readSanitized(target).progress;
    const current = sanitizeProgress(value);
    const merged = mergeStoredProgress(latest, current);
    const resolvedSessionId = typeof sessionId === 'string' ? sessionId : current.session?.id;
    const preserveLatestSession = latest.session && latest.session.id !== resolvedSessionId;
    if (preserveLatestSession) {
      merged.session = latest.session;
      merged.playerColor = latest.playerColor;
      merged.lastDifficulty = latest.lastDifficulty;
    } else {
      merged.session = current.session;
    }
    const updated = recordResult(merged, difficulty, outcome, resolvedSessionId);
    safeWrite(target, updated);
    return updated;
  }

  function resolveLockManager(lockManager) {
    if (lockManager) return lockManager;
    try {
      return root?.navigator?.locks || null;
    } catch {
      return null;
    }
  }

  function withStorageLock(work, lockManager) {
    const manager = resolveLockManager(lockManager);
    if (!manager || typeof manager.request !== 'function') return Promise.resolve(work());
    try {
      return Promise.resolve(manager.request(`${STORAGE_KEY}:write`, work));
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function saveLocked(progress, storage, lockManager) {
    const target = resolveStorage(storage);
    if (!target) return Promise.resolve(false);
    const requested = sanitizeProgress(progress);
    const stagedSession = stageSessionSnapshot(requested, target);
    const persistence = withStorageLock(() => {
      const restoreEpoch = readRestoreEpoch(target);
      const requestedEpoch = requested.storageEpoch;
      if (requestedEpoch !== restoreEpoch) {
        if (stagedSession?.key) safeRemoveValue(target, stagedSession.key);
        return load(target);
      }
      const reconciled = reconcileStoredProgress(target);
      if (reconciled === WRITE_FAILURE) return WRITE_FAILURE;
      if (stagedSession) {
        return reconciled;
      }
      const currentId = requested.session?.id;
      if (requested.session && reconciled.session?.id === currentId
        && !extendsSession(requested.session, reconciled.session)) {
        return reconciled;
      }
      if (!save(requested, target)) return WRITE_FAILURE;
      removeSessionSnapshots(target, currentId, requestedEpoch);
      return load(target);
    }, lockManager);
    return persistence.then((result) => {
      if (result === WRITE_FAILURE) {
        throw new Error('無法保存這局結果，請確認本機儲存空間');
      }
      return result;
    });
  }

  function saveSessionLocked(progress, storage, lockManager) {
    return saveLocked(progress, storage, lockManager);
  }

  function clearSessionLocked(progress, expectedSessionId, storage, lockManager) {
    const target = resolveStorage(storage);
    if (!target) return Promise.resolve(false);
    const requested = sanitizeProgress(progress);
    const resolvedSessionId = typeof expectedSessionId === 'string'
      && expectedSessionId.length >= 1 && expectedSessionId.length <= 128
      && !/[\uD800-\uDFFF]/.test(expectedSessionId)
      ? expectedSessionId : requested.session?.id;
    if (!resolvedSessionId) return Promise.resolve(load(target));
    const persistence = withStorageLock(() => {
      const requestedEpoch = requested.storageEpoch;
      if (requestedEpoch !== readRestoreEpoch(target)) return load(target);
      const canonicalBefore = readSanitized(target);
      const reconciled = reconcileStoredProgress(target);
      if (reconciled === WRITE_FAILURE) return WRITE_FAILURE;
      const currentEpoch = readRestoreEpoch(target);
      if (requestedEpoch !== currentEpoch || reconciled.session?.id !== resolvedSessionId) {
        return reconciled;
      }
      const nextEpoch = currentEpoch + 1;
      const cleared = { ...reconciled, session: null, storageEpoch: nextEpoch };
      if (!safeWrite(target, cleared)) return WRITE_FAILURE;
      if (!safeWriteValue(target, RESTORE_EPOCH_KEY, nextEpoch)) {
        try {
          if (canonicalBefore.raw === null) target.removeItem(STORAGE_KEY);
          else if (typeof canonicalBefore.raw === 'string') {
            target.setItem(STORAGE_KEY, canonicalBefore.raw);
          }
        } catch {
          // The caller receives a failure and can keep the UI state conservative.
        }
        return WRITE_FAILURE;
      }
      removeSessionSnapshots(target, resolvedSessionId, currentEpoch);
      return cleared;
    }, lockManager);
    return persistence.then((result) => {
      if (result === WRITE_FAILURE) throw new Error('無法清除棋局進度，請確認儲存空間後再試');
      return result;
    });
  }

  function reconcileSettlementsLocked(storage, lockManager) {
    const target = resolveStorage(storage);
    if (!target) return Promise.resolve(createDefaultProgress());
    const reconciliation = withStorageLock(() => reconcileStoredProgress(target), lockManager);
    return reconciliation.then(
      () => load(target),
      () => load(target),
    );
  }

  function recordAndSaveResultLocked(
    value,
    difficulty,
    outcome,
    sessionId,
    storage,
    lockManager,
  ) {
    const target = resolveStorage(storage);
    if (!target) return Promise.resolve(recordResult(value, difficulty, outcome, sessionId));
    const current = sanitizeProgress(value);
    if (current.storageEpoch !== readRestoreEpoch(target)) return Promise.resolve(load(target));
    const staged = stageSettlement(current, difficulty, outcome, sessionId, target);
    if (!staged) {
      return Promise.reject(new Error('無法保全這局結果，請確認本機儲存空間'));
    }
    const persistence = withStorageLock(() => {
      const restoreEpoch = readRestoreEpoch(target);
      if (staged.settlement.storageEpoch !== restoreEpoch) {
        try {
          const latest = normalizeSettlement(JSON.parse(target.getItem(staged.key)));
          if (latest?.sessionId === staged.settlement.sessionId
            && latest.storageEpoch === staged.settlement.storageEpoch) {
            safeRemoveValue(target, staged.key);
          }
        } catch {
          // A damaged stale marker is ignored by load and reconciliation.
        }
        return load(target);
      }
      return reconcileStoredProgress(target);
    }, lockManager);
    return persistence.then((result) => {
      if (result === WRITE_FAILURE) {
        throw new Error('無法保存這局結果，請確認本機儲存空間');
      }
      return load(target);
    });
  }

  function isExactStat(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const keys = ['wins', 'losses', 'draws', 'currentStreak', 'bestStreak'];
    return keys.every((key) => Number.isInteger(value[key]) && value[key] >= 0)
      && value.bestStreak >= value.currentStreak;
  }

  function validateBackup(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)
      || value.version !== DATA_VERSION
      || !DIFFICULTIES.includes(value.lastDifficulty)
      || !COLORS.includes(value.playerColor)
      || (value.storageEpoch !== undefined
        && (!Number.isInteger(value.storageEpoch) || value.storageEpoch < 0))
      || !value.stats || typeof value.stats !== 'object' || Array.isArray(value.stats)
      || !DIFFICULTIES.every((difficulty) => isExactStat(value.stats[difficulty]))
      || (value.session !== null && !normalizeSession(value.session, value.playerColor)?.id)
      || !Array.isArray(value.settledSessionIds)
      || value.settledSessionIds.length > 50
      || value.settledSessionIds.some((id) => typeof id !== 'string'
        || id.length < 1 || id.length > 128)
      || new Set(value.settledSessionIds).size !== value.settledSessionIds.length) return false;
    return true;
  }

  return Object.freeze({
    STORAGE_KEY,
    createDefaultProgress,
    sanitizeProgress,
    load,
    save,
    saveLocked,
    saveSessionLocked,
    clearSessionLocked,
    reconcileSettlementsLocked,
    recordResult,
    recordAndSaveResult,
    recordAndSaveResultLocked,
    validateBackup,
  });
});
