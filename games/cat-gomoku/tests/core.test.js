'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Config = require('../js/config.js');
const Core = require('../js/core.js');

test('creates an empty 15 by 15 game with black to move', () => {
  const state = Core.createInitialState({ playerColor: 'white' });

  assert.equal(Config.boardSize, 15);
  assert.deepEqual(Config.difficulties, ['novice', 'easy', 'challenge', 'master']);
  assert.equal(Config.defaultDifficulty, 'challenge');
  assert.deepEqual(
    Config.difficultyOptions.map(({ value, label }) => [value, label]),
    [['novice', '新手'], ['easy', '輕鬆'], ['challenge', '挑戰'], ['master', '大師']],
  );
  assert.equal(Config.aiMinThinkMs, 400);
  assert.equal(Config.aiMaxThinkMs, 1000);
  assert.equal(Config.storageKey, 'cat-gomoku:v1');
  assert.equal(state.board.length, 225);
  assert.equal(state.board.every((cell) => cell === null), true);
  assert.equal(state.currentTurn, 'black');
  assert.equal(state.playerColor, 'white');
  assert.equal(state.aiColor, 'black');
  assert.equal(state.status, 'playing');
});

test('previews a legal intersection and commits it as the current turn', () => {
  const initial = Core.createInitialState();
  const previewed = Core.setPreview(initial, 7, 7);

  assert.equal(initial.preview, null);
  assert.deepEqual(previewed.preview, { row: 7, column: 7 });
  assert.equal(previewed.board[7 * 15 + 7], null);

  const committed = Core.confirmPreview(previewed);
  assert.equal(committed.board[7 * 15 + 7], 'black');
  assert.equal(committed.currentTurn, 'white');
  assert.equal(committed.preview, null);
  assert.deepEqual(committed.lastMove, { row: 7, column: 7, color: 'black' });
  assert.deepEqual(committed.moves, [{ row: 7, column: 7, color: 'black' }]);
});

test('rejects preview and moves outside the board or on an occupied intersection', () => {
  const initial = Core.createInitialState();
  const afterBlack = Core.placeMove(initial, 7, 7);

  assert.equal(Core.isInsideBoard(0, 0), true);
  assert.equal(Core.isInsideBoard(15, 0), false);
  assert.equal(Core.isLegalMove(afterBlack, 7, 7), false);
  assert.equal(Core.isLegalMove(afterBlack, -1, 0), false);
  assert.equal(Core.setPreview(afterBlack, 7, 7).preview, null);
  assert.deepEqual(Core.placeMove(afterBlack, 7, 7), afterBlack);
  assert.equal(Core.getLegalMoves(afterBlack).length, 224);
});

test('five or more stones in a row wins and exposes the complete winning line', () => {
  let state = Core.createInitialState();
  const sequence = [
    [7, 3], [0, 0], [7, 4], [0, 1], [7, 5], [0, 2], [7, 6], [0, 3], [7, 7],
  ];
  for (const [row, column] of sequence) state = Core.placeMove(state, row, column);

  assert.equal(state.status, 'won');
  assert.equal(state.winner, 'black');
  assert.equal(state.currentTurn, 'white');
  assert.deepEqual(state.winningLine, [
    { row: 7, column: 3 },
    { row: 7, column: 4 },
    { row: 7, column: 5 },
    { row: 7, column: 6 },
    { row: 7, column: 7 },
  ]);
  assert.equal(Core.getLegalMoves(state).length, 0);

  const boardWithSix = state.board.slice();
  boardWithSix[7 * 15 + 8] = 'black';
  assert.equal(Core.getWinningLine(boardWithSix, 7, 8, 'black').length, 6);
});

test('detects vertical and both diagonal winning directions', () => {
  const scenarios = [
    [[1, 0], [{ row: 2, column: 9 }, { row: 3, column: 9 }, { row: 4, column: 9 }, { row: 5, column: 9 }, { row: 6, column: 9 }]],
    [[1, 1], [{ row: 2, column: 3 }, { row: 3, column: 4 }, { row: 4, column: 5 }, { row: 5, column: 6 }, { row: 6, column: 7 }]],
    [[1, -1], [{ row: 2, column: 11 }, { row: 3, column: 10 }, { row: 4, column: 9 }, { row: 5, column: 8 }, { row: 6, column: 7 }]],
  ];

  for (const [, cells] of scenarios) {
    const board = Array(225).fill(null);
    for (const cell of cells) board[cell.row * 15 + cell.column] = 'white';
    const middle = cells[2];
    assert.deepEqual(Core.getWinningLine(board, middle.row, middle.column, 'white'), cells);
  }
});

test('a full board without a line through the final move is a draw', () => {
  const state = Core.createInitialState();
  state.board = Array.from({ length: 225 }, (_, index) => {
    const row = Math.floor(index / 15);
    const column = index % 15;
    return (2 * row + column) % 7 <= 2 ? 'black' : 'white';
  });
  state.board[14 * 15 + 14] = null;
  state.moves = Array.from({ length: 224 }, () => ({ row: 0, column: 0, color: 'white' }));
  state.currentTurn = 'black';

  const completed = Core.placeMove(state, 14, 14);
  assert.equal(completed.status, 'draw');
  assert.equal(completed.winner, null);
  assert.deepEqual(completed.winningLine, []);
  assert.equal(Core.isLegalMove(completed, 0, 0), false);
});

test('session serialization omits preview and rejects inconsistent restored games', () => {
  let state = Core.createInitialState({ playerColor: 'white' });
  state = Core.placeMove(state, 7, 7);
  state = Core.setPreview(state, 8, 8);

  const serialized = Core.serializeSession(state);
  assert.equal(Object.hasOwn(serialized, 'preview'), false);
  assert.deepEqual(Core.deserializeSession(serialized), Core.clearPreview(state));

  const tampered = { ...serialized, board: serialized.board.slice() };
  tampered.board[0] = 'white';
  assert.equal(Core.deserializeSession(tampered), null);
  assert.equal(Core.deserializeSession({}), null);
});

test('browser scripts expose config, Core and AI without modules or dependencies', () => {
  const context = vm.createContext({});
  for (const filename of ['config.js', 'core.js', 'ai.js']) {
    const source = fs.readFileSync(path.join(__dirname, '..', 'js', filename), 'utf8');
    vm.runInContext(source, context, { filename });
  }

  assert.equal(context.CAT_GOMOKU_CONFIG.boardSize, 15);
  const state = context.CatGomokuCore.createInitialState({ playerColor: 'white' });
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.CatGomokuAI.chooseMove(state, 'master', { deadlineMs: 5 }))),
    { row: 7, column: 7 },
  );
});
