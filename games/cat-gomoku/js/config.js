(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CAT_GOMOKU_CONFIG = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const difficultyOptions = Object.freeze([
    Object.freeze({ value: 'novice', label: '新手', note: '適合第一次下五子棋' }),
    Object.freeze({ value: 'easy', label: '輕鬆', note: '會留意基本的攻防' }),
    Object.freeze({ value: 'challenge', label: '挑戰', note: '會預測接下來的局勢' }),
    Object.freeze({ value: 'master', label: '大師', note: '一秒內全力思考' }),
  ]);
  const difficulties = Object.freeze(difficultyOptions.map(({ value }) => value));
  const difficultyLabels = Object.freeze(Object.fromEntries(
    difficultyOptions.map(({ value, label }) => [value, label]),
  ));

  return Object.freeze({
    gameTitle: '貓咪五子棋',
    boardSize: 15,
    defaultDifficulty: 'challenge',
    difficultyOptions,
    difficulties,
    difficultyLabels,
    aiMinThinkMs: 400,
    aiMaxThinkMs: 1000,
    storageKey: 'cat-gomoku:v1',
    dataVersion: 1,
  });
});
