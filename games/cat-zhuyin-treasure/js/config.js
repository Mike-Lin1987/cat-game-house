(function initializeZhuyinConfig(root, factory) {
  'use strict';

  const config = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  } else {
    root.CAT_ZHUYIN_CONFIG = config;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createConfig() {
  'use strict';

  const TOTAL_LEVELS = 500;
  const ORIGINAL_STORAGE_KEY = 'cat-zhuyin-treasure:v1';
  const LEGACY_STORAGE_KEY = 'cat-zhuyin-treasure:v2';
  const LEGACY_STORAGE_KEYS = Object.freeze([LEGACY_STORAGE_KEY, ORIGINAL_STORAGE_KEY]);
  const STORAGE_KEY = 'cat-zhuyin-treasure:v3';

  const ACCESSORIES = Object.freeze([
    ['hat', '探險帽'], ['scarf', '紅領巾'], ['backpack', '探險書包'], ['glasses', '圓眼鏡'], ['bow', '蝴蝶結'],
    ['crown', '皇冠'], ['badge', '星星徽章'], ['cape', '小斗篷'], ['magnifier', '放大鏡'], ['compass', '指南針'],
    ['binoculars', '望遠鏡'], ['rain-boots', '雨靴'], ['lantern', '露營燈'], ['map-pouch', '藏寶圖袋'], ['flower-garland', '花環'],
    ['sailor-cap', '水手帽'], ['feather', '幸運羽毛'], ['bell-collar', '鈴鐺項圈'], ['magic-wand', '星星魔法棒'], ['treasure-key', '寶藏鑰匙'],
  ].map(([id, label], index) => Object.freeze({ id, label, index })));

  const CAT_STYLES = Object.freeze([
    {
      id: 'calico-explorer',
      label: '三花探險貓',
      unlockLevel: 0,
      assets: {
        idle: './assets/mascot/cat-idle.webp',
        happy: './assets/mascot/cat-happy.webp',
        encourage: './assets/mascot/cat-encourage.webp',
      },
    },
    {
      id: 'forest-scholar',
      label: '森林學者虎斑貓',
      unlockLevel: 100,
      assets: {
        idle: './assets/mascot/forest-scholar-idle.webp',
        happy: './assets/mascot/forest-scholar-happy.webp',
        encourage: './assets/mascot/forest-scholar-encourage.webp',
      },
    },
    {
      id: 'ocean-sailor',
      label: '海洋水手灰貓',
      unlockLevel: 200,
      assets: {
        idle: './assets/mascot/ocean-sailor-idle.webp',
        happy: './assets/mascot/ocean-sailor-happy.webp',
        encourage: './assets/mascot/ocean-sailor-encourage.webp',
      },
    },
    {
      id: 'sky-pilot',
      label: '天空飛行員橘貓',
      unlockLevel: 300,
      assets: {
        idle: './assets/mascot/sky-pilot-idle.webp',
        happy: './assets/mascot/sky-pilot-happy.webp',
        encourage: './assets/mascot/sky-pilot-encourage.webp',
      },
    },
    {
      id: 'space-explorer',
      label: '太空探險黑貓',
      unlockLevel: 400,
      assets: {
        idle: './assets/mascot/space-explorer-idle.webp',
        happy: './assets/mascot/space-explorer-happy.webp',
        encourage: './assets/mascot/space-explorer-encourage.webp',
      },
    },
    {
      id: 'star-mage',
      label: '星光魔法白貓',
      unlockLevel: 500,
      assets: {
        idle: './assets/mascot/star-mage-idle.webp',
        happy: './assets/mascot/star-mage-happy.webp',
        encourage: './assets/mascot/star-mage-encourage.webp',
      },
    },
  ].map((style) => Object.freeze({
    ...style,
    assets: Object.freeze({ ...style.assets }),
  })));

  const ORIGINAL_QUESTION_SLUGS = Object.freeze([
    'bag', 'ball', 'bamboo', 'basket', 'bird', 'boat', 'book', 'bottle', 'box', 'bug',
    'cake', 'candy', 'car', 'cat', 'chicken', 'cow', 'cup', 'dog', 'drum', 'eating',
    'fire', 'fish', 'flower', 'grass', 'hand', 'horse', 'house', 'jujube', 'knife', 'lake',
    'lamp', 'lion', 'moon', 'mountain', 'mouth', 'pants', 'paper', 'peach', 'pear', 'pearl',
    'pencil', 'rain', 'rice', 'seven', 'sheep', 'shoe', 'star', 'table', 'tree', 'umbrella',
    'vegetables', 'water', 'wind',
  ]);

  const QUESTION_ASSETS = Object.freeze([
    ...ORIGINAL_QUESTION_SLUGS.map(
      (slug) => `./games/cat-zhuyin-treasure/assets/questions/${slug}.webp`,
    ),
    ...Array.from(
      { length: 400 },
      (_, index) => `./games/cat-zhuyin-treasure/assets/questions/level-${index + 101}.webp`,
    ),
  ]);

  return Object.freeze({
    ACCESSORIES,
    CAT_STYLES,
    LEGACY_STORAGE_KEY,
    LEGACY_STORAGE_KEYS,
    ORIGINAL_STORAGE_KEY,
    ORIGINAL_QUESTION_SLUGS,
    QUESTION_ASSETS,
    STORAGE_KEY,
    TOTAL_LEVELS,
  });
});
