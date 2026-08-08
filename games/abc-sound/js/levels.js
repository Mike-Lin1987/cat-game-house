(function (root, factory) {
  const levels = factory();
  if (typeof module === 'object' && module.exports) module.exports = levels;
  else root.ABC_SOUND_LEVELS = levels;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const entries = [
    ['A', 'Apple', '蘋果', 'E', 'emoji', '🍎', '一顆紅色蘋果'],
    ['B', 'Ball', '球', 'P', 'emoji', '⚽', '一顆彩色球'],
    ['C', 'Cat', '貓', 'G', 'emoji', '🐱', '一隻可愛小貓'],
    ['D', 'Dog', '狗', 'T', 'emoji', '🐶', '一隻可愛小狗'],
    ['E', 'Egg', '蛋', 'I', 'emoji', '🥚', '一顆白色雞蛋'],
    ['F', 'Fish', '魚', 'V', 'emoji', '🐟', '一條小魚'],
    ['G', 'Goat', '山羊', 'K', 'emoji', '🐐', '一隻小山羊'],
    ['H', 'Hat', '帽子', 'N', 'emoji', '🎩', '一頂圓帽'],
    ['I', 'Igloo', '冰屋', 'E', 'svg', './assets/igloo.svg', '一間白色冰屋'],
    ['J', 'Juice', '果汁', 'G', 'emoji', '🧃', '一杯果汁'],
    ['K', 'Kite', '風箏', 'C', 'emoji', '🪁', '一只彩色風箏'],
    ['L', 'Lion', '獅子', 'R', 'emoji', '🦁', '一隻可愛獅子'],
    ['M', 'Moon', '月亮', 'N', 'emoji', '🌙', '一彎黃色月亮'],
    ['N', 'Nest', '鳥巢', 'M', 'emoji', '🪺', '一個鳥巢'],
    ['O', 'Octopus', '章魚', 'U', 'emoji', '🐙', '一隻可愛章魚'],
    ['P', 'Pig', '豬', 'B', 'emoji', '🐷', '一隻粉紅小豬'],
    ['Q', 'Queen', '女王', 'K', 'emoji', '👑', '女王的金色皇冠'],
    ['R', 'Rabbit', '兔子', 'L', 'emoji', '🐰', '一隻白兔'],
    ['S', 'Sun', '太陽', 'Z', 'emoji', '☀️', '一顆微笑太陽'],
    ['T', 'Tiger', '老虎', 'D', 'emoji', '🐯', '一隻可愛老虎'],
    ['U', 'Umbrella', '雨傘', 'O', 'emoji', '☂️', '一把彩色雨傘'],
    ['V', 'Van', '廂型車', 'W', 'emoji', '🚐', '一輛小型廂型車'],
    ['W', 'Whale', '鯨魚', 'V', 'emoji', '🐋', '一隻藍色鯨魚'],
    ['X', 'X-ray', 'X 光', 'S', 'svg', './assets/x-ray.svg', '一張簡單手部 X 光圖'],
    ['Y', 'Yo-yo', '溜溜球', 'W', 'emoji', '🪀', '一個彩色溜溜球'],
    ['Z', 'Zebra', '斑馬', 'S', 'emoji', '🦓', '一隻可愛斑馬'],
  ];

  return Object.freeze(entries.map((entry, index) => {
    const [letter, word, meaningZh, distractorLetter, imageType, imageValue, imageAlt] = entry;
    return Object.freeze({
      id: index + 1,
      letter,
      lowercase: letter.toLowerCase(),
      word,
      meaningZh,
      distractorLetter,
      image: Object.freeze({ type: imageType, value: imageValue, alt: imageAlt }),
      letterSpeech: letter,
      wordSpeech: word,
      sentenceSpeech: `${letter} is for ${word}.`,
      hint: letter === 'Q' ? 'Q 常常和 U 一起出現喔！' : '',
    });
  }));
});
