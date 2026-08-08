(function (root, factory) {
  const levels = factory();
  if (typeof module === 'object' && module.exports) module.exports = levels;
  else root.ABC_SOUND_LEVELS = levels;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const entries = [
    ['A', 'Apple', '蘋果', 'E', 'apple', '一顆紅色蘋果'],
    ['B', 'Ball', '球', 'P', 'ball', '一顆彩色球'],
    ['C', 'Cat', '貓', 'G', 'cat', '一隻可愛小貓'],
    ['D', 'Dog', '狗', 'T', 'dog', '一隻可愛小狗'],
    ['E', 'Egg', '蛋', 'I', 'egg', '一顆白色雞蛋'],
    ['F', 'Fish', '魚', 'V', 'fish', '一條小魚'],
    ['G', 'Goat', '山羊', 'K', 'goat', '一隻小山羊'],
    ['H', 'Hat', '帽子', 'N', 'hat', '一頂圓帽'],
    ['I', 'Igloo', '冰屋', 'E', 'igloo', '一間白色冰屋'],
    ['J', 'Juice', '果汁', 'G', 'juice', '一杯果汁'],
    ['K', 'Kite', '風箏', 'C', 'kite', '一只彩色風箏'],
    ['L', 'Lion', '獅子', 'R', 'lion', '一隻可愛獅子'],
    ['M', 'Moon', '月亮', 'N', 'moon', '一彎黃色月亮'],
    ['N', 'Nest', '鳥巢', 'M', 'nest', '一個鳥巢'],
    ['O', 'Octopus', '章魚', 'U', 'octopus', '一隻可愛章魚'],
    ['P', 'Pig', '豬', 'B', 'pig', '一隻粉紅小豬'],
    ['Q', 'Queen', '女王', 'K', 'queen', '一位戴著金色皇冠、穿著彩色禮服的女王'],
    ['R', 'Rabbit', '兔子', 'L', 'rabbit', '一隻白兔'],
    ['S', 'Sun', '太陽', 'Z', 'sun', '一顆微笑太陽'],
    ['T', 'Tiger', '老虎', 'D', 'tiger', '一隻可愛老虎'],
    ['U', 'Umbrella', '雨傘', 'O', 'umbrella', '一把彩色雨傘'],
    ['V', 'Van', '廂型車', 'W', 'van', '一輛小型廂型車'],
    ['W', 'Whale', '鯨魚', 'V', 'whale', '一隻藍色鯨魚'],
    ['X', 'X-ray', 'X 光', 'S', 'x-ray', '一張簡單手部 X 光圖'],
    ['Y', 'Yo-yo', '溜溜球', 'W', 'yoyo', '一個彩色溜溜球'],
    ['Z', 'Zebra', '斑馬', 'S', 'zebra', '一隻可愛斑馬'],
  ];

  return Object.freeze(entries.map((entry, index) => {
    const [letter, word, meaningZh, distractorLetter, imageSlug, imageAlt] = entry;
    return Object.freeze({
      id: index + 1,
      letter,
      lowercase: letter.toLowerCase(),
      word,
      meaningZh,
      distractorLetter,
      image: Object.freeze({
        type: 'webp',
        value: `./assets/words/${imageSlug}.webp`,
        alt: imageAlt,
      }),
      letterSpeech: letter,
      wordSpeech: word,
      sentenceSpeech: `${letter} is for ${word}.`,
      hint: letter === 'Q' ? 'Q 常常和 U 一起出現喔！' : '',
    });
  }));
});
