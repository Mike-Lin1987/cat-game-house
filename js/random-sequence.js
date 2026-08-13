(function initializeRandomSequence(root, factory) {
  'use strict';

  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CatRandomSequence = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createRandomSequence() {
  'use strict';

  function createSeededRandom(seedValue) {
    let state = Number.isInteger(seedValue) ? seedValue >>> 0 : 0;
    return function nextRandom() {
      state = (state + 0x6D2B79F5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(values, options = {}) {
    if (!Array.isArray(values)) throw new TypeError('洗牌來源必須是陣列');
    const random = typeof options.random === 'function'
      ? options.random
      : Number.isInteger(options.seed)
        ? createSeededRandom(options.seed)
        : Math.random;
    const output = [...values];
    for (let index = output.length - 1; index > 0; index -= 1) {
      const sample = Number(random());
      const bounded = Number.isFinite(sample) ? Math.max(0, Math.min(0.9999999999999999, sample)) : 0;
      const target = Math.floor(bounded * (index + 1));
      [output[index], output[target]] = [output[target], output[index]];
    }
    return output;
  }

  return Object.freeze({ createSeededRandom, shuffle });
});
