'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Config = require('../js/config.js');
const Core = require('../js/core.js');
const AI = require('../js/ai.js');

test('all four difficulties choose the center as a legal opening', () => {
  for (const difficulty of Config.difficulties) {
    const state = Core.createInitialState({ playerColor: 'white' });
    const move = AI.chooseMove(state, difficulty, { deadlineMs: 1000, rng: () => 0.5 });

    assert.deepEqual(move, { row: 7, column: 7 });
    assert.equal(Core.isLegalMove(state, move.row, move.column), true);
  }
});

function play(sequence) {
  let state = Core.createInitialState();
  for (const [row, column] of sequence) state = Core.placeMove(state, row, column);
  return state;
}

test('all four difficulties take an immediate win', () => {
  const state = play([
    [3, 3], [3, 2], [3, 4], [0, 0], [3, 5], [0, 2], [3, 6], [0, 4],
  ]);

  for (const difficulty of Config.difficulties) {
    assert.deepEqual(
      AI.chooseMove(state, difficulty, { deadlineMs: 1000, rng: () => 0.5 }),
      { row: 3, column: 7 },
    );
  }
});

test('all four difficulties block the opponent only immediate win', () => {
  const state = play([
    [6, 2], [6, 3], [0, 0], [6, 4], [0, 2], [6, 5], [0, 4], [6, 6],
  ]);

  for (const difficulty of Config.difficulties) {
    assert.deepEqual(
      AI.chooseMove(state, difficulty, { deadlineMs: 1000, rng: () => 0.5 }),
      { row: 6, column: 7 },
    );
  }
});

test('cancellation returns no move without changing the game', () => {
  const state = play([[7, 7]]);
  const before = JSON.stringify(state);

  assert.equal(AI.chooseMove(state, 'master', { shouldCancel: () => true }), null);
  assert.equal(JSON.stringify(state), before);
});

test('novice choices are reproducible through the injected RNG', () => {
  const state = play([[7, 7]]);
  const first = AI.chooseMove(state, 'novice', { rng: () => 0, deadlineMs: 1000 });
  const repeated = AI.chooseMove(state, 'novice', { rng: () => 0, deadlineMs: 1000 });
  const last = AI.chooseMove(state, 'novice', { rng: () => 0.999999, deadlineMs: 1000 });

  assert.deepEqual(repeated, first);
  assert.notDeepEqual(last, first);
  assert.equal(Core.isLegalMove(state, first.row, first.column), true);
  assert.equal(Core.isLegalMove(state, last.row, last.column), true);
});

test('easy extends its strongest open line instead of choosing the first empty cell', () => {
  const state = play([[0, 0], [7, 7], [0, 2], [7, 8], [0, 4]]);
  const move = AI.chooseMove(state, 'easy', { deadlineMs: 1000, rng: () => 0 });

  assert.equal(move.row, 7);
  assert.equal([6, 9].includes(move.column), true);
});

test('master stops an in-progress search when cancellation is requested', () => {
  const state = play([[7, 7], [7, 8], [8, 7], [6, 7], [8, 8], [6, 8]]);
  let checks = 0;
  const move = AI.chooseMove(state, 'master', {
    deadlineMs: 1000,
    shouldCancel: () => {
      checks += 1;
      return checks >= 3;
    },
  });

  assert.equal(move, null);
  assert.equal(checks >= 3, true);
});

test('challenge and master perform a tactical search after heuristic ranking', () => {
  const state = play([[7, 7], [7, 8], [8, 7], [6, 7]]);
  let calls = 0;
  const now = () => {
    calls += 1;
    return calls < 5 ? 0 : 2000;
  };

  const move = AI.chooseMove(state, 'challenge', { deadlineMs: 1000, now });
  assert.equal(Core.isLegalMove(state, move.row, move.column), true);
  assert.equal(calls >= 5, true);
});
