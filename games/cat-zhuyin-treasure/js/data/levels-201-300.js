'use strict';

const CAT_ZHUYIN_LEVELS_201_300_DATA = [
  {
    "id": 201,
    "chapter": 21,
    "category": "double-character",
    "word": "爸爸",
    "zhuyin": "ㄅㄚˋ ˙ㄅㄚ",
    "distractorZhuyin": "ㄆㄚˋ ˙ㄅㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-201.webp",
      "alt": "清楚呈現「爸爸」的兒童插圖"
    },
    "speechText": "爸爸",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 202,
    "chapter": 21,
    "category": "double-character",
    "word": "媽媽",
    "zhuyin": "ㄇㄚ ˙ㄇㄚ",
    "distractorZhuyin": "ㄈㄚ ˙ㄇㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-202.webp",
      "alt": "清楚呈現「媽媽」的兒童插圖"
    },
    "speechText": "媽媽",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 203,
    "chapter": 21,
    "category": "double-character",
    "word": "哥哥",
    "zhuyin": "ㄍㄜ ˙ㄍㄜ",
    "distractorZhuyin": "ㄎㄜ ˙ㄍㄜ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-203.webp",
      "alt": "清楚呈現「哥哥」的兒童插圖"
    },
    "speechText": "哥哥",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 204,
    "chapter": 21,
    "category": "double-character",
    "word": "姐姐",
    "zhuyin": "ㄐㄧㄝˇ ˙ㄐㄧㄝ",
    "distractorZhuyin": "ㄑㄧㄝˇ ˙ㄐㄧㄝ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-204.webp",
      "alt": "清楚呈現「姐姐」的兒童插圖"
    },
    "speechText": "姐姐",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 205,
    "chapter": 21,
    "category": "double-character",
    "word": "弟弟",
    "zhuyin": "ㄉㄧˋ ˙ㄉㄧ",
    "distractorZhuyin": "ㄊㄧˋ ˙ㄉㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-205.webp",
      "alt": "清楚呈現「弟弟」的兒童插圖"
    },
    "speechText": "弟弟",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 206,
    "chapter": 21,
    "category": "double-character",
    "word": "妹妹",
    "zhuyin": "ㄇㄟˋ ˙ㄇㄟ",
    "distractorZhuyin": "ㄈㄟˋ ˙ㄇㄟ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-206.webp",
      "alt": "清楚呈現「妹妹」的兒童插圖"
    },
    "speechText": "妹妹",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 207,
    "chapter": 21,
    "category": "double-character",
    "word": "爺爺",
    "zhuyin": "ㄧㄝˊ ˙ㄧㄝ",
    "distractorZhuyin": "ㄩㄝˊ ˙ㄧㄝ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-207.webp",
      "alt": "清楚呈現「爺爺」的兒童插圖"
    },
    "speechText": "爺爺",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 208,
    "chapter": 21,
    "category": "double-character",
    "word": "奶奶",
    "zhuyin": "ㄋㄞˇ ˙ㄋㄞ",
    "distractorZhuyin": "ㄌㄞˇ ˙ㄋㄞ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-208.webp",
      "alt": "清楚呈現「奶奶」的兒童插圖"
    },
    "speechText": "奶奶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 209,
    "chapter": 21,
    "category": "double-character",
    "word": "朋友",
    "zhuyin": "ㄆㄥˊ ㄧㄡˇ",
    "distractorZhuyin": "ㄅㄥˊ ㄧㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-209.webp",
      "alt": "清楚呈現「朋友」的兒童插圖"
    },
    "speechText": "朋友",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 210,
    "chapter": 21,
    "category": "double-character",
    "word": "同學",
    "zhuyin": "ㄊㄨㄥˊ ㄒㄩㄝˊ",
    "distractorZhuyin": "ㄉㄨㄥˊ ㄒㄩㄝˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-210.webp",
      "alt": "清楚呈現「同學」的兒童插圖"
    },
    "speechText": "同學",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 211,
    "chapter": 22,
    "category": "double-character",
    "word": "醫生",
    "zhuyin": "ㄧ ㄕㄥ",
    "distractorZhuyin": "ㄩ ㄕㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-211.webp",
      "alt": "清楚呈現「醫生」的兒童插圖"
    },
    "speechText": "醫生",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 212,
    "chapter": 22,
    "category": "double-character",
    "word": "護士",
    "zhuyin": "ㄏㄨˋ ㄕˋ",
    "distractorZhuyin": "ㄍㄨˋ ㄕˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-212.webp",
      "alt": "清楚呈現「護士」的兒童插圖"
    },
    "speechText": "護士",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 213,
    "chapter": 22,
    "category": "double-character",
    "word": "警察",
    "zhuyin": "ㄐㄧㄥˇ ㄔㄚˊ",
    "distractorZhuyin": "ㄑㄧㄥˇ ㄔㄚˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-213.webp",
      "alt": "清楚呈現「警察」的兒童插圖"
    },
    "speechText": "警察",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 214,
    "chapter": 22,
    "category": "double-character",
    "word": "農夫",
    "zhuyin": "ㄋㄨㄥˊ ㄈㄨ",
    "distractorZhuyin": "ㄌㄨㄥˊ ㄈㄨ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-214.webp",
      "alt": "清楚呈現「農夫」的兒童插圖"
    },
    "speechText": "農夫",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 215,
    "chapter": 22,
    "category": "double-character",
    "word": "工人",
    "zhuyin": "ㄍㄨㄥ ㄖㄣˊ",
    "distractorZhuyin": "ㄎㄨㄥ ㄖㄣˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-215.webp",
      "alt": "清楚呈現「工人」的兒童插圖"
    },
    "speechText": "工人",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 216,
    "chapter": 22,
    "category": "double-character",
    "word": "廚師",
    "zhuyin": "ㄔㄨˊ ㄕ",
    "distractorZhuyin": "ㄓㄨˊ ㄕ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-216.webp",
      "alt": "清楚呈現「廚師」的兒童插圖"
    },
    "speechText": "廚師",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 217,
    "chapter": 22,
    "category": "double-character",
    "word": "司機",
    "zhuyin": "ㄙ ㄐㄧ",
    "distractorZhuyin": "ㄕ ㄐㄧ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-217.webp",
      "alt": "清楚呈現「司機」的兒童插圖"
    },
    "speechText": "司機",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 218,
    "chapter": 22,
    "category": "double-character",
    "word": "畫家",
    "zhuyin": "ㄏㄨㄚˋ ㄐㄧㄚ",
    "distractorZhuyin": "ㄍㄨㄚˋ ㄐㄧㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-218.webp",
      "alt": "清楚呈現「畫家」的兒童插圖"
    },
    "speechText": "畫家",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 219,
    "chapter": 22,
    "category": "double-character",
    "word": "歌手",
    "zhuyin": "ㄍㄜ ㄕㄡˇ",
    "distractorZhuyin": "ㄎㄜ ㄕㄡˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-219.webp",
      "alt": "清楚呈現「歌手」的兒童插圖"
    },
    "speechText": "歌手",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 220,
    "chapter": 22,
    "category": "double-character",
    "word": "客人",
    "zhuyin": "ㄎㄜˋ ㄖㄣˊ",
    "distractorZhuyin": "ㄍㄜˋ ㄖㄣˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-220.webp",
      "alt": "清楚呈現「客人」的兒童插圖"
    },
    "speechText": "客人",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 221,
    "chapter": 23,
    "category": "double-character",
    "word": "頭髮",
    "zhuyin": "ㄊㄡˊ ㄈㄚˇ",
    "distractorZhuyin": "ㄉㄡˊ ㄈㄚˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-221.webp",
      "alt": "清楚呈現「頭髮」的兒童插圖"
    },
    "speechText": "頭髮",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 222,
    "chapter": 23,
    "category": "double-character",
    "word": "眉毛",
    "zhuyin": "ㄇㄟˊ ㄇㄠˊ",
    "distractorZhuyin": "ㄈㄟˊ ㄇㄠˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-222.webp",
      "alt": "清楚呈現「眉毛」的兒童插圖"
    },
    "speechText": "眉毛",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 223,
    "chapter": 23,
    "category": "double-character",
    "word": "眼睛",
    "zhuyin": "ㄧㄢˇ ㄐㄧㄥ",
    "distractorZhuyin": "ㄩㄢˇ ㄐㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-223.webp",
      "alt": "清楚呈現「眼睛」的兒童插圖"
    },
    "speechText": "眼睛",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 224,
    "chapter": 23,
    "category": "double-character",
    "word": "耳朵",
    "zhuyin": "ㄦˇ ㄉㄨㄛˇ",
    "distractorZhuyin": "ㄜˇ ㄉㄨㄛˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-224.webp",
      "alt": "清楚呈現「耳朵」的兒童插圖"
    },
    "speechText": "耳朵",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 225,
    "chapter": 23,
    "category": "double-character",
    "word": "鼻子",
    "zhuyin": "ㄅㄧˊ ˙ㄗ",
    "distractorZhuyin": "ㄆㄧˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-225.webp",
      "alt": "清楚呈現「鼻子」的兒童插圖"
    },
    "speechText": "鼻子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 226,
    "chapter": 23,
    "category": "double-character",
    "word": "嘴巴",
    "zhuyin": "ㄗㄨㄟˇ ㄅㄚ",
    "distractorZhuyin": "ㄘㄨㄟˇ ㄅㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-226.webp",
      "alt": "清楚呈現「嘴巴」的兒童插圖"
    },
    "speechText": "嘴巴",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 227,
    "chapter": 23,
    "category": "double-character",
    "word": "牙齒",
    "zhuyin": "ㄧㄚˊ ㄔˇ",
    "distractorZhuyin": "ㄩㄚˊ ㄔˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-227.webp",
      "alt": "清楚呈現「牙齒」的兒童插圖"
    },
    "speechText": "牙齒",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 228,
    "chapter": 23,
    "category": "double-character",
    "word": "舌頭",
    "zhuyin": "ㄕㄜˊ ˙ㄊㄡ",
    "distractorZhuyin": "ㄙㄜˊ ˙ㄊㄡ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-228.webp",
      "alt": "清楚呈現「舌頭」的兒童插圖"
    },
    "speechText": "舌頭",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 229,
    "chapter": 23,
    "category": "double-character",
    "word": "脖子",
    "zhuyin": "ㄅㄛˊ ˙ㄗ",
    "distractorZhuyin": "ㄆㄛˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-229.webp",
      "alt": "清楚呈現「脖子」的兒童插圖"
    },
    "speechText": "脖子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 230,
    "chapter": 23,
    "category": "double-character",
    "word": "肩膀",
    "zhuyin": "ㄐㄧㄢ ㄅㄤˇ",
    "distractorZhuyin": "ㄑㄧㄢ ㄅㄤˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-230.webp",
      "alt": "清楚呈現「肩膀」的兒童插圖"
    },
    "speechText": "肩膀",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 231,
    "chapter": 24,
    "category": "double-character",
    "word": "手臂",
    "zhuyin": "ㄕㄡˇ ㄅㄧˋ",
    "distractorZhuyin": "ㄙㄡˇ ㄅㄧˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-231.webp",
      "alt": "清楚呈現「手臂」的兒童插圖"
    },
    "speechText": "手臂",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 232,
    "chapter": 24,
    "category": "double-character",
    "word": "手指",
    "zhuyin": "ㄕㄡˇ ㄓˇ",
    "distractorZhuyin": "ㄙㄡˇ ㄓˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-232.webp",
      "alt": "清楚呈現「手指」的兒童插圖"
    },
    "speechText": "手指",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 233,
    "chapter": 24,
    "category": "double-character",
    "word": "肚子",
    "zhuyin": "ㄉㄨˇ ˙ㄗ",
    "distractorZhuyin": "ㄊㄨˇ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-233.webp",
      "alt": "清楚呈現「肚子」的兒童插圖"
    },
    "speechText": "肚子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 234,
    "chapter": 24,
    "category": "double-character",
    "word": "膝蓋",
    "zhuyin": "ㄒㄧ ㄍㄞˋ",
    "distractorZhuyin": "ㄑㄧ ㄍㄞˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-234.webp",
      "alt": "清楚呈現「膝蓋」的兒童插圖"
    },
    "speechText": "膝蓋",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 235,
    "chapter": 24,
    "category": "double-character",
    "word": "腳趾",
    "zhuyin": "ㄐㄧㄠˇ ㄓˇ",
    "distractorZhuyin": "ㄑㄧㄠˇ ㄓˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-235.webp",
      "alt": "清楚呈現「腳趾」的兒童插圖"
    },
    "speechText": "腳趾",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 236,
    "chapter": 24,
    "category": "double-character",
    "word": "外套",
    "zhuyin": "ㄨㄞˋ ㄊㄠˋ",
    "distractorZhuyin": "ㄩㄞˋ ㄊㄠˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-236.webp",
      "alt": "清楚呈現「外套」的兒童插圖"
    },
    "speechText": "外套",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 237,
    "chapter": 24,
    "category": "double-character",
    "word": "襯衫",
    "zhuyin": "ㄔㄣˋ ㄕㄢ",
    "distractorZhuyin": "ㄓㄣˋ ㄕㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-237.webp",
      "alt": "清楚呈現「襯衫」的兒童插圖"
    },
    "speechText": "襯衫",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 238,
    "chapter": 24,
    "category": "double-character",
    "word": "裙子",
    "zhuyin": "ㄑㄩㄣˊ ˙ㄗ",
    "distractorZhuyin": "ㄐㄩㄣˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-238.webp",
      "alt": "清楚呈現「裙子」的兒童插圖"
    },
    "speechText": "裙子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 239,
    "chapter": 24,
    "category": "double-character",
    "word": "襪子",
    "zhuyin": "ㄨㄚˋ ˙ㄗ",
    "distractorZhuyin": "ㄩㄚˋ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-239.webp",
      "alt": "清楚呈現「襪子」的兒童插圖"
    },
    "speechText": "襪子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 240,
    "chapter": 24,
    "category": "double-character",
    "word": "帽子",
    "zhuyin": "ㄇㄠˋ ˙ㄗ",
    "distractorZhuyin": "ㄈㄠˋ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-240.webp",
      "alt": "清楚呈現「帽子」的兒童插圖"
    },
    "speechText": "帽子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 241,
    "chapter": 25,
    "category": "double-character",
    "word": "黑熊",
    "zhuyin": "ㄏㄟ ㄒㄩㄥˊ",
    "distractorZhuyin": "ㄍㄟ ㄒㄩㄥˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-241.webp",
      "alt": "清楚呈現「黑熊」的兒童插圖"
    },
    "speechText": "黑熊",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 242,
    "chapter": 25,
    "category": "double-character",
    "word": "老虎",
    "zhuyin": "ㄌㄠˇ ㄏㄨˇ",
    "distractorZhuyin": "ㄋㄠˇ ㄏㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-242.webp",
      "alt": "清楚呈現「老虎」的兒童插圖"
    },
    "speechText": "老虎",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 243,
    "chapter": 25,
    "category": "double-character",
    "word": "獅子",
    "zhuyin": "ㄕ ˙ㄗ",
    "distractorZhuyin": "ㄙ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-243.webp",
      "alt": "清楚呈現「獅子」的兒童插圖"
    },
    "speechText": "獅子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 244,
    "chapter": 25,
    "category": "double-character",
    "word": "猴子",
    "zhuyin": "ㄏㄡˊ ˙ㄗ",
    "distractorZhuyin": "ㄍㄡˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-244.webp",
      "alt": "清楚呈現「猴子」的兒童插圖"
    },
    "speechText": "猴子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 245,
    "chapter": 25,
    "category": "double-character",
    "word": "松鼠",
    "zhuyin": "ㄙㄨㄥ ㄕㄨˇ",
    "distractorZhuyin": "ㄕㄨㄥ ㄕㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-245.webp",
      "alt": "清楚呈現「松鼠」的兒童插圖"
    },
    "speechText": "松鼠",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 246,
    "chapter": 25,
    "category": "double-character",
    "word": "狐狸",
    "zhuyin": "ㄏㄨˊ ㄌㄧˊ",
    "distractorZhuyin": "ㄍㄨˊ ㄌㄧˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-246.webp",
      "alt": "清楚呈現「狐狸」的兒童插圖"
    },
    "speechText": "狐狸",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 247,
    "chapter": 25,
    "category": "double-character",
    "word": "斑馬",
    "zhuyin": "ㄅㄢ ㄇㄚˇ",
    "distractorZhuyin": "ㄆㄢ ㄇㄚˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-247.webp",
      "alt": "清楚呈現「斑馬」的兒童插圖"
    },
    "speechText": "斑馬",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 248,
    "chapter": 25,
    "category": "double-character",
    "word": "河馬",
    "zhuyin": "ㄏㄜˊ ㄇㄚˇ",
    "distractorZhuyin": "ㄍㄜˊ ㄇㄚˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-248.webp",
      "alt": "清楚呈現「河馬」的兒童插圖"
    },
    "speechText": "河馬",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 249,
    "chapter": 25,
    "category": "double-character",
    "word": "犀牛",
    "zhuyin": "ㄒㄧ ㄋㄧㄡˊ",
    "distractorZhuyin": "ㄑㄧ ㄋㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-249.webp",
      "alt": "清楚呈現「犀牛」的兒童插圖"
    },
    "speechText": "犀牛",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 250,
    "chapter": 25,
    "category": "double-character",
    "word": "袋鼠",
    "zhuyin": "ㄉㄞˋ ㄕㄨˇ",
    "distractorZhuyin": "ㄊㄞˋ ㄕㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-250.webp",
      "alt": "清楚呈現「袋鼠」的兒童插圖"
    },
    "speechText": "袋鼠",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 251,
    "chapter": 26,
    "category": "double-character",
    "word": "駱駝",
    "zhuyin": "ㄌㄨㄛˋ ㄊㄨㄛˊ",
    "distractorZhuyin": "ㄋㄨㄛˋ ㄊㄨㄛˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-251.webp",
      "alt": "清楚呈現「駱駝」的兒童插圖"
    },
    "speechText": "駱駝",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 252,
    "chapter": 26,
    "category": "double-character",
    "word": "企鵝",
    "zhuyin": "ㄑㄧˋ ㄜˊ",
    "distractorZhuyin": "ㄐㄧˋ ㄜˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-252.webp",
      "alt": "清楚呈現「企鵝」的兒童插圖"
    },
    "speechText": "企鵝",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 253,
    "chapter": 26,
    "category": "double-character",
    "word": "海豚",
    "zhuyin": "ㄏㄞˇ ㄊㄨㄣˊ",
    "distractorZhuyin": "ㄍㄞˇ ㄊㄨㄣˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-253.webp",
      "alt": "清楚呈現「海豚」的兒童插圖"
    },
    "speechText": "海豚",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 254,
    "chapter": 26,
    "category": "double-character",
    "word": "鯨魚",
    "zhuyin": "ㄐㄧㄥ ㄩˊ",
    "distractorZhuyin": "ㄑㄧㄥ ㄩˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-254.webp",
      "alt": "清楚呈現「鯨魚」的兒童插圖"
    },
    "speechText": "鯨魚",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 255,
    "chapter": 26,
    "category": "double-character",
    "word": "鯊魚",
    "zhuyin": "ㄕㄚ ㄩˊ",
    "distractorZhuyin": "ㄙㄚ ㄩˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-255.webp",
      "alt": "清楚呈現「鯊魚」的兒童插圖"
    },
    "speechText": "鯊魚",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 256,
    "chapter": 26,
    "category": "double-character",
    "word": "章魚",
    "zhuyin": "ㄓㄤ ㄩˊ",
    "distractorZhuyin": "ㄔㄤ ㄩˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-256.webp",
      "alt": "清楚呈現「章魚」的兒童插圖"
    },
    "speechText": "章魚",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 257,
    "chapter": 26,
    "category": "double-character",
    "word": "海星",
    "zhuyin": "ㄏㄞˇ ㄒㄧㄥ",
    "distractorZhuyin": "ㄍㄞˇ ㄒㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-257.webp",
      "alt": "清楚呈現「海星」的兒童插圖"
    },
    "speechText": "海星",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 258,
    "chapter": 26,
    "category": "double-character",
    "word": "水母",
    "zhuyin": "ㄕㄨㄟˇ ㄇㄨˇ",
    "distractorZhuyin": "ㄙㄨㄟˇ ㄇㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-258.webp",
      "alt": "清楚呈現「水母」的兒童插圖"
    },
    "speechText": "水母",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 259,
    "chapter": 26,
    "category": "double-character",
    "word": "青蛙",
    "zhuyin": "ㄑㄧㄥ ㄨㄚ",
    "distractorZhuyin": "ㄐㄧㄥ ㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-259.webp",
      "alt": "清楚呈現「青蛙」的兒童插圖"
    },
    "speechText": "青蛙",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 260,
    "chapter": 26,
    "category": "double-character",
    "word": "蝸牛",
    "zhuyin": "ㄍㄨㄚ ㄋㄧㄡˊ",
    "distractorZhuyin": "ㄎㄨㄚ ㄋㄧㄡˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-260.webp",
      "alt": "清楚呈現「蝸牛」的兒童插圖"
    },
    "speechText": "蝸牛",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 261,
    "chapter": 27,
    "category": "double-character",
    "word": "螞蟻",
    "zhuyin": "ㄇㄚˇ ㄧˇ",
    "distractorZhuyin": "ㄈㄚˇ ㄧˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-261.webp",
      "alt": "清楚呈現「螞蟻」的兒童插圖"
    },
    "speechText": "螞蟻",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 262,
    "chapter": 27,
    "category": "double-character",
    "word": "蜜蜂",
    "zhuyin": "ㄇㄧˋ ㄈㄥ",
    "distractorZhuyin": "ㄈㄧˋ ㄈㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-262.webp",
      "alt": "清楚呈現「蜜蜂」的兒童插圖"
    },
    "speechText": "蜜蜂",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 263,
    "chapter": 27,
    "category": "double-character",
    "word": "蜻蜓",
    "zhuyin": "ㄑㄧㄥ ㄊㄧㄥˊ",
    "distractorZhuyin": "ㄐㄧㄥ ㄊㄧㄥˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-263.webp",
      "alt": "清楚呈現「蜻蜓」的兒童插圖"
    },
    "speechText": "蜻蜓",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 264,
    "chapter": 27,
    "category": "double-character",
    "word": "蚯蚓",
    "zhuyin": "ㄑㄧㄡ ㄧㄣˇ",
    "distractorZhuyin": "ㄐㄧㄡ ㄧㄣˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-264.webp",
      "alt": "清楚呈現「蚯蚓」的兒童插圖"
    },
    "speechText": "蚯蚓",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 265,
    "chapter": 27,
    "category": "double-character",
    "word": "蜘蛛",
    "zhuyin": "ㄓ ㄓㄨ",
    "distractorZhuyin": "ㄔ ㄓㄨ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-265.webp",
      "alt": "清楚呈現「蜘蛛」的兒童插圖"
    },
    "speechText": "蜘蛛",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 266,
    "chapter": 27,
    "category": "double-character",
    "word": "鸚鵡",
    "zhuyin": "ㄧㄥ ㄨˇ",
    "distractorZhuyin": "ㄩㄥ ㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-266.webp",
      "alt": "清楚呈現「鸚鵡」的兒童插圖"
    },
    "speechText": "鸚鵡",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 267,
    "chapter": 27,
    "category": "double-character",
    "word": "麻雀",
    "zhuyin": "ㄇㄚˊ ㄑㄩㄝˋ",
    "distractorZhuyin": "ㄈㄚˊ ㄑㄩㄝˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-267.webp",
      "alt": "清楚呈現「麻雀」的兒童插圖"
    },
    "speechText": "麻雀",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 268,
    "chapter": 27,
    "category": "double-character",
    "word": "白飯",
    "zhuyin": "ㄅㄞˊ ㄈㄢˋ",
    "distractorZhuyin": "ㄆㄞˊ ㄈㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-268.webp",
      "alt": "清楚呈現「白飯」的兒童插圖"
    },
    "speechText": "白飯",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 269,
    "chapter": 27,
    "category": "double-character",
    "word": "麵包",
    "zhuyin": "ㄇㄧㄢˋ ㄅㄠ",
    "distractorZhuyin": "ㄈㄧㄢˋ ㄅㄠ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-269.webp",
      "alt": "清楚呈現「麵包」的兒童插圖"
    },
    "speechText": "麵包",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 270,
    "chapter": 27,
    "category": "double-character",
    "word": "饅頭",
    "zhuyin": "ㄇㄢˊ ˙ㄊㄡ",
    "distractorZhuyin": "ㄈㄢˊ ˙ㄊㄡ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-270.webp",
      "alt": "清楚呈現「饅頭」的兒童插圖"
    },
    "speechText": "饅頭",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 271,
    "chapter": 28,
    "category": "double-character",
    "word": "水餃",
    "zhuyin": "ㄕㄨㄟˇ ㄐㄧㄠˇ",
    "distractorZhuyin": "ㄙㄨㄟˇ ㄐㄧㄠˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-271.webp",
      "alt": "清楚呈現「水餃」的兒童插圖"
    },
    "speechText": "水餃",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 272,
    "chapter": 28,
    "category": "double-character",
    "word": "麵條",
    "zhuyin": "ㄇㄧㄢˋ ㄊㄧㄠˊ",
    "distractorZhuyin": "ㄈㄧㄢˋ ㄊㄧㄠˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-272.webp",
      "alt": "清楚呈現「麵條」的兒童插圖"
    },
    "speechText": "麵條",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 273,
    "chapter": 28,
    "category": "double-character",
    "word": "稀飯",
    "zhuyin": "ㄒㄧ ㄈㄢˋ",
    "distractorZhuyin": "ㄑㄧ ㄈㄢˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-273.webp",
      "alt": "清楚呈現「稀飯」的兒童插圖"
    },
    "speechText": "稀飯",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 274,
    "chapter": 28,
    "category": "double-character",
    "word": "湯圓",
    "zhuyin": "ㄊㄤ ㄩㄢˊ",
    "distractorZhuyin": "ㄉㄤ ㄩㄢˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-274.webp",
      "alt": "清楚呈現「湯圓」的兒童插圖"
    },
    "speechText": "湯圓",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 275,
    "chapter": 28,
    "category": "double-character",
    "word": "餅乾",
    "zhuyin": "ㄅㄧㄥˇ ㄍㄢ",
    "distractorZhuyin": "ㄆㄧㄥˇ ㄍㄢ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-275.webp",
      "alt": "清楚呈現「餅乾」的兒童插圖"
    },
    "speechText": "餅乾",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 276,
    "chapter": 28,
    "category": "double-character",
    "word": "糖果",
    "zhuyin": "ㄊㄤˊ ㄍㄨㄛˇ",
    "distractorZhuyin": "ㄉㄤˊ ㄍㄨㄛˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-276.webp",
      "alt": "清楚呈現「糖果」的兒童插圖"
    },
    "speechText": "糖果",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 277,
    "chapter": 28,
    "category": "double-character",
    "word": "布丁",
    "zhuyin": "ㄅㄨˋ ㄉㄧㄥ",
    "distractorZhuyin": "ㄆㄨˋ ㄉㄧㄥ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-277.webp",
      "alt": "清楚呈現「布丁」的兒童插圖"
    },
    "speechText": "布丁",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 278,
    "chapter": 28,
    "category": "double-character",
    "word": "牛奶",
    "zhuyin": "ㄋㄧㄡˊ ㄋㄞˇ",
    "distractorZhuyin": "ㄌㄧㄡˊ ㄋㄞˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-278.webp",
      "alt": "清楚呈現「牛奶」的兒童插圖"
    },
    "speechText": "牛奶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 279,
    "chapter": 28,
    "category": "double-character",
    "word": "豆漿",
    "zhuyin": "ㄉㄡˋ ㄐㄧㄤ",
    "distractorZhuyin": "ㄊㄡˋ ㄐㄧㄤ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-279.webp",
      "alt": "清楚呈現「豆漿」的兒童插圖"
    },
    "speechText": "豆漿",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 280,
    "chapter": 28,
    "category": "double-character",
    "word": "果汁",
    "zhuyin": "ㄍㄨㄛˇ ㄓ",
    "distractorZhuyin": "ㄎㄨㄛˇ ㄓ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-280.webp",
      "alt": "清楚呈現「果汁」的兒童插圖"
    },
    "speechText": "果汁",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 281,
    "chapter": 29,
    "category": "double-character",
    "word": "汽水",
    "zhuyin": "ㄑㄧˋ ㄕㄨㄟˇ",
    "distractorZhuyin": "ㄐㄧˋ ㄕㄨㄟˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-281.webp",
      "alt": "清楚呈現「汽水」的兒童插圖"
    },
    "speechText": "汽水",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 282,
    "chapter": 29,
    "category": "double-character",
    "word": "開水",
    "zhuyin": "ㄎㄞ ㄕㄨㄟˇ",
    "distractorZhuyin": "ㄍㄞ ㄕㄨㄟˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-282.webp",
      "alt": "清楚呈現「開水」的兒童插圖"
    },
    "speechText": "開水",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 283,
    "chapter": 29,
    "category": "double-character",
    "word": "綠茶",
    "zhuyin": "ㄌㄩˋ ㄔㄚˊ",
    "distractorZhuyin": "ㄋㄩˋ ㄔㄚˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-283.webp",
      "alt": "清楚呈現「綠茶」的兒童插圖"
    },
    "speechText": "綠茶",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 284,
    "chapter": 29,
    "category": "double-character",
    "word": "咖啡",
    "zhuyin": "ㄎㄚ ㄈㄟ",
    "distractorZhuyin": "ㄍㄚ ㄈㄟ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-284.webp",
      "alt": "清楚呈現「咖啡」的兒童插圖"
    },
    "speechText": "咖啡",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 285,
    "chapter": 29,
    "category": "double-character",
    "word": "豆腐",
    "zhuyin": "ㄉㄡˋ ㄈㄨˇ",
    "distractorZhuyin": "ㄊㄡˋ ㄈㄨˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-285.webp",
      "alt": "清楚呈現「豆腐」的兒童插圖"
    },
    "speechText": "豆腐",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 286,
    "chapter": 29,
    "category": "double-character",
    "word": "玉米",
    "zhuyin": "ㄩˋ ㄇㄧˇ",
    "distractorZhuyin": "ㄧˋ ㄇㄧˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-286.webp",
      "alt": "清楚呈現「玉米」的兒童插圖"
    },
    "speechText": "玉米",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 287,
    "chapter": 29,
    "category": "double-character",
    "word": "地瓜",
    "zhuyin": "ㄉㄧˋ ㄍㄨㄚ",
    "distractorZhuyin": "ㄊㄧˋ ㄍㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-287.webp",
      "alt": "清楚呈現「地瓜」的兒童插圖"
    },
    "speechText": "地瓜",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 288,
    "chapter": 29,
    "category": "double-character",
    "word": "番茄",
    "zhuyin": "ㄈㄢ ㄑㄧㄝˊ",
    "distractorZhuyin": "ㄇㄢ ㄑㄧㄝˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-288.webp",
      "alt": "清楚呈現「番茄」的兒童插圖"
    },
    "speechText": "番茄",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 289,
    "chapter": 29,
    "category": "double-character",
    "word": "蘿蔔",
    "zhuyin": "ㄌㄨㄛˊ ㄅㄛˊ",
    "distractorZhuyin": "ㄋㄨㄛˊ ㄅㄛˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-289.webp",
      "alt": "清楚呈現「蘿蔔」的兒童插圖"
    },
    "speechText": "蘿蔔",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 290,
    "chapter": 29,
    "category": "double-character",
    "word": "南瓜",
    "zhuyin": "ㄋㄢˊ ㄍㄨㄚ",
    "distractorZhuyin": "ㄌㄢˊ ㄍㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-290.webp",
      "alt": "清楚呈現「南瓜」的兒童插圖"
    },
    "speechText": "南瓜",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 291,
    "chapter": 30,
    "category": "double-character",
    "word": "冬瓜",
    "zhuyin": "ㄉㄨㄥ ㄍㄨㄚ",
    "distractorZhuyin": "ㄊㄨㄥ ㄍㄨㄚ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-291.webp",
      "alt": "清楚呈現「冬瓜」的兒童插圖"
    },
    "speechText": "冬瓜",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 292,
    "chapter": 30,
    "category": "double-character",
    "word": "葡萄",
    "zhuyin": "ㄆㄨˊ ㄊㄠˊ",
    "distractorZhuyin": "ㄅㄨˊ ㄊㄠˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-292.webp",
      "alt": "清楚呈現「葡萄」的兒童插圖"
    },
    "speechText": "葡萄",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 293,
    "chapter": 30,
    "category": "double-character",
    "word": "橘子",
    "zhuyin": "ㄐㄩˊ ˙ㄗ",
    "distractorZhuyin": "ㄑㄩˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-293.webp",
      "alt": "清楚呈現「橘子」的兒童插圖"
    },
    "speechText": "橘子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 294,
    "chapter": 30,
    "category": "double-character",
    "word": "檸檬",
    "zhuyin": "ㄋㄧㄥˊ ㄇㄥˊ",
    "distractorZhuyin": "ㄌㄧㄥˊ ㄇㄥˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-294.webp",
      "alt": "清楚呈現「檸檬」的兒童插圖"
    },
    "speechText": "檸檬",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 295,
    "chapter": 30,
    "category": "double-character",
    "word": "芒果",
    "zhuyin": "ㄇㄤˊ ㄍㄨㄛˇ",
    "distractorZhuyin": "ㄈㄤˊ ㄍㄨㄛˇ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-295.webp",
      "alt": "清楚呈現「芒果」的兒童插圖"
    },
    "speechText": "芒果",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 296,
    "chapter": 30,
    "category": "double-character",
    "word": "柚子",
    "zhuyin": "ㄧㄡˋ ˙ㄗ",
    "distractorZhuyin": "ㄩㄡˋ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-296.webp",
      "alt": "清楚呈現「柚子」的兒童插圖"
    },
    "speechText": "柚子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 297,
    "chapter": 30,
    "category": "double-character",
    "word": "櫻桃",
    "zhuyin": "ㄧㄥ ㄊㄠˊ",
    "distractorZhuyin": "ㄩㄥ ㄊㄠˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-297.webp",
      "alt": "清楚呈現「櫻桃」的兒童插圖"
    },
    "speechText": "櫻桃",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 298,
    "chapter": 30,
    "category": "double-character",
    "word": "鳳梨",
    "zhuyin": "ㄈㄥˋ ㄌㄧˊ",
    "distractorZhuyin": "ㄇㄥˋ ㄌㄧˊ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-298.webp",
      "alt": "清楚呈現「鳳梨」的兒童插圖"
    },
    "speechText": "鳳梨",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 299,
    "chapter": 30,
    "category": "double-character",
    "word": "椰子",
    "zhuyin": "ㄧㄝˊ ˙ㄗ",
    "distractorZhuyin": "ㄩㄝˊ ˙ㄗ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-299.webp",
      "alt": "清楚呈現「椰子」的兒童插圖"
    },
    "speechText": "椰子",
    "learningFocus": "聽辨詞語中的注音與聲調"
  },
  {
    "id": 300,
    "chapter": 30,
    "category": "double-character",
    "word": "教室",
    "zhuyin": "ㄐㄧㄠˋ ㄕˋ",
    "distractorZhuyin": "ㄑㄧㄠˋ ㄕˋ",
    "visual": {
      "type": "image",
      "value": "./assets/questions/level-300.webp",
      "alt": "清楚呈現「教室」的兒童插圖"
    },
    "speechText": "教室",
    "learningFocus": "聽辨詞語中的注音與聲調"
  }
];

if (typeof module === 'object' && module.exports) {
  module.exports = CAT_ZHUYIN_LEVELS_201_300_DATA;
} else {
  globalThis.CAT_ZHUYIN_LEVELS_201_300 = CAT_ZHUYIN_LEVELS_201_300_DATA;
}
