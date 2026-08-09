(function initializeZhuyinLevels(root, factory) {
  'use strict';

  const commonJs = typeof module === 'object' && module.exports;
  const groups = commonJs
    ? [
      require('./data/levels-001-100.js'),
      require('./data/levels-101-200.js'),
      require('./data/levels-201-300.js'),
      require('./data/levels-301-400.js'),
      require('./data/levels-401-500.js'),
    ]
    : [
      root.CAT_ZHUYIN_LEVELS_1_100,
      root.CAT_ZHUYIN_LEVELS_101_200,
      root.CAT_ZHUYIN_LEVELS_201_300,
      root.CAT_ZHUYIN_LEVELS_301_400,
      root.CAT_ZHUYIN_LEVELS_401_500,
    ];
  const api = factory(groups);

  if (commonJs) {
    module.exports = api;
  } else {
    root.CAT_ZHUYIN_LEVELS = api.levels;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createLevels(groups) {
  'use strict';

  const isImageVisual = (value) => /\.(?:webp|png|jpe?g|svg)$/i.test(value);
  if (!groups.every(Array.isArray)) {
    throw new TypeError('注音題庫分段載入失敗');
  }

  return Object.freeze({
    isImageVisual,
    levels: Object.freeze(groups.flat()),
  });
});
