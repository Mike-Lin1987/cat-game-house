(function initCatGomokuRenderer(root, factory) {
  const config = typeof module === 'object' && module.exports
    ? require('./config.js') : root.CAT_GOMOKU_CONFIG;
  const api = factory(config);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CatGomokuRenderer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createRendererApi(Config) {
  'use strict';

  const DIFFICULTIES = Config.difficultyOptions;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[character]));
  }

  function statMarkup(stats = {}) {
    return `<dl class="record-strip" aria-label="目前難度戰績">
      <div><dt>勝</dt><dd>${Number(stats.wins) || 0}</dd></div>
      <div><dt>敗</dt><dd>${Number(stats.losses) || 0}</dd></div>
      <div><dt>和</dt><dd>${Number(stats.draws) || 0}</dd></div>
      <div><dt>最佳連勝</dt><dd>${Number(stats.bestStreak) || 0}</dd></div>
    </dl>`;
  }

  function settingsMarkup(progress = {}, view = {}) {
    const selectedDifficulty = progress.lastDifficulty || progress.difficulty
      || Config.defaultDifficulty;
    const selectedColor = progress.playerColor === 'white' ? 'white' : 'black';
    const stats = progress.stats?.[selectedDifficulty] || {};
    const portalHref = escapeHtml(view.portalHref || '../../index.html');
    return `<section class="screen setup-screen" data-screen="setup">
      <header class="topbar">
        <a class="round-link" href="${portalHref}" aria-label="回到遊戲小屋">←</a>
        <div><p class="eyebrow">🐾 棋盤對決</p><h1>貓咪五子棋</h1></div>
        <span class="topbar-spacer" aria-hidden="true"></span>
      </header>
      <div class="setup-hero" aria-hidden="true">
        <span class="hero-cat hero-player">🐱</span><span class="hero-stone black-stone"></span>
        <span class="hero-versus">VS</span>
        <span class="hero-stone white-stone"></span><span class="hero-cat hero-ai">😺</span>
      </div>
      <form class="setup-card" data-setup-form>
        <fieldset class="choice-group difficulty-choice">
          <legend>選擇難度</legend>
          <div class="difficulty-grid">
            ${DIFFICULTIES.map((item) => `<label class="choice-card">
              <input type="radio" name="difficulty" value="${item.value}" ${item.value === selectedDifficulty ? 'checked' : ''}>
              <span><strong>${item.label}</strong><small>${item.note}</small></span>
            </label>`).join('')}
          </div>
        </fieldset>
        <fieldset class="choice-group color-choice">
          <legend>選擇你的棋色</legend>
          <div class="color-grid">
            <label class="choice-card color-card"><input type="radio" name="playerColor" value="black" ${selectedColor === 'black' ? 'checked' : ''}>
              <span class="color-copy"><i class="sample-stone black-stone" aria-hidden="true"></i><b>黑棋</b><small>你先下</small></span></label>
            <label class="choice-card color-card"><input type="radio" name="playerColor" value="white" ${selectedColor === 'white' ? 'checked' : ''}>
              <span class="color-copy"><i class="sample-stone white-stone" aria-hidden="true"></i><b>白棋</b><small>電腦先下</small></span></label>
          </div>
        </fieldset>
        ${statMarkup(stats)}
        <div class="setup-actions">
          <button class="primary-button" type="submit" data-action="start">開始新局</button>
          ${view.hasSession ? '<button class="secondary-button" type="button" data-action="continue">繼續未完成棋局</button>' : ''}
        </div>
      </form>
      <p class="offline-note">單機離線遊玩 · 玩家可自在思考</p>
    </section>`;
  }

  function colorLabel(color) {
    return color === 'white' ? '白棋' : '黑棋';
  }

  function difficultyLabel(value) {
    return Config.difficultyLabels[value] || Config.difficultyLabels[Config.defaultDifficulty];
  }

  function sameCell(first, second) {
    return Boolean(first && second
      && first.row === second.row && first.column === second.column);
  }

  function boardMarkup(state, view = {}) {
    const size = Number(state.size) || Config.boardSize;
    const board = Array.isArray(state.board) ? state.board : Array(size * size).fill(null);
    const locked = !view.reviewBoard && (Boolean(view.aiThinking) || Boolean(view.locked)
      || state.status !== 'playing'
      || state.currentTurn !== state.playerColor);
    const focusCell = view.focusCell || state.preview || state.lastMove || {
      row: Math.floor(size / 2), column: Math.floor(size / 2),
    };
    const winningKeys = new Set((state.winningLine || [])
      .map((cell) => `${cell.row},${cell.column}`));
    const cells = [];

    for (let row = 0; row < size; row += 1) {
      for (let column = 0; column < size; column += 1) {
        const cell = { row, column };
        const stone = board[row * size + column];
        const preview = !stone && sameCell(state.preview, cell);
        const lastMove = sameCell(state.lastMove, cell);
        const winning = winningKeys.has(`${row},${column}`);
        const classes = [
          'board-cell',
          stone ? 'has-stone' : 'is-empty',
          preview ? 'is-preview' : '',
          lastMove ? 'last-move' : '',
          winning ? 'winning-stone' : '',
        ].filter(Boolean).join(' ');
        const shownColor = stone || (preview ? state.playerColor : null);
        const details = shownColor
          ? `${colorLabel(shownColor)}${preview ? '預覽，尚未確認' : ''}${lastMove ? '，最後一手' : ''}${winning ? '，勝利連線' : ''}`
          : '空位';
        const active = row === focusCell.row && column === focusCell.column;
        cells.push(`<button type="button" role="gridcell" id="gomoku-cell-${row}-${column}"
          data-cell="${row},${column}" data-row="${row}" data-column="${column}" class="${classes}"
          tabindex="${active ? '0' : '-1'}" aria-label="第 ${row + 1} 列，第 ${column + 1} 欄，${details}"
          aria-selected="${preview ? 'true' : 'false'}" ${locked ? 'disabled aria-disabled="true"' : ''}>
          ${shownColor ? `<span class="stone stone-${shownColor}" aria-hidden="true"></span>` : ''}
          ${lastMove ? '<span class="last-paw" aria-hidden="true">🐾</span>' : ''}
        </button>`);
      }
    }

    return `<div class="board-frame">
      <div class="board-coordinates coordinate-top" aria-hidden="true"><span>A</span><span>H</span><span>O</span></div>
      <div class="gomoku-board" role="grid" aria-label="${size} 乘 ${size} 五子棋棋盤"
        aria-rowcount="${size}" aria-colcount="${size}" style="--board-size:${size}">
        ${cells.join('')}
      </div>
    </div>`;
  }

  function gameMarkup(state, view = {}) {
    const playerColor = state.playerColor === 'white' ? 'white' : 'black';
    const aiColor = state.aiColor || (playerColor === 'black' ? 'white' : 'black');
    const aiThinking = Boolean(view.aiThinking);
    const interactionLocked = Boolean(view.locked);
    const canConfirm = state.status === 'playing' && !aiThinking && !interactionLocked
      && state.currentTurn === playerColor && Boolean(state.preview);
    const message = view.message || (aiThinking ? '電腦貓咪正在思考…' : '輪到你了');
    const portalHref = escapeHtml(view.portalHref || '../../index.html');
    const resultModalAttributes = view.resultModalOpen
      ? ' inert aria-hidden="true"'
      : (interactionLocked ? ' inert aria-disabled="true"' : '');
    const controls = view.showResultButton
      ? `<p class="move-note">可查看最後一手與發亮標示的勝利連線</p>
        <button class="primary-button show-result-button" type="button" data-action="show-result">返回結果</button>`
      : `<p class="move-note">點選交叉點預覽棋子，再按「確認落子」</p>
        <div class="move-actions" aria-label="落子操作">
          <button class="secondary-button" type="button" data-action="cancel-preview" ${canConfirm ? '' : 'disabled'}>取消預覽</button>
          <button class="primary-button confirm-button" type="button" data-action="confirm-move" ${canConfirm ? '' : 'disabled'}>確認落子</button>
        </div>
        <button class="resign-button" type="button" data-action="resign" ${state.status === 'playing' && !aiThinking && !interactionLocked ? '' : 'disabled'}>認輸</button>`;
    return `<section class="screen game-screen" data-screen="game"${resultModalAttributes}>
      <header class="game-header">
        <button class="round-button" type="button" data-action="back-setup" aria-label="返回遊戲設定">←</button>
        <div class="game-title"><p>貓咪五子棋</p><h1>${difficultyLabel(view.difficulty)}</h1></div>
        <a class="round-link" href="${portalHref}" aria-label="回到遊戲小屋">⌂</a>
      </header>
      <div class="player-strip" aria-label="對局雙方">
        <div class="player-chip is-human"><span class="cat-avatar" aria-hidden="true">🐱</span><span><small>玩家</small><strong>${colorLabel(playerColor)}</strong></span><i class="sample-stone stone-${playerColor}" aria-hidden="true"></i></div>
        <div class="turn-badge ${aiThinking ? 'is-thinking' : ''}" role="status" aria-live="polite">
          <span aria-hidden="true">${aiThinking ? '💭' : '🐾'}</span><strong>${escapeHtml(message)}</strong>
        </div>
        <div class="player-chip is-ai"><i class="sample-stone stone-${aiColor}" aria-hidden="true"></i><span><small>電腦</small><strong>${colorLabel(aiColor)}</strong></span><span class="cat-avatar" aria-hidden="true">😺</span></div>
      </div>
      ${boardMarkup(state, view)}
      ${controls}
    </section>`;
  }

  function resultMarkup(outcome, data = {}) {
    let content = {
      victory: {
        title: '五連勝利！',
        message: '漂亮的一手，貓咪棋士為你歡呼！',
        image: '<img class="result-image" src="assets/victory.webp" alt="貓咪棋士在五子棋盤前慶祝勝利">',
      },
      defeat: {
        title: '這局失敗了',
        message: '電腦貓咪搶先連成五子，再觀察一次就能更進步。',
        image: '<img class="result-image" src="assets/defeat.webp" alt="貓咪棋士在五子棋對局失敗後受到鼓勵">',
      },
      draw: {
        title: '這局和局',
        message: '棋盤已滿，雙方都守得滴水不漏。',
        image: '<div class="draw-art" aria-hidden="true"><span class="sample-stone stone-black"></span><b>🐾</b><span class="sample-stone stone-white"></span></div>',
      },
    }[outcome] || null;
    if (!content) return '';
    if (outcome === 'defeat' && data.reason === 'resign') {
      content = {
        ...content,
        title: '這局先休息',
        message: '已記下這次挑戰，換個策略再回來下得更精彩。',
      };
    }
    const stats = data.stats || {};
    const storageWarning = data.storageError
      ? '<p class="storage-warning" role="alert">儲存空間不足，這次戰績尚未保存；請先釋放瀏覽器空間。</p>'
      : '';
    const portalHref = escapeHtml(data.portalHref || '../../index.html');
    return `<div class="result-backdrop" data-result="${outcome}">
      <section class="result-dialog" role="dialog" aria-modal="true" aria-labelledby="result-title" tabindex="-1">
        ${content.image}
        <p class="result-kicker">${difficultyLabel(data.difficulty)}難度</p>
        <h2 id="result-title">${content.title}</h2>
        <p>${content.message}</p>
        ${storageWarning}
        <dl class="result-stats" aria-label="本難度戰績">
          <div><dt>勝</dt><dd>${Number(stats.wins) || 0}</dd></div>
          <div><dt>敗</dt><dd>${Number(stats.losses) || 0}</dd></div>
          <div><dt>和</dt><dd>${Number(stats.draws) || 0}</dd></div>
          <div><dt>最佳連勝</dt><dd>${Number(stats.bestStreak) || 0}</dd></div>
        </dl>
        <div class="result-actions">
          <button class="secondary-button" type="button" data-action="view-board">查看棋盤</button>
          <button class="primary-button" type="button" data-action="replay">同設定再戰</button>
          <button class="secondary-button" type="button" data-action="back-setup">更換設定</button>
          <a href="${portalHref}">回到遊戲小屋</a>
        </div>
      </section>
    </div>`;
  }

  return Object.freeze({
    DIFFICULTIES,
    boardMarkup,
    colorLabel,
    difficultyLabel,
    escapeHtml,
    gameMarkup,
    resultMarkup,
    settingsMarkup,
  });
});
