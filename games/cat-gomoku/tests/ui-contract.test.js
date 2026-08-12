'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const Renderer = require('../js/renderer.js');
const Config = require('../js/config.js');

const ROOT = path.resolve(__dirname, '..');
const read = (relativePath) => fs.readFileSync(path.join(ROOT, relativePath), 'utf8');

function emptyStats() {
  return Object.fromEntries(['novice', 'easy', 'challenge', 'master'].map((difficulty) => [
    difficulty,
    { wins: 0, losses: 0, draws: 0, currentStreak: 0, bestStreak: 0 },
  ]));
}

test('設定畫面提供四種難度、黑白棋與繼續棋局的公開流程', () => {
  const markup = Renderer.settingsMarkup({
    difficulty: 'challenge',
    playerColor: 'black',
    stats: emptyStats(),
  }, { hasSession: true });

  for (const [value, label] of [
    ['novice', '新手'], ['easy', '輕鬆'], ['challenge', '挑戰'], ['master', '大師'],
  ]) {
    assert.match(markup, new RegExp(`value="${value}"[\\s\\S]*${label}`));
  }
  assert.match(markup, /value="black"[\s\S]*黑棋/);
  assert.match(markup, /value="white"[\s\S]*白棋/);
  assert.match(markup, /data-action="start"/);
  assert.match(markup, /data-action="continue"/);
  assert.doesNotMatch(markup, /倒數|玩家時間|思考時間/);
  for (const option of Config.difficultyOptions) {
    assert.match(markup, new RegExp(`value="${option.value}"[\\s\\S]*${option.note}`));
  }
});

test('棋局畫面以 225 個可存取交叉點呈現棋子、預覽、最後一手與操作列', () => {
  const board = Array(225).fill(null);
  board[0] = 'black';
  board[16] = 'white';
  const state = {
    size: 15,
    board,
    currentTurn: 'black',
    playerColor: 'black',
    aiColor: 'white',
    preview: { row: 2, column: 2 },
    moves: [
      { row: 0, column: 0, color: 'black' },
      { row: 1, column: 1, color: 'white' },
    ],
    status: 'playing',
    winner: null,
    winningLine: [{ row: 0, column: 0 }],
    lastMove: { row: 1, column: 1, color: 'white' },
  };
  const markup = Renderer.gameMarkup(state, {
    difficulty: 'challenge',
    aiThinking: false,
    focusCell: { row: 7, column: 7 },
    message: '輪到你了',
  });

  assert.match(markup, /role="grid"[^>]*aria-label="15 乘 15 五子棋棋盤"/);
  assert.equal((markup.match(/role="gridcell"/g) || []).length, 225);
  assert.match(markup, /aria-label="第 1 列，第 1 欄，黑棋/);
  assert.match(markup, /id="gomoku-cell-7-7"[^>]*tabindex="0"/);
  assert.match(markup, /data-cell="2,2"[^>]*is-preview/);
  assert.match(markup, /data-cell="1,1"[^>]*last-move/);
  assert.match(markup, /class="last-paw"/);
  assert.match(markup, /data-cell="0,0"[^>]*winning-stone/);
  assert.match(markup, /data-action="cancel-preview"/);
  assert.match(markup, /data-action="confirm-move"/);
  assert.match(markup, /data-action="resign"/);
  assert.doesNotMatch(markup, /data-action="undo"|悔棋/);
  assert.match(markup, /role="status"[\s\S]*輪到你了/);
  assert.match(markup, /玩家[\s\S]*黑棋[\s\S]*電腦[\s\S]*白棋/);

  const thinkingMarkup = Renderer.gameMarkup({
    ...state, currentTurn: 'white', preview: null,
  }, { difficulty: 'challenge', aiThinking: true, focusCell: { row: 1, column: 1 } });
  assert.equal((thinkingMarkup.match(/role="gridcell"[\s\S]*? disabled/g) || []).length, 225);
  assert.match(thinkingMarkup, /data-action="confirm-move" disabled/);
  assert.match(thinkingMarkup, /data-action="resign" disabled/);
});

test('勝敗結果使用本機 GPT Image，和局提供不誤導的中性結果', () => {
  const victory = Renderer.resultMarkup('victory', { difficulty: 'challenge', stats: { wins: 3, losses: 1, draws: 0, currentStreak: 2, bestStreak: 2 } });
  const defeat = Renderer.resultMarkup('defeat', { difficulty: 'challenge', stats: { wins: 3, losses: 2, draws: 0, currentStreak: 0, bestStreak: 2 } });
  const resigned = Renderer.resultMarkup('defeat', { reason: 'resign', difficulty: 'challenge', stats: { wins: 3, losses: 2, draws: 0, currentStreak: 0, bestStreak: 2 } });
  const storageError = Renderer.resultMarkup('defeat', { storageError: true, difficulty: 'challenge', stats: {} });
  const draw = Renderer.resultMarkup('draw', { difficulty: 'challenge', stats: { wins: 3, losses: 2, draws: 1, currentStreak: 0, bestStreak: 2 } });

  assert.match(victory, /assets\/victory\.webp/);
  assert.match(victory, /alt="[^\"]*勝利[^\"]*"/);
  assert.match(defeat, /assets\/defeat\.webp/);
  assert.match(defeat, /alt="[^\"]*失敗[^\"]*"/);
  assert.match(resigned, /這局先休息/);
  assert.doesNotMatch(resigned, /搶先連成五子/);
  assert.match(storageError, /role="alert"/);
  assert.match(storageError, /戰績尚未保存/);
  assert.doesNotMatch(draw, /assets\/(?:victory|defeat)\.webp/);
  assert.match(draw, /和局/);
  for (const markup of [victory, defeat, draw]) {
    assert.match(markup, /role="dialog"/);
    assert.match(markup, /data-action="replay"/);
    assert.match(markup, /data-action="back-setup"/);
    assert.match(markup, /data-action="view-board"/);
    assert.match(markup, /href="\.\.\/\.\.\/index\.html"/);
  }

  const boardReview = Renderer.gameMarkup({
    size: 15,
    board: Array(225).fill(null),
    currentTurn: 'white',
    playerColor: 'black',
    aiColor: 'white',
    preview: null,
    moves: [],
    status: 'resigned',
    winner: 'white',
    winningLine: [],
    lastMove: null,
  }, { difficulty: 'challenge', showResultButton: true });
  assert.match(boardReview, /data-action="show-result"/);
  const modalBoard = Renderer.gameMarkup({
    size: 15,
    board: Array(225).fill(null),
    currentTurn: 'white',
    playerColor: 'black',
    aiColor: 'white',
    preview: null,
    moves: [],
    status: 'won',
    winner: 'white',
    winningLine: [],
    lastMove: null,
  }, { difficulty: 'challenge', resultModalOpen: true });
  assert.match(modalBoard, /data-screen="game" inert aria-hidden="true"/);
  const settlingBoard = Renderer.gameMarkup({
    size: 15,
    board: Array(225).fill(null),
    currentTurn: 'white',
    playerColor: 'black',
    aiColor: 'white',
    moves: [],
    status: 'won',
    winner: 'black',
    preview: null,
    winningLine: [],
    lastMove: null,
  }, { difficulty: 'challenge', locked: true });
  assert.match(settlingBoard, /data-screen="game" inert aria-disabled="true"/);
  assert.match(settlingBoard, /data-action="resign" disabled/);
});

test('瀏覽器 app 可由 file 直接載入，提供鍵盤、認輸確認與可取消的 AI 視覺節奏', () => {
  const html = read('index.html');
  const app = read('js/app.js');
  const runtime = `${html}\n${read('js/renderer.js')}\n${app}`;

  assert.doesNotMatch(runtime, /type=["']module|\bfetch\s*\(|https?:\/\/|^\s*(?:import|export)\s/m);
  for (const source of ['config.js', 'core.js', 'ai.js', 'storage.js', 'renderer.js', 'app.js']) {
    assert.match(html, new RegExp(`<script defer src="js/${source.replace('.', '\\.')}"`));
  }
  assert.match(html, /<main[^>]*id="gomoku-app"/);
  assert.match(html, /<dialog[^>]*data-resign-dialog/);
  assert.match(html, /data-action="confirm-resign"/);
  for (const key of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter']) {
    assert.match(app, new RegExp(key));
  }
  assert.match(app, /event\.key === ' '/);
  assert.match(app, /aiMinThinkMs/);
  assert.match(app, /aiMaxThinkMs/);
  assert.match(app, /const deadlineMs = Math\.max\(0, Config\.aiMaxThinkMs - \(Date\.now\(\) - startedAt\)\)/);
  assert.match(app, /setTimeout/);
  assert.match(app, /aiRequestToken/);
  assert.match(app, /shouldCancel/);
  assert.match(app, /screen === 'result' && event\.key === 'Tab'/);
  assert.equal(
    (app.match(/if \(screen === 'settling' \|\| persistenceBusy\) return;/g) || []).length,
    5,
  );
  assert.match(app, /querySelectorAll\('button, a\[href\]'\)/);
  assert.match(app, /const reviewingBoard = screen === 'review'/);
  assert.match(app, /!reviewingBoard && \(event\.key === 'Enter'/);
  assert.match(app, /Storage\.sanitizeProgress/);
  assert.match(app, /let gameId = progress\.session\?\.id \|\| createGameId\(\)/);
  assert.match(app, /gameId = progress\.session\?\.id \|\| createGameId\(\)/);
  assert.match(app, /預覽第 \$\{row \+ 1\} 列，第 \$\{column \+ 1\} 欄/);
  assert.match(app, /電腦落在第 \$\{move\.row \+ 1\} 列，第 \$\{move\.column \+ 1\} 欄/);
  assert.doesNotMatch(`${html}\n${app}`, /data-action="undo"|悔棋/);
});

test('木質 15×15 交叉點棋盤支援 320px、清楚預覽與 reduced motion', () => {
  const css = read('css/app.css');
  assert.match(css, /overflow-x:\s*hidden/);
  assert.match(css, /\.gomoku-board\s*\{[\s\S]*display:\s*grid/);
  assert.match(css, /grid-template-columns:\s*repeat\(var\(--board-size\),\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /\.gomoku-board\s*\{[\s\S]*aspect-ratio:\s*1/);
  assert.match(css, /\.board-cell::before/);
  assert.match(css, /\.board-cell::after/);
  assert.match(css, /\.is-preview[\s\S]*opacity:/);
  assert.match(css, /\.winning-stone/);
  assert.match(css, /@media\s*\(max-width:\s*350px\)/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
