(function initCatGomokuApp(root, document) {
  'use strict';

  const Config = root.CAT_GOMOKU_CONFIG;
  const Core = root.CatGomokuCore;
  const AI = root.CatGomokuAI;
  const Storage = root.CatGomokuStorage;
  const Renderer = root.CatGomokuRenderer;
  const PORTAL_HREF = root.location.protocol === 'file:' ? '../../index.html' : '../../';
  const appRoot = document.getElementById('gomoku-app');
  const announcer = document.getElementById('gomoku-announcer');
  const resignDialog = document.querySelector('[data-resign-dialog]');
  const resignTitle = document.querySelector('[data-resign-title]');
  const resignMessage = document.querySelector('[data-resign-message]');

  if (!Config || !Core || !AI || !Storage || !Renderer || !appRoot) {
    if (appRoot) appRoot.innerHTML = '<p class="runtime-error">遊戲載入不完整，請重新開啟頁面。</p>';
    return;
  }

  const defaultProgress = () => (Storage.createDefaultProgress
    ? Storage.createDefaultProgress()
    : { version: Config.dataVersion, lastDifficulty: Config.defaultDifficulty, playerColor: 'black', stats: {}, session: null });

  let progress;
  try {
    progress = Storage.load?.() || defaultProgress();
  } catch (_error) {
    progress = defaultProgress();
  }

  let state = null;
  let screen = 'setup';
  let difficulty = progress.lastDifficulty || Config.defaultDifficulty;
  let playerColor = progress.playerColor === 'white' ? 'white' : 'black';
  let focusCell = { row: 7, column: 7 };
  let aiThinking = false;
  let aiRequestToken = 0;
  let resultType = null;
  let resultReason = null;
  let resultStorageError = false;
  let pendingConfirm = null;
  let pendingNewGame = null;
  let persistenceBusy = false;
  let gameId = progress.session?.id || createGameId();

  function createGameId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    root.setTimeout(() => { announcer.textContent = message; }, 0);
  }

  function cloneForSession(value) {
    if (Core.serializeSession) return Core.serializeSession(value);
    return JSON.parse(JSON.stringify(value));
  }

  function restoreSession(value) {
    if (!value) return null;
    if (Core.deserializeSession) return Core.deserializeSession(value);
    return Array.isArray(value.board) && value.board.length === Config.boardSize * Config.boardSize
      ? JSON.parse(JSON.stringify(value)) : null;
  }

  async function saveProgress() {
    try {
      const save = Storage.saveSessionLocked || Storage.saveLocked || Storage.save;
      const saved = await Promise.resolve(save?.(progress));
      if (saved && typeof saved === 'object') progress = saved;
      return saved !== false;
    } catch (_error) {
      // LocalStorage 可能在隱私模式不可用；棋局仍可於目前頁面繼續。
      return false;
    }
  }

  async function saveSession() {
    if (screen !== 'game' || !state || state.status !== 'playing') return false;
    const session = { ...cloneForSession(state), id: gameId };
    const nextProgress = {
      ...progress, lastDifficulty: difficulty, playerColor, session,
    };
    progress = Storage.sanitizeProgress
      ? Storage.sanitizeProgress(nextProgress)
      : nextProgress;
    return saveProgress();
  }

  async function clearSession() {
    const expectedSessionId = progress.session?.id || gameId;
    if (Storage.clearSessionLocked) {
      try {
        const cleared = await Storage.clearSessionLocked(progress, expectedSessionId);
        if (cleared && typeof cleared === 'object') progress = cleared;
        return cleared !== false;
      } catch (_error) {
        return false;
      }
    }
    progress = { ...progress, session: null };
    return saveProgress();
  }

  function messageForTurn() {
    if (!state) return '';
    if (aiThinking) return '電腦貓咪正在思考…';
    if (state.status !== 'playing') return '這局已結束';
    return state.currentTurn === state.playerColor ? '輪到你了' : '等待電腦落子';
  }

  function render(options = {}) {
    const interactionLocked = screen === 'settling' || persistenceBusy;
    appRoot.setAttribute('aria-busy', aiThinking || interactionLocked ? 'true' : 'false');
    if (interactionLocked) {
      appRoot.setAttribute('inert', '');
      appRoot.setAttribute('aria-disabled', 'true');
    } else {
      appRoot.removeAttribute('inert');
      appRoot.removeAttribute('aria-disabled');
    }
    if (screen === 'setup' || !state) {
      appRoot.innerHTML = Renderer.settingsMarkup(progress, {
        hasSession: Boolean(progress.session),
        portalHref: PORTAL_HREF,
      });
      return;
    }
    appRoot.innerHTML = Renderer.gameMarkup(state, {
      aiThinking,
      difficulty,
      focusCell,
      message: messageForTurn(),
      portalHref: PORTAL_HREF,
      resultModalOpen: screen === 'result',
      reviewBoard: screen === 'review',
      showResultButton: screen === 'review' && Boolean(resultType),
      locked: interactionLocked,
    });
    if (screen === 'result' && resultType) {
      const stats = progress.stats?.[difficulty] || {};
      appRoot.insertAdjacentHTML('beforeend', Renderer.resultMarkup(resultType, {
        difficulty,
        reason: resultReason,
        storageError: resultStorageError,
        stats,
        portalHref: PORTAL_HREF,
      }));
      if (options.focusResult) {
        root.setTimeout(() => appRoot.querySelector('.result-dialog')?.focus(), 0);
      }
    } else if (options.focusBoard) {
      root.setTimeout(() => {
        appRoot.querySelector(`#gomoku-cell-${focusCell.row}-${focusCell.column}`)?.focus();
      }, 0);
    }
  }

  async function persistCurrentSession(renderOptions = {}) {
    persistenceBusy = true;
    render();
    try {
      return await saveSession();
    } finally {
      persistenceBusy = false;
      render(renderOptions);
    }
  }

  async function startNewGame(options = {}) {
    cancelAi();
    difficulty = Config.difficulties.includes(options.difficulty) ? options.difficulty : difficulty;
    playerColor = options.playerColor === 'white' ? 'white' : 'black';
    progress = { ...progress, lastDifficulty: difficulty, playerColor, session: null };
    state = Core.createInitialState({ playerColor });
    focusCell = { row: 7, column: 7 };
    screen = 'game';
    resultType = null;
    resultReason = null;
    resultStorageError = false;
    gameId = createGameId();
    await persistCurrentSession();
    announce(`新對局開始，你使用${Renderer.colorLabel(playerColor)}`);
    if (state.currentTurn === state.aiColor) scheduleAiTurn();
  }

  async function continueGame() {
    const restored = restoreSession(progress.session);
    if (!restored || restored.status !== 'playing') {
      persistenceBusy = true;
      render();
      try {
        await clearSession();
      } finally {
        persistenceBusy = false;
        render();
      }
      announce('保存的棋局無法恢復，請開始新局');
      return;
    }
    state = restored;
    difficulty = progress.lastDifficulty || Config.defaultDifficulty;
    playerColor = state.playerColor;
    focusCell = state.lastMove
      ? { row: state.lastMove.row, column: state.lastMove.column }
      : { row: 7, column: 7 };
    screen = 'game';
    resultType = null;
    resultReason = null;
    resultStorageError = false;
    gameId = progress.session?.id || createGameId();
    render({ focusBoard: true });
    announce('已繼續未完成棋局');
    if (state.currentTurn === state.aiColor) scheduleAiTurn();
  }

  function cancelAi() {
    aiRequestToken += 1;
    aiThinking = false;
  }

  function scheduleAiTurn(turnStartedAt = Date.now()) {
    if (!state || state.status !== 'playing' || state.currentTurn !== state.aiColor) return;
    const token = ++aiRequestToken;
    const startedAt = Number.isFinite(turnStartedAt) ? turnStartedAt : Date.now();
    aiThinking = true;
    render();
    announce('電腦貓咪正在思考');

    root.setTimeout(() => {
      const shouldCancel = () => token !== aiRequestToken
        || screen !== 'game' || !state || state.status !== 'playing';
      if (shouldCancel()) return;
      let move = null;
      if (state.moves.length === 0 && state.aiColor === 'black') {
        const center = Math.floor(Config.boardSize / 2);
        move = { row: center, column: center };
      } else {
        const deadlineMs = Math.max(0, Config.aiMaxThinkMs - (Date.now() - startedAt));
        move = AI.chooseMove(state, difficulty, {
          deadlineMs,
          shouldCancel,
          now: Date.now,
        });
      }
      if (shouldCancel()) return;
      const elapsed = Date.now() - startedAt;
      const visualDelay = Math.max(0, Config.aiMinThinkMs - elapsed);
      root.setTimeout(async () => {
        if (shouldCancel()) return;
        aiThinking = false;
        if (move) state = Core.placeMove(state, move.row, move.column, state.aiColor);
        if (!move) {
          render();
          announce('電腦找不到合法落子');
          return;
        }
        focusCell = { row: move.row, column: move.column };
        if (state.status === 'playing') {
          await persistCurrentSession({ focusBoard: true });
          announce(`電腦落在第 ${move.row + 1} 列，第 ${move.column + 1} 欄`);
        } else {
          void settleFinishedGame();
        }
      }, visualDelay);
    }, 16);
  }

  async function recordOutcome(outcome) {
    const persistentResult = Storage.recordAndSaveResultLocked || Storage.recordAndSaveResult;
    if (persistentResult) {
      try {
        const updated = await Promise.resolve(
          persistentResult(progress, difficulty, outcome, gameId),
        );
        if (updated && typeof updated === 'object') progress = updated;
        return true;
      } catch (_error) {
        const updated = Storage.recordResult?.(progress, difficulty, outcome, gameId);
        if (updated && typeof updated === 'object') progress = updated;
        return false;
      }
    }
    if (Storage.recordResult) {
      const updated = Storage.recordResult(progress, difficulty, outcome, gameId);
      if (updated && typeof updated === 'object') progress = updated;
    } else {
      progress = { ...progress, session: null };
    }
    return saveProgress();
  }

  async function settleFinishedGame() {
    cancelAi();
    screen = 'settling';
    render();
    resultReason = null;
    resultStorageError = false;
    let saved = true;
    if (state.status === 'draw') {
      resultType = 'draw';
      saved = await recordOutcome('draw');
    } else if (state.winner === state.playerColor) {
      resultType = 'victory';
      saved = await recordOutcome('win');
    } else {
      resultType = 'defeat';
      saved = await recordOutcome('loss');
    }
    resultStorageError = !saved;
    screen = 'result';
    render({ focusResult: true });
    announce(saved
      ? (resultType === 'victory' ? '你獲勝了' : resultType === 'defeat' ? '這局失敗了' : '這局和局')
      : '這局已結束，但儲存空間不足，戰績尚未保存');
  }

  async function confirmPlayerMove() {
    if (!state || aiThinking || state.status !== 'playing'
      || state.currentTurn !== state.playerColor || !state.preview) return;
    const previousMoves = state.moves.length;
    const confirmedAt = Date.now();
    state = Core.confirmPreview(state);
    if (state.moves.length === previousMoves) return;
    focusCell = { row: state.lastMove.row, column: state.lastMove.column };
    if (state.status !== 'playing') {
      await settleFinishedGame();
      return;
    }
    const persistence = persistCurrentSession();
    scheduleAiTurn(confirmedAt);
    await persistence;
  }

  function previewCell(row, column) {
    if (!state || aiThinking || state.status !== 'playing'
      || state.currentTurn !== state.playerColor) return;
    state = Core.setPreview(state, row, column);
    focusCell = { row, column };
    render();
    appRoot.querySelector(`#gomoku-cell-${row}-${column}`)?.focus();
    if (state.preview) announce(`預覽第 ${row + 1} 列，第 ${column + 1} 欄`);
  }

  function getSetupOptions() {
    const form = appRoot.querySelector('[data-setup-form]');
    return {
      difficulty: form?.elements.difficulty?.value || difficulty,
      playerColor: form?.elements.playerColor?.value || playerColor,
    };
  }

  function openResignConfirmation(type, options = null) {
    pendingConfirm = type;
    pendingNewGame = options;
    const abandoning = type === 'abandon';
    resignTitle.textContent = abandoning ? '放棄目前棋局？' : '確定要認輸嗎？';
    resignMessage.textContent = abandoning
      ? '開始新局會把目前對局記為失敗。'
      : '這一局會記為失敗，之後仍可再次挑戰。';
    const confirmButton = resignDialog.querySelector('[data-action="confirm-resign"]');
    confirmButton.textContent = abandoning ? '放棄並開始新局' : '確認認輸';
    if (typeof resignDialog.showModal === 'function') resignDialog.showModal();
    else resignDialog.setAttribute('open', '');
  }

  async function confirmResignOrAbandon() {
    if (screen === 'settling' || persistenceBusy) return;
    const type = pendingConfirm;
    const options = pendingNewGame;
    pendingConfirm = null;
    pendingNewGame = null;
    cancelAi();
    if (state?.status === 'playing') {
      state = {
        ...Core.clearPreview(state),
        status: 'resigned',
        winner: state.aiColor,
        winningLine: [],
      };
    }
    if (state?.status === 'resigned' || progress.session) {
      screen = 'settling';
      render();
      const saved = await recordOutcome('loss');
      resultStorageError = !saved;
      if (!saved) {
        resultType = 'defeat';
        resultReason = 'resign';
        screen = 'result';
        render({ focusResult: true });
        announce('已認輸，但儲存空間不足，這次戰績尚未保存');
        return;
      }
    }
    if (type === 'abandon' && options) {
      await startNewGame(options);
      return;
    }
    resultType = 'defeat';
    resultReason = 'resign';
    screen = 'result';
    render({ focusResult: true });
    announce('你已認輸，這局記為失敗');
  }

  async function returnToSetup() {
    cancelAi();
    persistenceBusy = true;
    render();
    try {
      await saveSession();
    } finally {
      screen = 'setup';
      resultType = null;
      resultReason = null;
      resultStorageError = false;
      persistenceBusy = false;
      render();
    }
  }

  appRoot.addEventListener('submit', (event) => {
    if (screen === 'settling' || persistenceBusy) return;
    if (!event.target.matches('[data-setup-form]')) return;
    event.preventDefault();
    const options = getSetupOptions();
    if (progress.session) openResignConfirmation('abandon', options);
    else void startNewGame(options);
  });

  appRoot.addEventListener('click', (event) => {
    if (screen === 'settling' || persistenceBusy) return;
    const cell = event.target.closest('[data-cell]');
    if (cell) {
      previewCell(Number(cell.dataset.row), Number(cell.dataset.column));
      return;
    }
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'continue') void continueGame();
    else if (action === 'cancel-preview' && !aiThinking) {
      state = Core.clearPreview(state);
      render();
      announce('已取消落子預覽');
    } else if (action === 'confirm-move') void confirmPlayerMove();
    else if (action === 'resign' && !aiThinking) openResignConfirmation('resign');
    else if (action === 'view-board' && resultType) {
      screen = 'review';
      focusCell = state?.lastMove
        ? { row: state.lastMove.row, column: state.lastMove.column }
        : focusCell;
      render({ focusBoard: true });
      announce('正在查看終局棋盤');
    } else if (action === 'show-result' && resultType) {
      screen = 'result';
      render({ focusResult: true });
      announce('返回對局結果');
    }
    else if (action === 'replay') void startNewGame({ difficulty, playerColor });
    else if (action === 'back-setup') void returnToSetup();
  });

  appRoot.addEventListener('keydown', (event) => {
    if (screen === 'settling' || persistenceBusy) return;
    if (screen === 'result' && event.key === 'Tab') {
      const dialog = appRoot.querySelector('.result-dialog');
      const focusable = Array.from(dialog?.querySelectorAll('button, a[href]') || []);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === dialog || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    const cell = event.target.closest('[data-cell]');
    const reviewingBoard = screen === 'review';
    if (!cell || (!reviewingBoard && screen !== 'game') || aiThinking) return;
    const row = Number(cell.dataset.row);
    const column = Number(cell.dataset.column);
    const directions = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
    };
    if (directions[event.key]) {
      event.preventDefault();
      const [rowStep, columnStep] = directions[event.key];
      focusCell = {
        row: Math.max(0, Math.min(Config.boardSize - 1, row + rowStep)),
        column: Math.max(0, Math.min(Config.boardSize - 1, column + columnStep)),
      };
      render();
      appRoot.querySelector(`#gomoku-cell-${focusCell.row}-${focusCell.column}`)?.focus();
    } else if (!reviewingBoard && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      previewCell(row, column);
    }
  });

  resignDialog?.addEventListener('click', (event) => {
    if (screen === 'settling' || persistenceBusy) return;
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'confirm-resign') void confirmResignOrAbandon();
    else if (action === 'cancel-resign') {
      pendingConfirm = null;
      pendingNewGame = null;
    }
  });

  async function initialize() {
    persistenceBusy = true;
    render();
    try {
      const reconcile = Storage.reconcileSettlementsLocked;
      if (reconcile) {
        const latest = await Promise.resolve(reconcile());
        if (latest && typeof latest === 'object') progress = latest;
      } else {
        await saveProgress();
      }
      difficulty = progress.lastDifficulty || difficulty;
      playerColor = progress.playerColor === 'white' ? 'white' : 'black';
      gameId = progress.session?.id || gameId;
    } finally {
      persistenceBusy = false;
      render();
    }
  }

  void initialize();
})(window, document);
