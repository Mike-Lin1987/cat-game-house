'use strict';

const CAT_ZHUYIN_LEVELS_301_400_DATA = [
  {
    "id": 301,
    "chapter": 31,
    "category": "double-character",
    "word": "黑板",
    "zhuyin": "ㄏㄟ ㄅㄢˇ",
    "distractorZhuyin": "ㄍㄟ ㄅㄢˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-301.webp",
      "alt": "清楚呈現「黑板」的兒童插圖"
    },
    "speechText": "黑板",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 302,
    "chapter": 31,
    "category": "double-character",
    "word": "椅子",
    "zhuyin": "ㄧˇ ˙ㄗ",
    "distractorZhuyin": "ㄩˇ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-302.webp",
      "alt": "清楚呈現「椅子」的兒童插圖"
    },
    "speechText": "椅子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 303,
    "chapter": 31,
    "category": "double-character",
    "word": "窗戶",
    "zhuyin": "ㄔㄨㄤ ㄏㄨˋ",
    "distractorZhuyin": "ㄓㄨㄤ ㄏㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-303.webp",
      "alt": "清楚呈現「窗戶」的兒童插圖"
    },
    "speechText": "窗戶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 304,
    "chapter": 31,
    "category": "double-character",
    "word": "屋頂",
    "zhuyin": "ㄨ ㄉㄧㄥˇ",
    "distractorZhuyin": "ㄩ ㄉㄧㄥˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-304.webp",
      "alt": "清楚呈現「屋頂」的兒童插圖"
    },
    "speechText": "屋頂",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 305,
    "chapter": 31,
    "category": "double-character",
    "word": "地板",
    "zhuyin": "ㄉㄧˋ ㄅㄢˇ",
    "distractorZhuyin": "ㄊㄧˋ ㄅㄢˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-305.webp",
      "alt": "清楚呈現「地板」的兒童插圖"
    },
    "speechText": "地板",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 306,
    "chapter": 31,
    "category": "double-character",
    "word": "樓梯",
    "zhuyin": "ㄌㄡˊ ㄊㄧ",
    "distractorZhuyin": "ㄋㄡˊ ㄊㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-306.webp",
      "alt": "清楚呈現「樓梯」的兒童插圖"
    },
    "speechText": "樓梯",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 307,
    "chapter": 31,
    "category": "double-character",
    "word": "電梯",
    "zhuyin": "ㄉㄧㄢˋ ㄊㄧ",
    "distractorZhuyin": "ㄊㄧㄢˋ ㄊㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-307.webp",
      "alt": "清楚呈現「電梯」的兒童插圖"
    },
    "speechText": "電梯",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 308,
    "chapter": 31,
    "category": "double-character",
    "word": "廚房",
    "zhuyin": "ㄔㄨˊ ㄈㄤˊ",
    "distractorZhuyin": "ㄓㄨˊ ㄈㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-308.webp",
      "alt": "清楚呈現「廚房」的兒童插圖"
    },
    "speechText": "廚房",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 309,
    "chapter": 31,
    "category": "double-character",
    "word": "客廳",
    "zhuyin": "ㄎㄜˋ ㄊㄧㄥ",
    "distractorZhuyin": "ㄍㄜˋ ㄊㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-309.webp",
      "alt": "清楚呈現「客廳」的兒童插圖"
    },
    "speechText": "客廳",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 310,
    "chapter": 31,
    "category": "double-character",
    "word": "臥室",
    "zhuyin": "ㄨㄛˋ ㄕˋ",
    "distractorZhuyin": "ㄩㄛˋ ㄕˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-310.webp",
      "alt": "清楚呈現「臥室」的兒童插圖"
    },
    "speechText": "臥室",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 311,
    "chapter": 32,
    "category": "double-character",
    "word": "浴室",
    "zhuyin": "ㄩˋ ㄕˋ",
    "distractorZhuyin": "ㄧˋ ㄕˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-311.webp",
      "alt": "清楚呈現「浴室」的兒童插圖"
    },
    "speechText": "浴室",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 312,
    "chapter": 32,
    "category": "double-character",
    "word": "馬桶",
    "zhuyin": "ㄇㄚˇ ㄊㄨㄥˇ",
    "distractorZhuyin": "ㄈㄚˇ ㄊㄨㄥˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-312.webp",
      "alt": "清楚呈現「馬桶」的兒童插圖"
    },
    "speechText": "馬桶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 313,
    "chapter": 32,
    "category": "double-character",
    "word": "毛巾",
    "zhuyin": "ㄇㄠˊ ㄐㄧㄣ",
    "distractorZhuyin": "ㄈㄠˊ ㄐㄧㄣ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-313.webp",
      "alt": "清楚呈現「毛巾」的兒童插圖"
    },
    "speechText": "毛巾",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 314,
    "chapter": 32,
    "category": "double-character",
    "word": "肥皂",
    "zhuyin": "ㄈㄟˊ ㄗㄠˋ",
    "distractorZhuyin": "ㄇㄟˊ ㄗㄠˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-314.webp",
      "alt": "清楚呈現「肥皂」的兒童插圖"
    },
    "speechText": "肥皂",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 315,
    "chapter": 32,
    "category": "double-character",
    "word": "牙膏",
    "zhuyin": "ㄧㄚˊ ㄍㄠ",
    "distractorZhuyin": "ㄩㄚˊ ㄍㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-315.webp",
      "alt": "清楚呈現「牙膏」的兒童插圖"
    },
    "speechText": "牙膏",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 316,
    "chapter": 32,
    "category": "double-character",
    "word": "梳子",
    "zhuyin": "ㄕㄨ ˙ㄗ",
    "distractorZhuyin": "ㄙㄨ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-316.webp",
      "alt": "清楚呈現「梳子」的兒童插圖"
    },
    "speechText": "梳子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 317,
    "chapter": 32,
    "category": "double-character",
    "word": "鏡子",
    "zhuyin": "ㄐㄧㄥˋ ˙ㄗ",
    "distractorZhuyin": "ㄑㄧㄥˋ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-317.webp",
      "alt": "清楚呈現「鏡子」的兒童插圖"
    },
    "speechText": "鏡子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 318,
    "chapter": 32,
    "category": "double-character",
    "word": "時鐘",
    "zhuyin": "ㄕˊ ㄓㄨㄥ",
    "distractorZhuyin": "ㄙˊ ㄓㄨㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-318.webp",
      "alt": "清楚呈現「時鐘」的兒童插圖"
    },
    "speechText": "時鐘",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 319,
    "chapter": 32,
    "category": "double-character",
    "word": "鬧鐘",
    "zhuyin": "ㄋㄠˋ ㄓㄨㄥ",
    "distractorZhuyin": "ㄌㄠˋ ㄓㄨㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-319.webp",
      "alt": "清楚呈現「鬧鐘」的兒童插圖"
    },
    "speechText": "鬧鐘",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 320,
    "chapter": 32,
    "category": "double-character",
    "word": "手錶",
    "zhuyin": "ㄕㄡˇ ㄅㄧㄠˇ",
    "distractorZhuyin": "ㄙㄡˇ ㄅㄧㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-320.webp",
      "alt": "清楚呈現「手錶」的兒童插圖"
    },
    "speechText": "手錶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 321,
    "chapter": 33,
    "category": "double-character",
    "word": "剪刀",
    "zhuyin": "ㄐㄧㄢˇ ㄉㄠ",
    "distractorZhuyin": "ㄑㄧㄢˇ ㄉㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-321.webp",
      "alt": "清楚呈現「剪刀」的兒童插圖"
    },
    "speechText": "剪刀",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 322,
    "chapter": 33,
    "category": "double-character",
    "word": "膠水",
    "zhuyin": "ㄐㄧㄠ ㄕㄨㄟˇ",
    "distractorZhuyin": "ㄑㄧㄠ ㄕㄨㄟˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-322.webp",
      "alt": "清楚呈現「膠水」的兒童插圖"
    },
    "speechText": "膠水",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 323,
    "chapter": 33,
    "category": "double-character",
    "word": "蠟筆",
    "zhuyin": "ㄌㄚˋ ㄅㄧˇ",
    "distractorZhuyin": "ㄋㄚˋ ㄅㄧˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-323.webp",
      "alt": "清楚呈現「蠟筆」的兒童插圖"
    },
    "speechText": "蠟筆",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 324,
    "chapter": 33,
    "category": "double-character",
    "word": "書本",
    "zhuyin": "ㄕㄨ ㄅㄣˇ",
    "distractorZhuyin": "ㄙㄨ ㄅㄣˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-324.webp",
      "alt": "清楚呈現「書本」的兒童插圖"
    },
    "speechText": "書本",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 325,
    "chapter": 33,
    "category": "double-character",
    "word": "課本",
    "zhuyin": "ㄎㄜˋ ㄅㄣˇ",
    "distractorZhuyin": "ㄍㄜˋ ㄅㄣˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-325.webp",
      "alt": "清楚呈現「課本」的兒童插圖"
    },
    "speechText": "課本",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 326,
    "chapter": 33,
    "category": "double-character",
    "word": "字典",
    "zhuyin": "ㄗˋ ㄉㄧㄢˇ",
    "distractorZhuyin": "ㄘˋ ㄉㄧㄢˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-326.webp",
      "alt": "清楚呈現「字典」的兒童插圖"
    },
    "speechText": "字典",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 327,
    "chapter": 33,
    "category": "double-character",
    "word": "信封",
    "zhuyin": "ㄒㄧㄣˋ ㄈㄥ",
    "distractorZhuyin": "ㄑㄧㄣˋ ㄈㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-327.webp",
      "alt": "清楚呈現「信封」的兒童插圖"
    },
    "speechText": "信封",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 328,
    "chapter": 33,
    "category": "double-character",
    "word": "郵票",
    "zhuyin": "ㄧㄡˊ ㄆㄧㄠˋ",
    "distractorZhuyin": "ㄩㄡˊ ㄆㄧㄠˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-328.webp",
      "alt": "清楚呈現「郵票」的兒童插圖"
    },
    "speechText": "郵票",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 329,
    "chapter": 33,
    "category": "double-character",
    "word": "相片",
    "zhuyin": "ㄒㄧㄤˋ ㄆㄧㄢˋ",
    "distractorZhuyin": "ㄑㄧㄤˋ ㄆㄧㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-329.webp",
      "alt": "清楚呈現「相片」的兒童插圖"
    },
    "speechText": "相片",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 330,
    "chapter": 33,
    "category": "double-character",
    "word": "玩具",
    "zhuyin": "ㄨㄢˊ ㄐㄩˋ",
    "distractorZhuyin": "ㄩㄢˊ ㄐㄩˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-330.webp",
      "alt": "清楚呈現「玩具」的兒童插圖"
    },
    "speechText": "玩具",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 331,
    "chapter": 34,
    "category": "double-character",
    "word": "積木",
    "zhuyin": "ㄐㄧ ㄇㄨˋ",
    "distractorZhuyin": "ㄑㄧ ㄇㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-331.webp",
      "alt": "清楚呈現「積木」的兒童插圖"
    },
    "speechText": "積木",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 332,
    "chapter": 34,
    "category": "double-character",
    "word": "風箏",
    "zhuyin": "ㄈㄥ ㄓㄥ",
    "distractorZhuyin": "ㄇㄥ ㄓㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-332.webp",
      "alt": "清楚呈現「風箏」的兒童插圖"
    },
    "speechText": "風箏",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 333,
    "chapter": 34,
    "category": "double-character",
    "word": "氣球",
    "zhuyin": "ㄑㄧˋ ㄑㄧㄡˊ",
    "distractorZhuyin": "ㄐㄧˋ ㄑㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-333.webp",
      "alt": "清楚呈現「氣球」的兒童插圖"
    },
    "speechText": "氣球",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 334,
    "chapter": 34,
    "category": "double-character",
    "word": "陀螺",
    "zhuyin": "ㄊㄨㄛˊ ㄌㄨㄛˊ",
    "distractorZhuyin": "ㄉㄨㄛˊ ㄌㄨㄛˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-334.webp",
      "alt": "清楚呈現「陀螺」的兒童插圖"
    },
    "speechText": "陀螺",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 335,
    "chapter": 34,
    "category": "double-character",
    "word": "拼圖",
    "zhuyin": "ㄆㄧㄣ ㄊㄨˊ",
    "distractorZhuyin": "ㄅㄧㄣ ㄊㄨˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-335.webp",
      "alt": "清楚呈現「拼圖」的兒童插圖"
    },
    "speechText": "拼圖",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 336,
    "chapter": 34,
    "category": "double-character",
    "word": "娃娃",
    "zhuyin": "ㄨㄚˊ ˙ㄨㄚ",
    "distractorZhuyin": "ㄩㄚˊ ˙ㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-336.webp",
      "alt": "清楚呈現「娃娃」的兒童插圖"
    },
    "speechText": "娃娃",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 337,
    "chapter": 34,
    "category": "double-character",
    "word": "皮球",
    "zhuyin": "ㄆㄧˊ ㄑㄧㄡˊ",
    "distractorZhuyin": "ㄅㄧˊ ㄑㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-337.webp",
      "alt": "清楚呈現「皮球」的兒童插圖"
    },
    "speechText": "皮球",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 338,
    "chapter": 34,
    "category": "double-character",
    "word": "鞦韆",
    "zhuyin": "ㄑㄧㄡ ㄑㄧㄢ",
    "distractorZhuyin": "ㄐㄧㄡ ㄑㄧㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-338.webp",
      "alt": "清楚呈現「鞦韆」的兒童插圖"
    },
    "speechText": "鞦韆",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 339,
    "chapter": 34,
    "category": "double-character",
    "word": "天空",
    "zhuyin": "ㄊㄧㄢ ㄎㄨㄥ",
    "distractorZhuyin": "ㄉㄧㄢ ㄎㄨㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-339.webp",
      "alt": "清楚呈現「天空」的兒童插圖"
    },
    "speechText": "天空",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 340,
    "chapter": 34,
    "category": "double-character",
    "word": "白雲",
    "zhuyin": "ㄅㄞˊ ㄩㄣˊ",
    "distractorZhuyin": "ㄆㄞˊ ㄩㄣˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-340.webp",
      "alt": "清楚呈現「白雲」的兒童插圖"
    },
    "speechText": "白雲",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 341,
    "chapter": 35,
    "category": "double-character",
    "word": "彩霞",
    "zhuyin": "ㄘㄞˇ ㄒㄧㄚˊ",
    "distractorZhuyin": "ㄗㄞˇ ㄒㄧㄚˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-341.webp",
      "alt": "清楚呈現「彩霞」的兒童插圖"
    },
    "speechText": "彩霞",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 342,
    "chapter": 35,
    "category": "double-character",
    "word": "閃電",
    "zhuyin": "ㄕㄢˇ ㄉㄧㄢˋ",
    "distractorZhuyin": "ㄙㄢˇ ㄉㄧㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-342.webp",
      "alt": "清楚呈現「閃電」的兒童插圖"
    },
    "speechText": "閃電",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 343,
    "chapter": 35,
    "category": "double-character",
    "word": "雷聲",
    "zhuyin": "ㄌㄟˊ ㄕㄥ",
    "distractorZhuyin": "ㄋㄟˊ ㄕㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-343.webp",
      "alt": "清楚呈現「雷聲」的兒童插圖"
    },
    "speechText": "雷聲",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 344,
    "chapter": 35,
    "category": "double-character",
    "word": "大地",
    "zhuyin": "ㄉㄚˋ ㄉㄧˋ",
    "distractorZhuyin": "ㄊㄚˋ ㄉㄧˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-344.webp",
      "alt": "清楚呈現「大地」的兒童插圖"
    },
    "speechText": "大地",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 345,
    "chapter": 35,
    "category": "double-character",
    "word": "森林",
    "zhuyin": "ㄙㄣ ㄌㄧㄣˊ",
    "distractorZhuyin": "ㄕㄣ ㄌㄧㄣˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-345.webp",
      "alt": "清楚呈現「森林」的兒童插圖"
    },
    "speechText": "森林",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 346,
    "chapter": 35,
    "category": "double-character",
    "word": "樹葉",
    "zhuyin": "ㄕㄨˋ ㄧㄝˋ",
    "distractorZhuyin": "ㄙㄨˋ ㄧㄝˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-346.webp",
      "alt": "清楚呈現「樹葉」的兒童插圖"
    },
    "speechText": "樹葉",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 347,
    "chapter": 35,
    "category": "double-character",
    "word": "樹枝",
    "zhuyin": "ㄕㄨˋ ㄓ",
    "distractorZhuyin": "ㄙㄨˋ ㄓ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-347.webp",
      "alt": "清楚呈現「樹枝」的兒童插圖"
    },
    "speechText": "樹枝",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 348,
    "chapter": 35,
    "category": "double-character",
    "word": "樹根",
    "zhuyin": "ㄕㄨˋ ㄍㄣ",
    "distractorZhuyin": "ㄙㄨˋ ㄍㄣ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-348.webp",
      "alt": "清楚呈現「樹根」的兒童插圖"
    },
    "speechText": "樹根",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 349,
    "chapter": 35,
    "category": "double-character",
    "word": "花朵",
    "zhuyin": "ㄏㄨㄚ ㄉㄨㄛˇ",
    "distractorZhuyin": "ㄍㄨㄚ ㄉㄨㄛˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-349.webp",
      "alt": "清楚呈現「花朵」的兒童插圖"
    },
    "speechText": "花朵",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 350,
    "chapter": 35,
    "category": "double-character",
    "word": "花瓣",
    "zhuyin": "ㄏㄨㄚ ㄅㄢˋ",
    "distractorZhuyin": "ㄍㄨㄚ ㄅㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-350.webp",
      "alt": "清楚呈現「花瓣」的兒童插圖"
    },
    "speechText": "花瓣",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 351,
    "chapter": 36,
    "category": "double-character",
    "word": "種子",
    "zhuyin": "ㄓㄨㄥˇ ㄗˇ",
    "distractorZhuyin": "ㄔㄨㄥˇ ㄗˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-351.webp",
      "alt": "清楚呈現「種子」的兒童插圖"
    },
    "speechText": "種子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 352,
    "chapter": 36,
    "category": "double-character",
    "word": "稻田",
    "zhuyin": "ㄉㄠˋ ㄊㄧㄢˊ",
    "distractorZhuyin": "ㄊㄠˋ ㄊㄧㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-352.webp",
      "alt": "清楚呈現「稻田」的兒童插圖"
    },
    "speechText": "稻田",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 353,
    "chapter": 36,
    "category": "double-character",
    "word": "池塘",
    "zhuyin": "ㄔˊ ㄊㄤˊ",
    "distractorZhuyin": "ㄓˊ ㄊㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-353.webp",
      "alt": "清楚呈現「池塘」的兒童插圖"
    },
    "speechText": "池塘",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 354,
    "chapter": 36,
    "category": "double-character",
    "word": "瀑布",
    "zhuyin": "ㄆㄨˋ ㄅㄨˋ",
    "distractorZhuyin": "ㄅㄨˋ ㄅㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-354.webp",
      "alt": "清楚呈現「瀑布」的兒童插圖"
    },
    "speechText": "瀑布",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 355,
    "chapter": 36,
    "category": "double-character",
    "word": "沙灘",
    "zhuyin": "ㄕㄚ ㄊㄢ",
    "distractorZhuyin": "ㄙㄚ ㄊㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-355.webp",
      "alt": "清楚呈現「沙灘」的兒童插圖"
    },
    "speechText": "沙灘",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 356,
    "chapter": 36,
    "category": "double-character",
    "word": "海浪",
    "zhuyin": "ㄏㄞˇ ㄌㄤˋ",
    "distractorZhuyin": "ㄍㄞˇ ㄌㄤˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-356.webp",
      "alt": "清楚呈現「海浪」的兒童插圖"
    },
    "speechText": "海浪",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 357,
    "chapter": 36,
    "category": "double-character",
    "word": "島嶼",
    "zhuyin": "ㄉㄠˇ ㄩˇ",
    "distractorZhuyin": "ㄊㄠˇ ㄩˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-357.webp",
      "alt": "清楚呈現「島嶼」的兒童插圖"
    },
    "speechText": "島嶼",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 358,
    "chapter": 36,
    "category": "double-character",
    "word": "石頭",
    "zhuyin": "ㄕˊ ˙ㄊㄡ",
    "distractorZhuyin": "ㄙˊ ˙ㄊㄡ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-358.webp",
      "alt": "清楚呈現「石頭」的兒童插圖"
    },
    "speechText": "石頭",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 359,
    "chapter": 36,
    "category": "double-character",
    "word": "泥土",
    "zhuyin": "ㄋㄧˊ ㄊㄨˇ",
    "distractorZhuyin": "ㄌㄧˊ ㄊㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-359.webp",
      "alt": "清楚呈現「泥土」的兒童插圖"
    },
    "speechText": "泥土",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 360,
    "chapter": 36,
    "category": "double-character",
    "word": "太空",
    "zhuyin": "ㄊㄞˋ ㄎㄨㄥ",
    "distractorZhuyin": "ㄉㄞˋ ㄎㄨㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-360.webp",
      "alt": "清楚呈現「太空」的兒童插圖"
    },
    "speechText": "太空",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 361,
    "chapter": 37,
    "category": "double-character",
    "word": "地球",
    "zhuyin": "ㄉㄧˋ ㄑㄧㄡˊ",
    "distractorZhuyin": "ㄊㄧˋ ㄑㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-361.webp",
      "alt": "清楚呈現「地球」的兒童插圖"
    },
    "speechText": "地球",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 362,
    "chapter": 37,
    "category": "double-character",
    "word": "月亮",
    "zhuyin": "ㄩㄝˋ ㄌㄧㄤˋ",
    "distractorZhuyin": "ㄧㄝˋ ㄌㄧㄤˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-362.webp",
      "alt": "清楚呈現「月亮」的兒童插圖"
    },
    "speechText": "月亮",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 363,
    "chapter": 37,
    "category": "double-character",
    "word": "公車",
    "zhuyin": "ㄍㄨㄥ ㄔㄜ",
    "distractorZhuyin": "ㄎㄨㄥ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-363.webp",
      "alt": "清楚呈現「公車」的兒童插圖"
    },
    "speechText": "公車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 364,
    "chapter": 37,
    "category": "double-character",
    "word": "卡車",
    "zhuyin": "ㄎㄚˇ ㄔㄜ",
    "distractorZhuyin": "ㄍㄚˇ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-364.webp",
      "alt": "清楚呈現「卡車」的兒童插圖"
    },
    "speechText": "卡車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 365,
    "chapter": 37,
    "category": "double-character",
    "word": "貨車",
    "zhuyin": "ㄏㄨㄛˋ ㄔㄜ",
    "distractorZhuyin": "ㄍㄨㄛˋ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-365.webp",
      "alt": "清楚呈現「貨車」的兒童插圖"
    },
    "speechText": "貨車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 366,
    "chapter": 37,
    "category": "double-character",
    "word": "單車",
    "zhuyin": "ㄉㄢ ㄔㄜ",
    "distractorZhuyin": "ㄊㄢ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-366.webp",
      "alt": "清楚呈現「單車」的兒童插圖"
    },
    "speechText": "單車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 367,
    "chapter": 37,
    "category": "double-character",
    "word": "機車",
    "zhuyin": "ㄐㄧ ㄔㄜ",
    "distractorZhuyin": "ㄑㄧ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-367.webp",
      "alt": "清楚呈現「機車」的兒童插圖"
    },
    "speechText": "機車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 368,
    "chapter": 37,
    "category": "double-character",
    "word": "輪船",
    "zhuyin": "ㄌㄨㄣˊ ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄋㄨㄣˊ ㄔㄨㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-368.webp",
      "alt": "清楚呈現「輪船」的兒童插圖"
    },
    "speechText": "輪船",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 369,
    "chapter": 37,
    "category": "double-character",
    "word": "帆船",
    "zhuyin": "ㄈㄢˊ ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄇㄢˊ ㄔㄨㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-369.webp",
      "alt": "清楚呈現「帆船」的兒童插圖"
    },
    "speechText": "帆船",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 370,
    "chapter": 37,
    "category": "double-character",
    "word": "漁船",
    "zhuyin": "ㄩˊ ㄔㄨㄢˊ",
    "distractorZhuyin": "ㄧˊ ㄔㄨㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-370.webp",
      "alt": "清楚呈現「漁船」的兒童插圖"
    },
    "speechText": "漁船",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 371,
    "chapter": 38,
    "category": "double-character",
    "word": "火箭",
    "zhuyin": "ㄏㄨㄛˇ ㄐㄧㄢˋ",
    "distractorZhuyin": "ㄍㄨㄛˇ ㄐㄧㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-371.webp",
      "alt": "清楚呈現「火箭」的兒童插圖"
    },
    "speechText": "火箭",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 372,
    "chapter": 38,
    "category": "double-character",
    "word": "車站",
    "zhuyin": "ㄔㄜ ㄓㄢˋ",
    "distractorZhuyin": "ㄓㄜ ㄓㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-372.webp",
      "alt": "清楚呈現「車站」的兒童插圖"
    },
    "speechText": "車站",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 373,
    "chapter": 38,
    "category": "double-character",
    "word": "機場",
    "zhuyin": "ㄐㄧ ㄔㄤˇ",
    "distractorZhuyin": "ㄑㄧ ㄔㄤˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-373.webp",
      "alt": "清楚呈現「機場」的兒童插圖"
    },
    "speechText": "機場",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 374,
    "chapter": 38,
    "category": "double-character",
    "word": "港口",
    "zhuyin": "ㄍㄤˇ ㄎㄡˇ",
    "distractorZhuyin": "ㄎㄤˇ ㄎㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-374.webp",
      "alt": "清楚呈現「港口」的兒童插圖"
    },
    "speechText": "港口",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 375,
    "chapter": 38,
    "category": "double-character",
    "word": "馬路",
    "zhuyin": "ㄇㄚˇ ㄌㄨˋ",
    "distractorZhuyin": "ㄈㄚˇ ㄌㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-375.webp",
      "alt": "清楚呈現「馬路」的兒童插圖"
    },
    "speechText": "馬路",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 376,
    "chapter": 38,
    "category": "double-character",
    "word": "隧道",
    "zhuyin": "ㄙㄨㄟˋ ㄉㄠˋ",
    "distractorZhuyin": "ㄕㄨㄟˋ ㄉㄠˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-376.webp",
      "alt": "清楚呈現「隧道」的兒童插圖"
    },
    "speechText": "隧道",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 377,
    "chapter": 38,
    "category": "double-character",
    "word": "城堡",
    "zhuyin": "ㄔㄥˊ ㄅㄠˇ",
    "distractorZhuyin": "ㄓㄥˊ ㄅㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-377.webp",
      "alt": "清楚呈現「城堡」的兒童插圖"
    },
    "speechText": "城堡",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 378,
    "chapter": 38,
    "category": "double-character",
    "word": "商店",
    "zhuyin": "ㄕㄤ ㄉㄧㄢˋ",
    "distractorZhuyin": "ㄙㄤ ㄉㄧㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-378.webp",
      "alt": "清楚呈現「商店」的兒童插圖"
    },
    "speechText": "商店",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 379,
    "chapter": 38,
    "category": "double-character",
    "word": "市場",
    "zhuyin": "ㄕˋ ㄔㄤˇ",
    "distractorZhuyin": "ㄙˋ ㄔㄤˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-379.webp",
      "alt": "清楚呈現「市場」的兒童插圖"
    },
    "speechText": "市場",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 380,
    "chapter": 38,
    "category": "double-character",
    "word": "醫院",
    "zhuyin": "ㄧ ㄩㄢˋ",
    "distractorZhuyin": "ㄩ ㄩㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-380.webp",
      "alt": "清楚呈現「醫院」的兒童插圖"
    },
    "speechText": "醫院",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 381,
    "chapter": 39,
    "category": "double-character",
    "word": "郵局",
    "zhuyin": "ㄧㄡˊ ㄐㄩˊ",
    "distractorZhuyin": "ㄩㄡˊ ㄐㄩˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-381.webp",
      "alt": "清楚呈現「郵局」的兒童插圖"
    },
    "speechText": "郵局",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 382,
    "chapter": 39,
    "category": "double-character",
    "word": "銀行",
    "zhuyin": "ㄧㄣˊ ㄏㄤˊ",
    "distractorZhuyin": "ㄩㄣˊ ㄏㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-382.webp",
      "alt": "清楚呈現「銀行」的兒童插圖"
    },
    "speechText": "銀行",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 383,
    "chapter": 39,
    "category": "double-character",
    "word": "餐廳",
    "zhuyin": "ㄘㄢ ㄊㄧㄥ",
    "distractorZhuyin": "ㄗㄢ ㄊㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-383.webp",
      "alt": "清楚呈現「餐廳」的兒童插圖"
    },
    "speechText": "餐廳",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 384,
    "chapter": 39,
    "category": "double-character",
    "word": "農場",
    "zhuyin": "ㄋㄨㄥˊ ㄔㄤˇ",
    "distractorZhuyin": "ㄌㄨㄥˊ ㄔㄤˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-384.webp",
      "alt": "清楚呈現「農場」的兒童插圖"
    },
    "speechText": "農場",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 385,
    "chapter": 39,
    "category": "double-character",
    "word": "動物",
    "zhuyin": "ㄉㄨㄥˋ ㄨˋ",
    "distractorZhuyin": "ㄊㄨㄥˋ ㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-385.webp",
      "alt": "清楚呈現「動物」的兒童插圖"
    },
    "speechText": "動物",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 386,
    "chapter": 39,
    "category": "double-character",
    "word": "起床",
    "zhuyin": "ㄑㄧˇ ㄔㄨㄤˊ",
    "distractorZhuyin": "ㄐㄧˇ ㄔㄨㄤˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-386.webp",
      "alt": "清楚呈現「起床」的兒童插圖"
    },
    "speechText": "起床",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 387,
    "chapter": 39,
    "category": "double-character",
    "word": "刷牙",
    "zhuyin": "ㄕㄨㄚ ㄧㄚˊ",
    "distractorZhuyin": "ㄙㄨㄚ ㄧㄚˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-387.webp",
      "alt": "清楚呈現「刷牙」的兒童插圖"
    },
    "speechText": "刷牙",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 388,
    "chapter": 39,
    "category": "double-character",
    "word": "洗手",
    "zhuyin": "ㄒㄧˇ ㄕㄡˇ",
    "distractorZhuyin": "ㄑㄧˇ ㄕㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-388.webp",
      "alt": "清楚呈現「洗手」的兒童插圖"
    },
    "speechText": "洗手",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 389,
    "chapter": 39,
    "category": "double-character",
    "word": "洗澡",
    "zhuyin": "ㄒㄧˇ ㄗㄠˇ",
    "distractorZhuyin": "ㄑㄧˇ ㄗㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-389.webp",
      "alt": "清楚呈現「洗澡」的兒童插圖"
    },
    "speechText": "洗澡",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 390,
    "chapter": 39,
    "category": "double-character",
    "word": "吃飯",
    "zhuyin": "ㄔ ㄈㄢˋ",
    "distractorZhuyin": "ㄓ ㄈㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-390.webp",
      "alt": "清楚呈現「吃飯」的兒童插圖"
    },
    "speechText": "吃飯",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 391,
    "chapter": 40,
    "category": "double-character",
    "word": "走路",
    "zhuyin": "ㄗㄡˇ ㄌㄨˋ",
    "distractorZhuyin": "ㄘㄡˇ ㄌㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-391.webp",
      "alt": "清楚呈現「走路」的兒童插圖"
    },
    "speechText": "走路",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 392,
    "chapter": 40,
    "category": "double-character",
    "word": "跑步",
    "zhuyin": "ㄆㄠˇ ㄅㄨˋ",
    "distractorZhuyin": "ㄅㄠˇ ㄅㄨˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-392.webp",
      "alt": "清楚呈現「跑步」的兒童插圖"
    },
    "speechText": "跑步",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 393,
    "chapter": 40,
    "category": "double-character",
    "word": "跳舞",
    "zhuyin": "ㄊㄧㄠˋ ㄨˇ",
    "distractorZhuyin": "ㄉㄧㄠˋ ㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-393.webp",
      "alt": "清楚呈現「跳舞」的兒童插圖"
    },
    "speechText": "跳舞",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 394,
    "chapter": 40,
    "category": "double-character",
    "word": "唱歌",
    "zhuyin": "ㄔㄤˋ ㄍㄜ",
    "distractorZhuyin": "ㄓㄤˋ ㄍㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-394.webp",
      "alt": "清楚呈現「唱歌」的兒童插圖"
    },
    "speechText": "唱歌",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 395,
    "chapter": 40,
    "category": "double-character",
    "word": "畫畫",
    "zhuyin": "ㄏㄨㄚˋ ㄏㄨㄚˋ",
    "distractorZhuyin": "ㄍㄨㄚˋ ㄏㄨㄚˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-395.webp",
      "alt": "清楚呈現「畫畫」的兒童插圖"
    },
    "speechText": "畫畫",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 396,
    "chapter": 40,
    "category": "double-character",
    "word": "寫字",
    "zhuyin": "ㄒㄧㄝˇ ㄗˋ",
    "distractorZhuyin": "ㄑㄧㄝˇ ㄗˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-396.webp",
      "alt": "清楚呈現「寫字」的兒童插圖"
    },
    "speechText": "寫字",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 397,
    "chapter": 40,
    "category": "double-character",
    "word": "讀書",
    "zhuyin": "ㄉㄨˊ ㄕㄨ",
    "distractorZhuyin": "ㄊㄨˊ ㄕㄨ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-397.webp",
      "alt": "清楚呈現「讀書」的兒童插圖"
    },
    "speechText": "讀書",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 398,
    "chapter": 40,
    "category": "double-character",
    "word": "拍手",
    "zhuyin": "ㄆㄞ ㄕㄡˇ",
    "distractorZhuyin": "ㄅㄞ ㄕㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-398.webp",
      "alt": "清楚呈現「拍手」的兒童插圖"
    },
    "speechText": "拍手",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 399,
    "chapter": 40,
    "category": "double-character",
    "word": "游泳",
    "zhuyin": "ㄧㄡˊ ㄩㄥˇ",
    "distractorZhuyin": "ㄩㄡˊ ㄩㄥˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-399.webp",
      "alt": "清楚呈現「游泳」的兒童插圖"
    },
    "speechText": "游泳",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 400,
    "chapter": 40,
    "category": "double-character",
    "word": "騎車",
    "zhuyin": "ㄑㄧˊ ㄔㄜ",
    "distractorZhuyin": "ㄐㄧˊ ㄔㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-400.webp",
      "alt": "清楚呈現「騎車」的兒童插圖"
    },
    "speechText": "騎車",
    "learningFocus": "聽辨詞語中的注音與聲調"
  }
];

if (typeof module === 'object' && module.exports) {
  module.exports = CAT_ZHUYIN_LEVELS_301_400_DATA;
} else {
  globalThis.CAT_ZHUYIN_LEVELS_301_400 = CAT_ZHUYIN_LEVELS_301_400_DATA;
}
