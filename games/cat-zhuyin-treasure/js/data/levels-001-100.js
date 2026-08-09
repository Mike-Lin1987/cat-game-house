'use strict';

const CAT_ZHUYIN_LEVELS_1_100_DATA = [
  {
    "id": 1,
    "chapter": 1,
    "category": "basic",
    "word": "貓",
    "zhuyin": "ㄇㄠ",
    "distractorZhuyin": "ㄋㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/cat.webp",
      "alt": "一隻坐著的貓"
    },
    "speechText": "貓",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 2,
    "chapter": 1,
    "category": "basic",
    "word": "狗",
    "zhuyin": "ㄍㄡˇ",
    "distractorZhuyin": "ㄎㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/dog.webp",
      "alt": "一隻開心的小狗"
    },
    "speechText": "狗",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 3,
    "chapter": 1,
    "category": "basic",
    "word": "魚",
    "zhuyin": "ㄩˊ",
    "distractorZhuyin": "ㄩˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/fish.webp",
      "alt": "一條藍色小魚"
    },
    "speechText": "魚",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 4,
    "chapter": 1,
    "category": "basic",
    "word": "花",
    "zhuyin": "ㄏㄨㄚ",
    "distractorZhuyin": "ㄍㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/flower.webp",
      "alt": "一朵盛開的花"
    },
    "speechText": "花",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 5,
    "chapter": 1,
    "category": "basic",
    "word": "車",
    "zhuyin": "ㄔㄜ",
    "distractorZhuyin": "ㄕㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/car.webp",
      "alt": "一輛紅色小汽車"
    },
    "speechText": "車",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 6,
    "chapter": 1,
    "category": "basic",
    "word": "書",
    "zhuyin": "ㄕㄨ",
    "distractorZhuyin": "ㄙㄨ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/book.webp",
      "alt": "一本打開的書"
    },
    "speechText": "書",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 7,
    "chapter": 1,
    "category": "basic",
    "word": "手",
    "zhuyin": "ㄕㄡˇ",
    "distractorZhuyin": "ㄙㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/hand.webp",
      "alt": "一隻張開的手"
    },
    "speechText": "手",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 8,
    "chapter": 1,
    "category": "basic",
    "word": "米",
    "zhuyin": "ㄇㄧˇ",
    "distractorZhuyin": "ㄋㄧˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/rice.webp",
      "alt": "一碗白米"
    },
    "speechText": "米",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 9,
    "chapter": 1,
    "category": "basic",
    "word": "馬",
    "zhuyin": "ㄇㄚˇ",
    "distractorZhuyin": "ㄋㄚˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/horse.webp",
      "alt": "一匹棕色小馬"
    },
    "speechText": "馬",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 10,
    "chapter": 1,
    "category": "basic",
    "word": "鳥",
    "zhuyin": "ㄋㄧㄠˇ",
    "distractorZhuyin": "ㄋㄧㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bird.webp",
      "alt": "一隻小鳥"
    },
    "speechText": "鳥",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 11,
    "chapter": 2,
    "category": "basic",
    "word": "牛",
    "zhuyin": "ㄋㄧㄡˊ",
    "distractorZhuyin": "ㄋㄧㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/cow.webp",
      "alt": "一頭乳牛"
    },
    "speechText": "牛",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 12,
    "chapter": 2,
    "category": "basic",
    "word": "羊",
    "zhuyin": "ㄧㄤˊ",
    "distractorZhuyin": "ㄧㄤˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/sheep.webp",
      "alt": "一隻白色綿羊"
    },
    "speechText": "羊",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 13,
    "chapter": 2,
    "category": "basic",
    "word": "雨",
    "zhuyin": "ㄩˇ",
    "distractorZhuyin": "ㄩˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/rain.webp",
      "alt": "雲朵正在下雨"
    },
    "speechText": "雨",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 14,
    "chapter": 2,
    "category": "basic",
    "word": "火",
    "zhuyin": "ㄏㄨㄛˇ",
    "distractorZhuyin": "ㄏㄨㄛˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/fire.webp",
      "alt": "一簇溫暖的火焰"
    },
    "speechText": "火",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 15,
    "chapter": 2,
    "category": "basic",
    "word": "山",
    "zhuyin": "ㄕㄢ",
    "distractorZhuyin": "ㄙㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/mountain.webp",
      "alt": "一座綠色的山"
    },
    "speechText": "山",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 16,
    "chapter": 2,
    "category": "basic",
    "word": "水",
    "zhuyin": "ㄕㄨㄟˇ",
    "distractorZhuyin": "ㄙㄨㄟˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/water.webp",
      "alt": "一滴清水"
    },
    "speechText": "水",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 17,
    "chapter": 2,
    "category": "basic",
    "word": "月",
    "zhuyin": "ㄩㄝˋ",
    "distractorZhuyin": "ㄩㄝˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/moon.webp",
      "alt": "一彎月亮"
    },
    "speechText": "月",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 18,
    "chapter": 2,
    "category": "basic",
    "word": "星",
    "zhuyin": "ㄒㄧㄥ",
    "distractorZhuyin": "ㄐㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/star.webp",
      "alt": "一顆黃色星星"
    },
    "speechText": "星",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 19,
    "chapter": 2,
    "category": "basic",
    "word": "船",
    "zhuyin": "ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄕㄨㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/boat.webp",
      "alt": "一艘小帆船"
    },
    "speechText": "船",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 20,
    "chapter": 2,
    "category": "basic",
    "word": "球",
    "zhuyin": "ㄑㄧㄡˊ",
    "distractorZhuyin": "ㄒㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/ball.webp",
      "alt": "一顆彩色皮球"
    },
    "speechText": "球",
    "learningFocus": "建立圖片與注音連結"
  },
  {
    "id": 21,
    "chapter": 3,
    "category": "initial",
    "word": "包",
    "zhuyin": "ㄅㄠ",
    "distractorZhuyin": "ㄆㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bag.webp",
      "alt": "一個布包"
    },
    "speechText": "包",
    "learningFocus": "辨認 ㄅ／ㄆ"
  },
  {
    "id": 22,
    "chapter": 3,
    "category": "initial",
    "word": "杯",
    "zhuyin": "ㄅㄟ",
    "distractorZhuyin": "ㄆㄟ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/cup.webp",
      "alt": "一個水杯"
    },
    "speechText": "杯",
    "learningFocus": "辨認 ㄅ／ㄆ"
  },
  {
    "id": 23,
    "chapter": 3,
    "category": "initial",
    "word": "瓶",
    "zhuyin": "ㄆㄧㄥˊ",
    "distractorZhuyin": "ㄅㄧㄥˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bottle.webp",
      "alt": "一個藍色水瓶"
    },
    "speechText": "瓶",
    "learningFocus": "辨認 ㄆ／ㄅ"
  },
  {
    "id": 24,
    "chapter": 3,
    "category": "initial",
    "word": "筆",
    "zhuyin": "ㄅㄧˇ",
    "distractorZhuyin": "ㄆㄧˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/pencil.webp",
      "alt": "一枝鉛筆"
    },
    "speechText": "筆",
    "learningFocus": "辨認 ㄅ／ㄆ"
  },
  {
    "id": 25,
    "chapter": 3,
    "category": "initial",
    "word": "刀",
    "zhuyin": "ㄉㄠ",
    "distractorZhuyin": "ㄊㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/knife.webp",
      "alt": "一把安全餐刀"
    },
    "speechText": "刀",
    "learningFocus": "辨認 ㄉ／ㄊ"
  },
  {
    "id": 26,
    "chapter": 3,
    "category": "initial",
    "word": "桃",
    "zhuyin": "ㄊㄠˊ",
    "distractorZhuyin": "ㄉㄠˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/peach.webp",
      "alt": "一顆粉紅桃子"
    },
    "speechText": "桃",
    "learningFocus": "辨認 ㄊ／ㄉ"
  },
  {
    "id": 27,
    "chapter": 3,
    "category": "initial",
    "word": "燈",
    "zhuyin": "ㄉㄥ",
    "distractorZhuyin": "ㄊㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/lamp.webp",
      "alt": "一盞桌燈"
    },
    "speechText": "燈",
    "learningFocus": "辨認 ㄉ／ㄊ"
  },
  {
    "id": 28,
    "chapter": 3,
    "category": "initial",
    "word": "糖",
    "zhuyin": "ㄊㄤˊ",
    "distractorZhuyin": "ㄉㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/candy.webp",
      "alt": "一顆包裝糖果"
    },
    "speechText": "糖",
    "learningFocus": "辨認 ㄊ／ㄉ"
  },
  {
    "id": 29,
    "chapter": 3,
    "category": "initial",
    "word": "鼓",
    "zhuyin": "ㄍㄨˇ",
    "distractorZhuyin": "ㄎㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/drum.webp",
      "alt": "一面小鼓"
    },
    "speechText": "鼓",
    "learningFocus": "辨認 ㄍ／ㄎ"
  },
  {
    "id": 30,
    "chapter": 3,
    "category": "initial",
    "word": "褲",
    "zhuyin": "ㄎㄨˋ",
    "distractorZhuyin": "ㄍㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/pants.webp",
      "alt": "一件短褲"
    },
    "speechText": "褲",
    "learningFocus": "辨認 ㄎ／ㄍ"
  },
  {
    "id": 31,
    "chapter": 4,
    "category": "initial",
    "word": "糕",
    "zhuyin": "ㄍㄠ",
    "distractorZhuyin": "ㄎㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/cake.webp",
      "alt": "一塊小蛋糕"
    },
    "speechText": "糕",
    "learningFocus": "辨認 ㄍ／ㄎ"
  },
  {
    "id": 32,
    "chapter": 4,
    "category": "initial",
    "word": "口",
    "zhuyin": "ㄎㄡˇ",
    "distractorZhuyin": "ㄍㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/mouth.webp",
      "alt": "一張微笑的嘴巴"
    },
    "speechText": "口",
    "learningFocus": "辨認 ㄎ／ㄍ"
  },
  {
    "id": 33,
    "chapter": 4,
    "category": "initial",
    "word": "花",
    "zhuyin": "ㄏㄨㄚ",
    "distractorZhuyin": "ㄈㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/flower.webp",
      "alt": "一朵盛開的花"
    },
    "speechText": "花",
    "learningFocus": "辨認 ㄏ／ㄈ"
  },
  {
    "id": 34,
    "chapter": 4,
    "category": "initial",
    "word": "風",
    "zhuyin": "ㄈㄥ",
    "distractorZhuyin": "ㄏㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/wind.webp",
      "alt": "風吹動三片葉子"
    },
    "speechText": "風",
    "learningFocus": "辨認 ㄈ／ㄏ"
  },
  {
    "id": 35,
    "chapter": 4,
    "category": "initial",
    "word": "房",
    "zhuyin": "ㄈㄤˊ",
    "distractorZhuyin": "ㄏㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/house.webp",
      "alt": "一間小房子"
    },
    "speechText": "房",
    "learningFocus": "辨認 ㄈ／ㄏ"
  },
  {
    "id": 36,
    "chapter": 4,
    "category": "initial",
    "word": "湖",
    "zhuyin": "ㄏㄨˊ",
    "distractorZhuyin": "ㄈㄨˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/lake.webp",
      "alt": "平靜的湖泊"
    },
    "speechText": "湖",
    "learningFocus": "辨認 ㄏ／ㄈ"
  },
  {
    "id": 37,
    "chapter": 4,
    "category": "initial",
    "word": "籃",
    "zhuyin": "ㄌㄢˊ",
    "distractorZhuyin": "ㄋㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/basket.webp",
      "alt": "一個藤編籃子"
    },
    "speechText": "籃",
    "learningFocus": "辨認 ㄌ／ㄋ"
  },
  {
    "id": 38,
    "chapter": 4,
    "category": "initial",
    "word": "牛",
    "zhuyin": "ㄋㄧㄡˊ",
    "distractorZhuyin": "ㄌㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/cow.webp",
      "alt": "一頭乳牛"
    },
    "speechText": "牛",
    "learningFocus": "辨認 ㄋ／ㄌ"
  },
  {
    "id": 39,
    "chapter": 4,
    "category": "initial",
    "word": "梨",
    "zhuyin": "ㄌㄧˊ",
    "distractorZhuyin": "ㄋㄧˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/pear.webp",
      "alt": "一顆黃色梨子"
    },
    "speechText": "梨",
    "learningFocus": "辨認 ㄌ／ㄋ"
  },
  {
    "id": 40,
    "chapter": 4,
    "category": "initial",
    "word": "鳥",
    "zhuyin": "ㄋㄧㄠˇ",
    "distractorZhuyin": "ㄌㄧㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bird.webp",
      "alt": "一隻小鳥"
    },
    "speechText": "鳥",
    "learningFocus": "辨認 ㄋ／ㄌ"
  },
  {
    "id": 41,
    "chapter": 5,
    "category": "similar-initial",
    "word": "雞",
    "zhuyin": "ㄐㄧ",
    "distractorZhuyin": "ㄑㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/chicken.webp",
      "alt": "一隻母雞"
    },
    "speechText": "雞",
    "learningFocus": "辨認 ㄐ／ㄑ"
  },
  {
    "id": 42,
    "chapter": 5,
    "category": "similar-initial",
    "word": "七",
    "zhuyin": "ㄑㄧ",
    "distractorZhuyin": "ㄒㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/seven.webp",
      "alt": "七顆圓球排在一起"
    },
    "speechText": "七",
    "learningFocus": "辨認 ㄑ／ㄒ"
  },
  {
    "id": 43,
    "chapter": 5,
    "category": "similar-initial",
    "word": "鞋",
    "zhuyin": "ㄒㄧㄝˊ",
    "distractorZhuyin": "ㄐㄧㄝˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/shoe.webp",
      "alt": "一雙鞋子"
    },
    "speechText": "鞋",
    "learningFocus": "辨認 ㄒ／ㄐ"
  },
  {
    "id": 44,
    "chapter": 5,
    "category": "similar-initial",
    "word": "球",
    "zhuyin": "ㄑㄧㄡˊ",
    "distractorZhuyin": "ㄒㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/ball.webp",
      "alt": "一顆彩色皮球"
    },
    "speechText": "球",
    "learningFocus": "辨認 ㄑ／ㄒ"
  },
  {
    "id": 45,
    "chapter": 5,
    "category": "similar-initial",
    "word": "箱",
    "zhuyin": "ㄒㄧㄤ",
    "distractorZhuyin": "ㄑㄧㄤ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/box.webp",
      "alt": "一個紙箱"
    },
    "speechText": "箱",
    "learningFocus": "辨認 ㄒ／ㄑ"
  },
  {
    "id": 46,
    "chapter": 5,
    "category": "similar-initial",
    "word": "紙",
    "zhuyin": "ㄓˇ",
    "distractorZhuyin": "ㄗˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/paper.webp",
      "alt": "一張白紙"
    },
    "speechText": "紙",
    "learningFocus": "辨認翹舌音"
  },
  {
    "id": 47,
    "chapter": 5,
    "category": "similar-initial",
    "word": "吃",
    "zhuyin": "ㄔ",
    "distractorZhuyin": "ㄘ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/eating.webp",
      "alt": "餐盤裡的食物被吃了一口"
    },
    "speechText": "吃",
    "learningFocus": "辨認 ㄔ／ㄘ"
  },
  {
    "id": 48,
    "chapter": 5,
    "category": "similar-initial",
    "word": "獅",
    "zhuyin": "ㄕ",
    "distractorZhuyin": "ㄙ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/lion.webp",
      "alt": "一隻小獅子"
    },
    "speechText": "獅",
    "learningFocus": "辨認 ㄕ／ㄙ"
  },
  {
    "id": 49,
    "chapter": 5,
    "category": "similar-initial",
    "word": "車",
    "zhuyin": "ㄔㄜ",
    "distractorZhuyin": "ㄓㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/car.webp",
      "alt": "一輛紅色小汽車"
    },
    "speechText": "車",
    "learningFocus": "辨認 ㄔ／ㄓ"
  },
  {
    "id": 50,
    "chapter": 5,
    "category": "similar-initial",
    "word": "樹",
    "zhuyin": "ㄕㄨˋ",
    "distractorZhuyin": "ㄙㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/tree.webp",
      "alt": "一棵綠色大樹"
    },
    "speechText": "樹",
    "learningFocus": "辨認 ㄕ／ㄙ"
  },
  {
    "id": 51,
    "chapter": 6,
    "category": "similar-initial",
    "word": "草",
    "zhuyin": "ㄘㄠˇ",
    "distractorZhuyin": "ㄔㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/grass.webp",
      "alt": "一叢青草"
    },
    "speechText": "草",
    "learningFocus": "辨認 ㄘ／ㄔ"
  },
  {
    "id": 52,
    "chapter": 6,
    "category": "similar-initial",
    "word": "傘",
    "zhuyin": "ㄙㄢˇ",
    "distractorZhuyin": "ㄕㄢˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/umbrella.webp",
      "alt": "一把黃色雨傘"
    },
    "speechText": "傘",
    "learningFocus": "辨認 ㄙ／ㄕ"
  },
  {
    "id": 53,
    "chapter": 6,
    "category": "similar-initial",
    "word": "棗",
    "zhuyin": "ㄗㄠˇ",
    "distractorZhuyin": "ㄓㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/jujube.webp",
      "alt": "幾顆紅棗"
    },
    "speechText": "棗",
    "learningFocus": "辨認 ㄗ／ㄓ"
  },
  {
    "id": 54,
    "chapter": 6,
    "category": "similar-initial",
    "word": "蟲",
    "zhuyin": "ㄔㄨㄥˊ",
    "distractorZhuyin": "ㄘㄨㄥˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bug.webp",
      "alt": "一隻綠色小蟲"
    },
    "speechText": "蟲",
    "learningFocus": "辨認 ㄔ／ㄘ"
  },
  {
    "id": 55,
    "chapter": 6,
    "category": "similar-initial",
    "word": "船",
    "zhuyin": "ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄘㄨㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/boat.webp",
      "alt": "一艘小帆船"
    },
    "speechText": "船",
    "learningFocus": "辨認 ㄔ／ㄘ"
  },
  {
    "id": 56,
    "chapter": 6,
    "category": "similar-initial",
    "word": "桌",
    "zhuyin": "ㄓㄨㄛ",
    "distractorZhuyin": "ㄗㄨㄛ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/table.webp",
      "alt": "一張木桌"
    },
    "speechText": "桌",
    "learningFocus": "辨認 ㄓ／ㄗ"
  },
  {
    "id": 57,
    "chapter": 6,
    "category": "similar-initial",
    "word": "菜",
    "zhuyin": "ㄘㄞˋ",
    "distractorZhuyin": "ㄔㄞˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/vegetables.webp",
      "alt": "一籃青菜"
    },
    "speechText": "菜",
    "learningFocus": "辨認 ㄘ／ㄔ"
  },
  {
    "id": 58,
    "chapter": 6,
    "category": "similar-initial",
    "word": "山",
    "zhuyin": "ㄕㄢ",
    "distractorZhuyin": "ㄙㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/mountain.webp",
      "alt": "一座綠色的山"
    },
    "speechText": "山",
    "learningFocus": "辨認 ㄕ／ㄙ"
  },
  {
    "id": 59,
    "chapter": 6,
    "category": "similar-initial",
    "word": "珠",
    "zhuyin": "ㄓㄨ",
    "distractorZhuyin": "ㄗㄨ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/pearl.webp",
      "alt": "一顆圓潤珍珠"
    },
    "speechText": "珠",
    "learningFocus": "辨認 ㄓ／ㄗ"
  },
  {
    "id": 60,
    "chapter": 6,
    "category": "similar-initial",
    "word": "竹",
    "zhuyin": "ㄓㄨˊ",
    "distractorZhuyin": "ㄗㄨˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/bamboo.webp",
      "alt": "幾根翠綠竹子"
    },
    "speechText": "竹",
    "learningFocus": "辨認 ㄓ／ㄗ"
  },
  {
    "id": 61,
    "chapter": 7,
    "category": "final-tone",
    "word": "星",
    "zhuyin": "ㄒㄧㄥ",
    "distractorZhuyin": "ㄒㄧㄣ",
    "visual": {
      "type": "emoji",
      "value": "⭐",
      "alt": "一顆黃色星星"
    },
    "speechText": "星",
    "learningFocus": "辨認 ㄧㄥ／ㄧㄣ"
  },
  {
    "id": 62,
    "chapter": 7,
    "category": "final-tone",
    "word": "門",
    "zhuyin": "ㄇㄣˊ",
    "distractorZhuyin": "ㄇㄥˊ",
    "visual": {
      "type": "emoji",
      "value": "🚪",
      "alt": "一扇門"
    },
    "speechText": "門",
    "learningFocus": "辨認 ㄣ／ㄥ"
  },
  {
    "id": 63,
    "chapter": 7,
    "category": "final-tone",
    "word": "燈",
    "zhuyin": "ㄉㄥ",
    "distractorZhuyin": "ㄉㄣ",
    "visual": {
      "type": "emoji",
      "value": "💡",
      "alt": "一盞亮著的燈"
    },
    "speechText": "燈",
    "learningFocus": "辨認 ㄥ／ㄣ"
  },
  {
    "id": 64,
    "chapter": 7,
    "category": "final-tone",
    "word": "船",
    "zhuyin": "ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄔㄨㄤˊ",
    "visual": {
      "type": "emoji",
      "value": "⛵",
      "alt": "一艘小帆船"
    },
    "speechText": "船",
    "learningFocus": "辨認 ㄨㄢ／ㄨㄤ"
  },
  {
    "id": 65,
    "chapter": 7,
    "category": "final-tone",
    "word": "糖",
    "zhuyin": "ㄊㄤˊ",
    "distractorZhuyin": "ㄊㄢˊ",
    "visual": {
      "type": "emoji",
      "value": "🍬",
      "alt": "一顆糖果"
    },
    "speechText": "糖",
    "learningFocus": "辨認 ㄤ／ㄢ"
  },
  {
    "id": 66,
    "chapter": 7,
    "category": "final-tone",
    "word": "羊",
    "zhuyin": "ㄧㄤˊ",
    "distractorZhuyin": "ㄧㄢˊ",
    "visual": {
      "type": "emoji",
      "value": "🐑",
      "alt": "一隻綿羊"
    },
    "speechText": "羊",
    "learningFocus": "辨認 ㄤ／ㄢ"
  },
  {
    "id": 67,
    "chapter": 7,
    "category": "final-tone",
    "word": "冰",
    "zhuyin": "ㄅㄧㄥ",
    "distractorZhuyin": "ㄅㄧㄣ",
    "visual": {
      "type": "emoji",
      "value": "🧊",
      "alt": "一塊冰塊"
    },
    "speechText": "冰",
    "learningFocus": "辨認 ㄧㄥ／ㄧㄣ"
  },
  {
    "id": 68,
    "chapter": 7,
    "category": "final-tone",
    "word": "金",
    "zhuyin": "ㄐㄧㄣ",
    "distractorZhuyin": "ㄐㄧㄥ",
    "visual": {
      "type": "emoji",
      "value": "🏅",
      "alt": "一面金色獎牌"
    },
    "speechText": "金",
    "learningFocus": "辨認 ㄧㄣ／ㄧㄥ"
  },
  {
    "id": 69,
    "chapter": 7,
    "category": "final-tone",
    "word": "網",
    "zhuyin": "ㄨㄤˇ",
    "distractorZhuyin": "ㄨㄢˇ",
    "visual": {
      "type": "emoji",
      "value": "🥅",
      "alt": "一張球網"
    },
    "speechText": "網",
    "learningFocus": "辨認 ㄨㄤ／ㄨㄢ"
  },
  {
    "id": 70,
    "chapter": 7,
    "category": "final-tone",
    "word": "碗",
    "zhuyin": "ㄨㄢˇ",
    "distractorZhuyin": "ㄨㄤˇ",
    "visual": {
      "type": "emoji",
      "value": "🥣",
      "alt": "一個飯碗"
    },
    "speechText": "碗",
    "learningFocus": "辨認 ㄨㄢ／ㄨㄤ"
  },
  {
    "id": 71,
    "chapter": 8,
    "category": "final-tone",
    "word": "馬",
    "zhuyin": "ㄇㄚˇ",
    "distractorZhuyin": "ㄇㄚ",
    "visual": {
      "type": "emoji",
      "value": "🐴",
      "alt": "一匹小馬"
    },
    "speechText": "馬",
    "learningFocus": "辨認三聲／一聲"
  },
  {
    "id": 72,
    "chapter": 8,
    "category": "final-tone",
    "word": "魚",
    "zhuyin": "ㄩˊ",
    "distractorZhuyin": "ㄩˇ",
    "visual": {
      "type": "emoji",
      "value": "🐟",
      "alt": "一條魚"
    },
    "speechText": "魚",
    "learningFocus": "辨認二聲／三聲"
  },
  {
    "id": 73,
    "chapter": 8,
    "category": "final-tone",
    "word": "米",
    "zhuyin": "ㄇㄧˇ",
    "distractorZhuyin": "ㄇㄧˋ",
    "visual": {
      "type": "emoji",
      "value": "🍚",
      "alt": "一碗白米飯"
    },
    "speechText": "米",
    "learningFocus": "辨認三聲／四聲"
  },
  {
    "id": 74,
    "chapter": 8,
    "category": "final-tone",
    "word": "樹",
    "zhuyin": "ㄕㄨˋ",
    "distractorZhuyin": "ㄕㄨ",
    "visual": {
      "type": "emoji",
      "value": "🌳",
      "alt": "一棵大樹"
    },
    "speechText": "樹",
    "learningFocus": "辨認四聲／一聲"
  },
  {
    "id": 75,
    "chapter": 8,
    "category": "final-tone",
    "word": "月",
    "zhuyin": "ㄩㄝˋ",
    "distractorZhuyin": "ㄩㄝ",
    "visual": {
      "type": "emoji",
      "value": "🌙",
      "alt": "一彎月亮"
    },
    "speechText": "月",
    "learningFocus": "辨認四聲／一聲"
  },
  {
    "id": 76,
    "chapter": 8,
    "category": "final-tone",
    "word": "蛇",
    "zhuyin": "ㄕㄜˊ",
    "distractorZhuyin": "ㄕㄜˇ",
    "visual": {
      "type": "emoji",
      "value": "🐍",
      "alt": "一條小蛇"
    },
    "speechText": "蛇",
    "learningFocus": "辨認二聲／三聲"
  },
  {
    "id": 77,
    "chapter": 8,
    "category": "final-tone",
    "word": "蛋",
    "zhuyin": "ㄉㄢˋ",
    "distractorZhuyin": "ㄉㄢˇ",
    "visual": {
      "type": "emoji",
      "value": "🥚",
      "alt": "一顆雞蛋"
    },
    "speechText": "蛋",
    "learningFocus": "辨認四聲／三聲"
  },
  {
    "id": 78,
    "chapter": 8,
    "category": "final-tone",
    "word": "床",
    "zhuyin": "ㄔㄨㄤˊ",
    "distractorZhuyin": "ㄔㄨㄤˇ",
    "visual": {
      "type": "emoji",
      "value": "🛏️",
      "alt": "一張床"
    },
    "speechText": "床",
    "learningFocus": "辨認二聲／三聲"
  },
  {
    "id": 79,
    "chapter": 8,
    "category": "final-tone",
    "word": "鹿",
    "zhuyin": "ㄌㄨˋ",
    "distractorZhuyin": "ㄌㄨˇ",
    "visual": {
      "type": "emoji",
      "value": "🦌",
      "alt": "一隻小鹿"
    },
    "speechText": "鹿",
    "learningFocus": "辨認四聲／三聲"
  },
  {
    "id": 80,
    "chapter": 8,
    "category": "final-tone",
    "word": "熊",
    "zhuyin": "ㄒㄩㄥˊ",
    "distractorZhuyin": "ㄒㄩㄥˇ",
    "visual": {
      "type": "emoji",
      "value": "🐻",
      "alt": "一隻小熊"
    },
    "speechText": "熊",
    "learningFocus": "辨認二聲／三聲"
  },
  {
    "id": 81,
    "chapter": 9,
    "category": "word",
    "word": "蘋果",
    "zhuyin": "ㄆㄧㄥˊ ㄍㄨㄛˇ",
    "distractorZhuyin": "ㄅㄧㄥˊ ㄍㄨㄛˇ",
    "visual": {
      "type": "emoji",
      "value": "🍎",
      "alt": "一顆紅蘋果"
    },
    "speechText": "蘋果",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 82,
    "chapter": 9,
    "category": "word",
    "word": "西瓜",
    "zhuyin": "ㄒㄧ ㄍㄨㄚ",
    "distractorZhuyin": "ㄐㄧ ㄍㄨㄚ",
    "visual": {
      "type": "emoji",
      "value": "🍉",
      "alt": "一片西瓜"
    },
    "speechText": "西瓜",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 83,
    "chapter": 9,
    "category": "word",
    "word": "蝴蝶",
    "zhuyin": "ㄏㄨˊ ㄉㄧㄝˊ",
    "distractorZhuyin": "ㄈㄨˊ ㄉㄧㄝˊ",
    "visual": {
      "type": "emoji",
      "value": "🦋",
      "alt": "一隻彩色蝴蝶"
    },
    "speechText": "蝴蝶",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 84,
    "chapter": 9,
    "category": "word",
    "word": "火車",
    "zhuyin": "ㄏㄨㄛˇ ㄔㄜ",
    "distractorZhuyin": "ㄏㄨㄛˇ ㄘㄜ",
    "visual": {
      "type": "emoji",
      "value": "🚂",
      "alt": "一列火車"
    },
    "speechText": "火車",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 85,
    "chapter": 9,
    "category": "word",
    "word": "書包",
    "zhuyin": "ㄕㄨ ㄅㄠ",
    "distractorZhuyin": "ㄙㄨ ㄅㄠ",
    "visual": {
      "type": "emoji",
      "value": "🎒",
      "alt": "一個書包"
    },
    "speechText": "書包",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 86,
    "chapter": 9,
    "category": "word",
    "word": "雨傘",
    "zhuyin": "ㄩˇ ㄙㄢˇ",
    "distractorZhuyin": "ㄩˇ ㄕㄢˇ",
    "visual": {
      "type": "emoji",
      "value": "☂️",
      "alt": "一把雨傘"
    },
    "speechText": "雨傘",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 87,
    "chapter": 9,
    "category": "word",
    "word": "太陽",
    "zhuyin": "ㄊㄞˋ ㄧㄤˊ",
    "distractorZhuyin": "ㄉㄞˋ ㄧㄤˊ",
    "visual": {
      "type": "emoji",
      "value": "☀️",
      "alt": "發光的太陽"
    },
    "speechText": "太陽",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 88,
    "chapter": 9,
    "category": "word",
    "word": "飛機",
    "zhuyin": "ㄈㄟ ㄐㄧ",
    "distractorZhuyin": "ㄏㄟ ㄐㄧ",
    "visual": {
      "type": "emoji",
      "value": "✈️",
      "alt": "一架飛機"
    },
    "speechText": "飛機",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 89,
    "chapter": 9,
    "category": "word",
    "word": "電話",
    "zhuyin": "ㄉㄧㄢˋ ㄏㄨㄚˋ",
    "distractorZhuyin": "ㄊㄧㄢˋ ㄏㄨㄚˋ",
    "visual": {
      "type": "emoji",
      "value": "☎️",
      "alt": "一支電話"
    },
    "speechText": "電話",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 90,
    "chapter": 9,
    "category": "word",
    "word": "眼鏡",
    "zhuyin": "ㄧㄢˇ ㄐㄧㄥˋ",
    "distractorZhuyin": "ㄧㄤˇ ㄐㄧㄥˋ",
    "visual": {
      "type": "emoji",
      "value": "👓",
      "alt": "一副眼鏡"
    },
    "speechText": "眼鏡",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 91,
    "chapter": 10,
    "category": "word",
    "word": "鉛筆",
    "zhuyin": "ㄑㄧㄢ ㄅㄧˇ",
    "distractorZhuyin": "ㄐㄧㄢ ㄅㄧˇ",
    "visual": {
      "type": "emoji",
      "value": "✏️",
      "alt": "一枝鉛筆"
    },
    "speechText": "鉛筆",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 92,
    "chapter": 10,
    "category": "word",
    "word": "老師",
    "zhuyin": "ㄌㄠˇ ㄕ",
    "distractorZhuyin": "ㄋㄠˇ ㄕ",
    "visual": {
      "type": "emoji",
      "value": "🧑‍🏫",
      "alt": "一位老師"
    },
    "speechText": "老師",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 93,
    "chapter": 10,
    "category": "word",
    "word": "學校",
    "zhuyin": "ㄒㄩㄝˊ ㄒㄧㄠˋ",
    "distractorZhuyin": "ㄑㄩㄝˊ ㄒㄧㄠˋ",
    "visual": {
      "type": "emoji",
      "value": "🏫",
      "alt": "一間學校"
    },
    "speechText": "學校",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 94,
    "chapter": 10,
    "category": "word",
    "word": "公園",
    "zhuyin": "ㄍㄨㄥ ㄩㄢˊ",
    "distractorZhuyin": "ㄎㄨㄥ ㄩㄢˊ",
    "visual": {
      "type": "emoji",
      "value": "🏞️",
      "alt": "有樹和步道的公園"
    },
    "speechText": "公園",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 95,
    "chapter": 10,
    "category": "word",
    "word": "冰箱",
    "zhuyin": "ㄅㄧㄥ ㄒㄧㄤ",
    "distractorZhuyin": "ㄆㄧㄥ ㄒㄧㄤ",
    "visual": {
      "type": "emoji",
      "value": "🧊",
      "alt": "一台冰箱"
    },
    "speechText": "冰箱",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 96,
    "chapter": 10,
    "category": "word",
    "word": "蛋糕",
    "zhuyin": "ㄉㄢˋ ㄍㄠ",
    "distractorZhuyin": "ㄊㄢˋ ㄍㄠ",
    "visual": {
      "type": "emoji",
      "value": "🎂",
      "alt": "一個生日蛋糕"
    },
    "speechText": "蛋糕",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 97,
    "chapter": 10,
    "category": "word",
    "word": "牙刷",
    "zhuyin": "ㄧㄚˊ ㄕㄨㄚ",
    "distractorZhuyin": "ㄧㄚˊ ㄙㄨㄚ",
    "visual": {
      "type": "emoji",
      "value": "🪥",
      "alt": "一支牙刷"
    },
    "speechText": "牙刷",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 98,
    "chapter": 10,
    "category": "word",
    "word": "彩虹",
    "zhuyin": "ㄘㄞˇ ㄏㄨㄥˊ",
    "distractorZhuyin": "ㄔㄞˇ ㄏㄨㄥˊ",
    "visual": {
      "type": "emoji",
      "value": "🌈",
      "alt": "一道彩虹"
    },
    "speechText": "彩虹",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 99,
    "chapter": 10,
    "category": "word",
    "word": "香蕉",
    "zhuyin": "ㄒㄧㄤ ㄐㄧㄠ",
    "distractorZhuyin": "ㄑㄧㄤ ㄐㄧㄠ",
    "visual": {
      "type": "emoji",
      "value": "🍌",
      "alt": "一根香蕉"
    },
    "speechText": "香蕉",
    "learningFocus": "雙字詞綜合練習"
  },
  {
    "id": 100,
    "chapter": 10,
    "category": "word",
    "word": "草莓",
    "zhuyin": "ㄘㄠˇ ㄇㄟˊ",
    "distractorZhuyin": "ㄔㄠˇ ㄇㄟˊ",
    "visual": {
      "type": "emoji",
      "value": "🍓",
      "alt": "一顆草莓"
    },
    "speechText": "草莓",
    "learningFocus": "雙字詞綜合練習"
  }
];

if (typeof module === 'object' && module.exports) {
  module.exports = CAT_ZHUYIN_LEVELS_1_100_DATA;
} else {
  globalThis.CAT_ZHUYIN_LEVELS_1_100 = CAT_ZHUYIN_LEVELS_1_100_DATA;
}
