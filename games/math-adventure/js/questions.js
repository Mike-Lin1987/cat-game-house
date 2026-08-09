(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureQuestions = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const UNITS = Object.freeze([
  {
    "id": 1,
    "name": "10以內的數",
    "start": 1,
    "end": 25,
    "count": 25,
    "icon": "🍎"
  },
  {
    "id": 2,
    "name": "比長短",
    "start": 26,
    "end": 40,
    "count": 15,
    "icon": "✏️"
  },
  {
    "id": 3,
    "name": "排順序、比多少",
    "start": 41,
    "end": 60,
    "count": 20,
    "icon": "🚂"
  },
  {
    "id": 4,
    "name": "分與合",
    "start": 61,
    "end": 85,
    "count": 25,
    "icon": "🏠"
  },
  {
    "id": 5,
    "name": "方盒、圓罐、球",
    "start": 86,
    "end": 100,
    "count": 15,
    "icon": "🎁"
  },
  {
    "id": 6,
    "name": "30以內的數",
    "start": 101,
    "end": 125,
    "count": 25,
    "icon": "🔢"
  },
  {
    "id": 7,
    "name": "10以內的加法",
    "start": 126,
    "end": 155,
    "count": 30,
    "icon": "➕"
  },
  {
    "id": 8,
    "name": "10以內的減法",
    "start": 156,
    "end": 185,
    "count": 30,
    "icon": "➖"
  },
  {
    "id": 9,
    "name": "幾點鐘",
    "start": 186,
    "end": 200,
    "count": 15,
    "icon": "🕐"
  }
]);
  const QUESTIONS = Object.freeze([
  {
    "id": "001",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個蘋果？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 0
        }
      ]
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "沒有任何物品時，用 0 表示。",
    "tags": [
      "數數",
      "認識0"
    ]
  },
  {
    "id": "002",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 1
        }
      ]
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "一個一個數，共有 1 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "003",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 2
        }
      ]
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "一個一個數，共有 2 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "004",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 3
        }
      ]
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "一個一個數，共有 3 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "005",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 4
        }
      ]
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "一個一個數，共有 4 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "006",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 5
        }
      ]
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "一個一個數，共有 5 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "007",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 6
        }
      ]
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "一個一個數，共有 6 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "008",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個蘋果？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 7
        }
      ]
    },
    "options": [
      "6",
      "7",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "一個一個數，共有 7 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "009",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 8
        }
      ]
    },
    "options": [
      "7",
      "9",
      "8"
    ],
    "correctAnswer": "8",
    "explanation": "一個一個數，共有 8 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "010",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 9
        }
      ]
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "9",
    "explanation": "一個一個數，共有 9 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "011",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "1 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        1,
        "?",
        3
      ]
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "數字依序增加 1，所以答案是 2。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "012",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "2 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        2,
        "?",
        4
      ]
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "數字依序增加 1，所以答案是 3。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "013",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "3 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        3,
        "?",
        5
      ]
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "數字依序增加 1，所以答案是 4。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "014",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "4 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        4,
        "?",
        6
      ]
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "數字依序增加 1，所以答案是 5。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "015",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "哪一組有 5 個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "apple",
      "counts": [
        2,
        5,
        1
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 組一個一個數，剛好有 5 個。",
    "tags": [
      "指定數量"
    ]
  },
  {
    "id": "016",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "哪一組有 6 個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "pencil",
      "counts": [
        3,
        6,
        2
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 組一個一個數，剛好有 6 個。",
    "tags": [
      "指定數量"
    ]
  },
  {
    "id": "017",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "count",
    "prompt": "哪一組有 7 個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "ball",
      "counts": [
        4,
        7,
        3
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 組一個一個數，剛好有 7 個。",
    "tags": [
      "指定數量"
    ]
  },
  {
    "id": "018",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "cat",
      "counts": [
        2,
        6,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 組的數量最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "019",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "dog",
      "counts": [
        3,
        7,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 組的數量最少。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "020",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "blocks",
      "counts": [
        4,
        8,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 組的數量最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "021",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪兩組一樣多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "pencil",
      "counts": [
        3,
        3,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A和C",
      "B和C",
      "A和B"
    ],
    "correctAnswer": "A和B",
    "explanation": "A 組和 B 組都有 3 個，所以一樣多。",
    "tags": [
      "一樣多"
    ]
  },
  {
    "id": "022",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪兩組一樣多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "ball",
      "counts": [
        4,
        4,
        7
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A和B",
      "A和C",
      "B和C"
    ],
    "correctAnswer": "A和B",
    "explanation": "A 組和 B 組都有 4 個，所以一樣多。",
    "tags": [
      "一樣多"
    ]
  },
  {
    "id": "023",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "5、？、7，中間少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        5,
        "?",
        7
      ]
    },
    "options": [
      "5",
      "6",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "5 的下一個數是 6。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "024",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "6、？、8，中間少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        6,
        "?",
        8
      ]
    },
    "options": [
      "6",
      "8",
      "7"
    ],
    "correctAnswer": "7",
    "explanation": "6 的下一個數是 7。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "025",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "7、？、9，中間少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        7,
        "?",
        9
      ]
    },
    "options": [
      "8",
      "7",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "7 的下一個數是 8。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "026",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 80
        },
        {
          "id": "B",
          "value": 150
        },
        {
          "id": "C",
          "value": 110
        }
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 的長度最符合題目。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "027",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 95
        },
        {
          "id": "B",
          "value": 130
        },
        {
          "id": "C",
          "value": 70
        }
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "C",
    "explanation": "C 的長度最符合題目。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "028",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "A、B、C 三條線，哪一條伸得最遠？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 140
        },
        {
          "id": "B",
          "value": 90
        },
        {
          "id": "C",
          "value": 115
        }
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 的長度最符合題目。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "029",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "三條彩帶中，哪一條最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 105
        },
        {
          "id": "B",
          "value": 75
        },
        {
          "id": "C",
          "value": 155
        }
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 的長度最符合題目。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "030",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一棵最高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "height",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 85
        },
        {
          "id": "B",
          "value": 145
        },
        {
          "id": "C",
          "value": 110
        }
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 的高度最符合題目。",
    "tags": [
      "高矮"
    ]
  },
  {
    "id": "031",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一棵最矮？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "height",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 130
        },
        {
          "id": "B",
          "value": 95
        },
        {
          "id": "C",
          "value": 155
        }
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 的高度最符合題目。",
    "tags": [
      "高矮"
    ]
  },
  {
    "id": "032",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "三座積木塔中，哪一座最高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "height",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 160
        },
        {
          "id": "B",
          "value": 120
        },
        {
          "id": "C",
          "value": 90
        }
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 的高度最符合題目。",
    "tags": [
      "高矮"
    ]
  },
  {
    "id": "033",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一本書最厚？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "thickness",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 34
        },
        {
          "id": "B",
          "value": 58
        },
        {
          "id": "C",
          "value": 44
        }
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 的厚度最符合題目。",
    "tags": [
      "厚薄"
    ]
  },
  {
    "id": "034",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一本書最薄？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "thickness",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 48
        },
        {
          "id": "B",
          "value": 30
        },
        {
          "id": "C",
          "value": 66
        }
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 的厚度最符合題目。",
    "tags": [
      "厚薄"
    ]
  },
  {
    "id": "035",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "三塊木板中，哪一塊最厚？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "thickness",
      "sameStart": false,
      "items": [
        {
          "id": "A",
          "value": 72
        },
        {
          "id": "B",
          "value": 45
        },
        {
          "id": "C",
          "value": 60
        }
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 的厚度最符合題目。",
    "tags": [
      "厚薄"
    ]
  },
  {
    "id": "036",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "從最短排到最長，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 90
        },
        {
          "id": "B",
          "value": 140
        },
        {
          "id": "C",
          "value": 115
        }
      ]
    },
    "options": [
      "A、B、C",
      "C、B、A",
      "A、C、B"
    ],
    "correctAnswer": "A、C、B",
    "explanation": "比較共同起點後，順序是 A、C、B。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "037",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "從最短排到最長，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 150
        },
        {
          "id": "B",
          "value": 80
        },
        {
          "id": "C",
          "value": 120
        }
      ]
    },
    "options": [
      "B、C、A",
      "A、B、C",
      "C、B、A"
    ],
    "correctAnswer": "B、C、A",
    "explanation": "比較共同起點後，順序是 B、C、A。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "038",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "從最短排到最長，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 105
        },
        {
          "id": "B",
          "value": 135
        },
        {
          "id": "C",
          "value": 75
        }
      ]
    },
    "options": [
      "A、B、C",
      "C、A、B",
      "C、B、A"
    ],
    "correctAnswer": "C、A、B",
    "explanation": "比較共同起點後，順序是 C、A、B。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "039",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "三支鉛筆從同一起點排好，哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 120
        },
        {
          "id": "B",
          "value": 165
        },
        {
          "id": "C",
          "value": 95
        }
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "從同一條起點線比較，B 伸得最遠。",
    "tags": [
      "相同起點"
    ]
  },
  {
    "id": "040",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "三支鉛筆從同一起點排好，哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "measurement-bars",
      "measure": "length",
      "sameStart": true,
      "items": [
        {
          "id": "A",
          "value": 150
        },
        {
          "id": "B",
          "value": 80
        },
        {
          "id": "C",
          "value": 115
        }
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "從同一條起點線比較，B 最早結束。",
    "tags": [
      "相同起點"
    ]
  },
  {
    "id": "041",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "apple",
      "count": 5,
      "markedIndex": 1,
      "direction": "left"
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "從左邊開始數，是第 2 個。",
    "tags": [
      "左邊"
    ]
  },
  {
    "id": "042",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "pencil",
      "count": 6,
      "markedIndex": 3,
      "direction": "right"
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "從右邊開始數，是第 3 個。",
    "tags": [
      "右邊"
    ]
  },
  {
    "id": "043",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "ball",
      "count": 7,
      "markedIndex": 5,
      "direction": "left"
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "從左邊開始數，是第 6 個。",
    "tags": [
      "左邊"
    ]
  },
  {
    "id": "044",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "cat",
      "count": 8,
      "markedIndex": 7,
      "direction": "right"
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "1",
    "explanation": "從右邊開始數，是第 1 個。",
    "tags": [
      "右邊"
    ]
  },
  {
    "id": "045",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "dog",
      "count": 5,
      "markedIndex": 4,
      "direction": "left"
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "從左邊開始數，是第 5 個。",
    "tags": [
      "左邊"
    ]
  },
  {
    "id": "046",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "blocks",
      "count": 6,
      "markedIndex": 5,
      "direction": "right"
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "1",
    "explanation": "從右邊開始數，是第 1 個。",
    "tags": [
      "右邊"
    ]
  },
  {
    "id": "047",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "gift",
      "count": 7,
      "markedIndex": 6,
      "direction": "left"
    },
    "options": [
      "6",
      "7",
      "5"
    ],
    "correctAnswer": "7",
    "explanation": "從左邊開始數，是第 7 個。",
    "tags": [
      "左邊"
    ]
  },
  {
    "id": "048",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "apple",
      "count": 8,
      "markedIndex": 7,
      "direction": "right"
    },
    "options": [
      "2",
      "3",
      "1"
    ],
    "correctAnswer": "1",
    "explanation": "從右邊開始數，是第 1 個。",
    "tags": [
      "右邊"
    ]
  },
  {
    "id": "049",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品前面有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "ball",
      "count": 6,
      "markedIndex": 2,
      "direction": "left"
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "前面共有 2 個。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "050",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品後面有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "cat",
      "count": 7,
      "markedIndex": 3,
      "direction": "left"
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "後面共有 3 個。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "051",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "黃色圈圈的物品前面有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "dog",
      "count": 8,
      "markedIndex": 4,
      "direction": "left"
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "前面共有 4 個。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "052",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "5 個位置中，中間是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "cat",
      "count": 5,
      "markedIndex": -1,
      "direction": "left"
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "5 個位置的正中間是第 3 個。",
    "tags": [
      "中間"
    ]
  },
  {
    "id": "053",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "7 個位置中，中間是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "dog",
      "count": 7,
      "markedIndex": -1,
      "direction": "left"
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "7 個位置的正中間是第 4 個。",
    "tags": [
      "中間"
    ]
  },
  {
    "id": "054",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "apple",
      "counts": [
        2,
        6,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 組最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "055",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "pencil",
      "counts": [
        3,
        7,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 組最少。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "056",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "ball",
      "counts": [
        4,
        8,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 組最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "057",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪兩組一樣多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "dog",
      "counts": [
        2,
        5,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A和B",
      "A和C",
      "B和C"
    ],
    "correctAnswer": "B和C",
    "explanation": "B 組和 C 組都有 5 個。",
    "tags": [
      "一樣多"
    ]
  },
  {
    "id": "058",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪兩組一樣多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "blocks",
      "counts": [
        3,
        6,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "B和C",
      "A和B",
      "A和C"
    ],
    "correctAnswer": "B和C",
    "explanation": "B 組和 C 組都有 6 個。",
    "tags": [
      "一樣多"
    ]
  },
  {
    "id": "059",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        3,
        1,
        2
      ]
    },
    "options": [
      "3、2、1",
      "1、2、3",
      "3、1、2"
    ],
    "correctAnswer": "1、2、3",
    "explanation": "從最小的數開始，順序是 1、2、3。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "060",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        7,
        9,
        8
      ]
    },
    "options": [
      "9、8、7",
      "7、9、8",
      "7、8、9"
    ],
    "correctAnswer": "7、8、9",
    "explanation": "從最小的數開始，順序是 7、8、9。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "061",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "2 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 2,
      "left": 1,
      "right": null,
      "missing": "right"
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "1 和 1 合起來是 2。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "062",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "3 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 3,
      "left": 1,
      "right": null,
      "missing": "right"
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "1 和 2 合起來是 3。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "063",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "3 可以分成 2 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 3,
      "left": 2,
      "right": null,
      "missing": "right"
    },
    "options": [
      "0",
      "2",
      "1"
    ],
    "correctAnswer": "1",
    "explanation": "2 和 1 合起來是 3。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "064",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "4 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 4,
      "left": 1,
      "right": null,
      "missing": "right"
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "1 和 3 合起來是 4。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "065",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "4 可以分成 2 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 4,
      "left": 2,
      "right": null,
      "missing": "right"
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "2 和 2 合起來是 4。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "066",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "5 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 5,
      "left": 1,
      "right": null,
      "missing": "right"
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "1 和 4 合起來是 5。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "067",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "5 可以分成 2 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 5,
      "left": 2,
      "right": null,
      "missing": "right"
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "2 和 3 合起來是 5。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "068",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "6 可以分成 2 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 6,
      "left": 2,
      "right": null,
      "missing": "right"
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "2 和 4 合起來是 6。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "069",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "6 可以分成 4 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 6,
      "left": 4,
      "right": null,
      "missing": "right"
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "4 和 2 合起來是 6。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "070",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "7 可以分成 3 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 7,
      "left": 3,
      "right": null,
      "missing": "right"
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "3 和 4 合起來是 7。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "071",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "8 可以分成 5 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 8,
      "left": 5,
      "right": null,
      "missing": "right"
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "5 和 3 合起來是 8。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "072",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "9 可以分成 4 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 9,
      "left": 4,
      "right": null,
      "missing": "right"
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "4 和 5 合起來是 9。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "073",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "10 可以分成 6 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 10,
      "left": 6,
      "right": null,
      "missing": "right"
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "6 和 4 合起來是 10。",
    "tags": [
      "分解"
    ]
  },
  {
    "id": "074",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "1 和 2 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 1,
      "right": 2,
      "answerTotal": 3,
      "missing": "total"
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "1 加 2，合起來是 3。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "075",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "1 和 3 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 1,
      "right": 3,
      "answerTotal": 4,
      "missing": "total"
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "1 加 3，合起來是 4。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "076",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "2 和 3 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 2,
      "right": 3,
      "answerTotal": 5,
      "missing": "total"
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "2 加 3，合起來是 5。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "077",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "1 和 5 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 1,
      "right": 5,
      "answerTotal": 6,
      "missing": "total"
    },
    "options": [
      "5",
      "6",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "1 加 5，合起來是 6。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "078",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "2 和 4 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 2,
      "right": 4,
      "answerTotal": 6,
      "missing": "total"
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "2 加 4，合起來是 6。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "079",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "3 和 4 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 3,
      "right": 4,
      "answerTotal": 7,
      "missing": "total"
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "3 加 4，合起來是 7。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "080",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-choice",
    "prompt": "2 和 6 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 2,
      "right": 6,
      "answerTotal": 8,
      "missing": "total"
    },
    "options": [
      "7",
      "8",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "2 加 6，合起來是 8。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "081",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "4 和 4 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 4,
      "right": 4,
      "answerTotal": 8,
      "missing": "total"
    },
    "options": [
      "7",
      "9",
      "8"
    ],
    "correctAnswer": "8",
    "explanation": "4 加 4，合起來是 8。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "082",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "3 和 6 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 3,
      "right": 6,
      "answerTotal": 9,
      "missing": "total"
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "9",
    "explanation": "3 加 6，合起來是 9。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "083",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "4 和 6 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 4,
      "right": 6,
      "answerTotal": 10,
      "missing": "total"
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "4 加 6，合起來是 10。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "084",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "5 和 5 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 5,
      "right": 5,
      "answerTotal": 10,
      "missing": "total"
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "10",
    "explanation": "5 加 5，合起來是 10。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "085",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "1 和 9 合起來是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": null,
      "left": 1,
      "right": 9,
      "answerTotal": 10,
      "missing": "total"
    },
    "options": [
      "10",
      "9",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "1 加 9，合起來是 10。",
    "tags": [
      "合成"
    ]
  },
  {
    "id": "086",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中的物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "box"
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒的外形和圖中物品相同。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "087",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中的物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "can"
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐的外形和圖中物品相同。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "088",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中的物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "sphere"
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的外形和圖中物品相同。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "089",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最容易往各方向滾動？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面特徵最符合題目。",
    "tags": [
      "滾動"
    ]
  },
  {
    "id": "090",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種有平平的面，最適合穩穩堆高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "圓罐",
      "球",
      "方盒"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒的表面特徵最符合題目。",
    "tags": [
      "堆疊"
    ]
  },
  {
    "id": "091",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種可以躺下往一個方向滾？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐的表面特徵最符合題目。",
    "tags": [
      "滾動"
    ]
  },
  {
    "id": "092",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "把這個生活物品分一類，它屬於哪一類？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "box"
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "這個物品可以分在方盒類。",
    "tags": [
      "分類"
    ]
  },
  {
    "id": "093",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "把這個生活物品分一類，它屬於哪一類？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "can"
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "這個物品可以分在圓罐類。",
    "tags": [
      "分類"
    ]
  },
  {
    "id": "094",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "把這個生活物品分一類，它屬於哪一類？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "sphere"
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "這個物品可以分在球類。",
    "tags": [
      "分類"
    ]
  },
  {
    "id": "095",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一個和另外兩個不同類型？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape-set",
      "shapes": [
        "box",
        "box",
        "sphere"
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "C",
    "explanation": "C 的形狀和另外兩個不同。",
    "tags": [
      "不同類型"
    ]
  },
  {
    "id": "096",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一個和另外兩個不同類型？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape-set",
      "shapes": [
        "can",
        "sphere",
        "can"
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "B 的形狀和另外兩個不同。",
    "tags": [
      "不同類型"
    ]
  },
  {
    "id": "097",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一個和另外兩個不同類型？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape-set",
      "shapes": [
        "sphere",
        "box",
        "sphere"
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "B 的形狀和另外兩個不同。",
    "tags": [
      "不同類型"
    ]
  },
  {
    "id": "098",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種有六個平平的面？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒的表面特徵最符合題目。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "099",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種上下平平、旁邊彎彎的？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐的表面特徵最符合題目。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "100",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種沒有平平的面？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all"
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面特徵最符合題目。",
    "tags": [
      "辨認"
    ]
  },
  {
    "id": "101",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "數字卡上是哪一個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        11
      ]
    },
    "options": [
      "10",
      "11",
      "12"
    ],
    "correctAnswer": "11",
    "explanation": "數字卡寫的是 11。",
    "tags": [
      "認讀"
    ]
  },
  {
    "id": "102",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "數字卡上是哪一個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        16
      ]
    },
    "options": [
      "15",
      "17",
      "16"
    ],
    "correctAnswer": "16",
    "explanation": "數字卡寫的是 16。",
    "tags": [
      "認讀"
    ]
  },
  {
    "id": "103",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "數字卡上是哪一個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        24
      ]
    },
    "options": [
      "24",
      "23",
      "25"
    ],
    "correctAnswer": "24",
    "explanation": "數字卡寫的是 24。",
    "tags": [
      "認讀"
    ]
  },
  {
    "id": "104",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "數字卡上是哪一個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        30
      ]
    },
    "options": [
      "29",
      "30",
      "28"
    ],
    "correctAnswer": "30",
    "explanation": "數字卡寫的是 30。",
    "tags": [
      "認讀"
    ]
  },
  {
    "id": "105",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "12、？、14，少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        12,
        "?",
        14
      ]
    },
    "options": [
      "12",
      "14",
      "13"
    ],
    "correctAnswer": "13",
    "explanation": "中間少了 13。",
    "tags": [
      "缺數"
    ]
  },
  {
    "id": "106",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "17、？、19，少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        17,
        "?",
        19
      ]
    },
    "options": [
      "18",
      "17",
      "19"
    ],
    "correctAnswer": "18",
    "explanation": "中間少了 18。",
    "tags": [
      "缺數"
    ]
  },
  {
    "id": "107",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "22、？、24，少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        22,
        "?",
        24
      ]
    },
    "options": [
      "22",
      "23",
      "24"
    ],
    "correctAnswer": "23",
    "explanation": "中間少了 23。",
    "tags": [
      "缺數"
    ]
  },
  {
    "id": "108",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "27、？、29，少了哪個數？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        27,
        "?",
        29
      ]
    },
    "options": [
      "27",
      "29",
      "28"
    ],
    "correctAnswer": "28",
    "explanation": "中間少了 28。",
    "tags": [
      "缺數"
    ]
  },
  {
    "id": "109",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "15 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        15
      ]
    },
    "options": [
      "14",
      "13",
      "15"
    ],
    "correctAnswer": "14",
    "explanation": "相鄰的數相差 1，答案是 14。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "110",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "19 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        19,
        "?"
      ]
    },
    "options": [
      "19",
      "20",
      "21"
    ],
    "correctAnswer": "20",
    "explanation": "相鄰的數相差 1，答案是 20。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "111",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "25 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        25
      ]
    },
    "options": [
      "23",
      "25",
      "24"
    ],
    "correctAnswer": "24",
    "explanation": "相鄰的數相差 1，答案是 24。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "112",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "29 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        29,
        "?"
      ]
    },
    "options": [
      "30",
      "29",
      "28"
    ],
    "correctAnswer": "30",
    "explanation": "相鄰的數相差 1，答案是 30。",
    "tags": [
      "前後"
    ]
  },
  {
    "id": "113",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        18,
        12,
        15
      ]
    },
    "options": [
      "18、15、12",
      "12、15、18",
      "18、12、15"
    ],
    "correctAnswer": "12、15、18",
    "explanation": "正確順序是 12、15、18。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "114",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        27,
        21,
        24
      ]
    },
    "options": [
      "27、24、21",
      "27、21、24",
      "21、24、27"
    ],
    "correctAnswer": "21、24、27",
    "explanation": "正確順序是 21、24、27。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "115",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        30,
        26,
        28
      ]
    },
    "options": [
      "26、28、30",
      "30、28、26",
      "30、26、28"
    ],
    "correctAnswer": "26、28、30",
    "explanation": "正確順序是 26、28、30。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "116",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "從小到大排列，哪個順序正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        14,
        11,
        13
      ]
    },
    "options": [
      "14、13、11",
      "11、13、14",
      "14、11、13"
    ],
    "correctAnswer": "11、13、14",
    "explanation": "正確順序是 11、13、14。",
    "tags": [
      "排序"
    ]
  },
  {
    "id": "117",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        12,
        19,
        16
      ]
    },
    "options": [
      "12",
      "16",
      "19"
    ],
    "correctAnswer": "19",
    "explanation": "19 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "118",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        23,
        28,
        25
      ]
    },
    "options": [
      "23",
      "28",
      "25"
    ],
    "correctAnswer": "23",
    "explanation": "23 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "119",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        30,
        17,
        21
      ]
    },
    "options": [
      "17",
      "30",
      "21"
    ],
    "correctAnswer": "30",
    "explanation": "30 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "120",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "12、14、16，兩個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        12,
        14,
        16,
        "?"
      ]
    },
    "options": [
      "17",
      "19",
      "18"
    ],
    "correctAnswer": "18",
    "explanation": "每次增加 2，下一個是 18。",
    "tags": [
      "兩個一數"
    ]
  },
  {
    "id": "121",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "20、22、24，兩個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        20,
        22,
        24,
        "?"
      ]
    },
    "options": [
      "26",
      "25",
      "27"
    ],
    "correctAnswer": "26",
    "explanation": "每次增加 2，下一個是 26。",
    "tags": [
      "兩個一數"
    ]
  },
  {
    "id": "122",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "24、26、28，兩個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        24,
        26,
        28,
        "?"
      ]
    },
    "options": [
      "29",
      "30",
      "28"
    ],
    "correctAnswer": "30",
    "explanation": "每次增加 2，下一個是 30。",
    "tags": [
      "兩個一數"
    ]
  },
  {
    "id": "123",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "10、15、20，五個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        10,
        15,
        20,
        "?"
      ]
    },
    "options": [
      "24",
      "26",
      "25"
    ],
    "correctAnswer": "25",
    "explanation": "每次增加 5，下一個是 25。",
    "tags": [
      "五個一數"
    ]
  },
  {
    "id": "124",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "15、20、25，五個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        15,
        20,
        25,
        "?"
      ]
    },
    "options": [
      "30",
      "29",
      "28"
    ],
    "correctAnswer": "30",
    "explanation": "每次增加 5，下一個是 30。",
    "tags": [
      "五個一數"
    ]
  },
  {
    "id": "125",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "5、10、15，五個一數，下一個是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        5,
        10,
        15,
        "?"
      ]
    },
    "options": [
      "19",
      "20",
      "21"
    ],
    "correctAnswer": "20",
    "explanation": "每次增加 5，下一個是 20。",
    "tags": [
      "五個一數"
    ]
  },
  {
    "id": "126",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：1 加 2，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 2
        }
      ],
      "operator": "+"
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "1 加 2 等於 3。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "127",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：2 加 2，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 2
        }
      ],
      "operator": "+"
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "2 加 2 等於 4。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "128",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：3 加 1，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 1
        }
      ],
      "operator": "+"
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "3 加 1 等於 4。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "129",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：2 加 4，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 4
        }
      ],
      "operator": "+"
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "2 加 4 等於 6。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "130",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：4 加 3，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 3
        }
      ],
      "operator": "+"
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "4 加 3 等於 7。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "131",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：5 加 2，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 2
        }
      ],
      "operator": "+"
    },
    "options": [
      "6",
      "7",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "5 加 2 等於 7。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "132",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：1 加 8，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 8
        }
      ],
      "operator": "+"
    },
    "options": [
      "8",
      "10",
      "9"
    ],
    "correctAnswer": "9",
    "explanation": "1 加 8 等於 9。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "133",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "看圖算一算：6 加 4，合起來有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 6
        },
        {
          "count": 4
        }
      ],
      "operator": "+"
    },
    "options": [
      "10",
      "9",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "6 加 4 等於 10。",
    "tags": [
      "圖片加法"
    ]
  },
  {
    "id": "134",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 5
        }
      ],
      "operator": "+"
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "0 加 5 等於 5。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "135",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 4
        }
      ],
      "operator": "+"
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "1 加 4 等於 5。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "136",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 5
        }
      ],
      "operator": "+"
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "2 加 5 等於 7。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "137",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 5
        }
      ],
      "operator": "+"
    },
    "options": [
      "7",
      "8",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "3 加 5 等於 8。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "138",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 5
        }
      ],
      "operator": "+"
    },
    "options": [
      "8",
      "10",
      "9"
    ],
    "correctAnswer": "9",
    "explanation": "4 加 5 等於 9。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "139",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+"
    },
    "options": [
      "10",
      "9",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 加 5 等於 10。",
    "tags": [
      "橫式加法"
    ]
  },
  {
    "id": "140",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "原有 2 個蘋果，又增加 3 個，一共有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 3
        }
      ],
      "operator": "+"
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "2 加 3 等於 5。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "141",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "原有 4 個小球，又增加 2 個，一共有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 2
        }
      ],
      "operator": "+"
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "4 加 2 等於 6。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "142",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "原有 3 個鉛筆，又增加 4 個，一共有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 4
        }
      ],
      "operator": "+"
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "3 加 4 等於 7。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "143",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "原有 5 個禮物，又增加 1 個，一共有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 1
        }
      ],
      "operator": "+"
    },
    "options": [
      "5",
      "6",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "5 加 1 等於 6。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "144",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "原有 6 個積木，又增加 3 個，一共有幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 6
        },
        {
          "count": 3
        }
      ],
      "operator": "+"
    },
    "options": [
      "8",
      "10",
      "9"
    ],
    "correctAnswer": "9",
    "explanation": "6 加 3 等於 9。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "145",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "1 + ？ = 5，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 5,
      "left": 1,
      "right": null,
      "missing": "right"
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "1 加 4 等於 5。",
    "tags": [
      "缺少加數"
    ]
  },
  {
    "id": "146",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "2 + ？ = 7，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 7,
      "left": 2,
      "right": null,
      "missing": "right"
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "2 加 5 等於 7。",
    "tags": [
      "缺少加數"
    ]
  },
  {
    "id": "147",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "3 + ？ = 9，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 9,
      "left": 3,
      "right": null,
      "missing": "right"
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "3 加 6 等於 9。",
    "tags": [
      "缺少加數"
    ]
  },
  {
    "id": "148",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "4 + ？ = 10，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 10,
      "left": 4,
      "right": null,
      "missing": "right"
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "4 加 6 等於 10。",
    "tags": [
      "缺少加數"
    ]
  },
  {
    "id": "149",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "5 + ？ = 8，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 8,
      "left": 5,
      "right": null,
      "missing": "right"
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "5 加 3 等於 8。",
    "tags": [
      "缺少加數"
    ]
  },
  {
    "id": "150",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 1,
      "right": 6,
      "operator": "+",
      "total": 7
    },
    "options": [
      "1 + 6 = 6",
      "1 + 6 = 8",
      "1 + 6 = 7"
    ],
    "correctAnswer": "1 + 6 = 7",
    "explanation": "1 加 6 等於 7。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "151",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 2,
      "right": 6,
      "operator": "+",
      "total": 8
    },
    "options": [
      "2 + 6 = 8",
      "2 + 6 = 7",
      "2 + 6 = 9"
    ],
    "correctAnswer": "2 + 6 = 8",
    "explanation": "2 加 6 等於 8。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "152",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 3,
      "right": 6,
      "operator": "+",
      "total": 9
    },
    "options": [
      "3 + 6 = 8",
      "3 + 6 = 9",
      "3 + 6 = 7"
    ],
    "correctAnswer": "3 + 6 = 9",
    "explanation": "3 加 6 等於 9。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "153",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 4,
      "right": 4,
      "operator": "+",
      "total": 8
    },
    "options": [
      "4 + 4 = 7",
      "4 + 4 = 9",
      "4 + 4 = 8"
    ],
    "correctAnswer": "4 + 4 = 8",
    "explanation": "4 加 4 等於 8。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "154",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 5,
      "right": 3,
      "operator": "+",
      "total": 8
    },
    "options": [
      "5 + 3 = 8",
      "5 + 3 = 7",
      "5 + 3 = 9"
    ],
    "correctAnswer": "5 + 3 = 8",
    "explanation": "5 加 3 等於 8。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "155",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 7,
      "right": 3,
      "operator": "+",
      "total": 10
    },
    "options": [
      "7 + 3 = 9",
      "7 + 3 = 10",
      "7 + 3 = 8"
    ],
    "correctAnswer": "7 + 3 = 10",
    "explanation": "7 加 3 等於 10。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "156",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "看圖算一算：3 個拿走 1 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 3,
      "removed": 1
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "3 減 1 等於 2。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "157",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "看圖算一算：4 個拿走 2 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 4,
      "removed": 2
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "4 減 2 等於 2。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "158",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "看圖算一算：5 個拿走 1 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 5,
      "removed": 1
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "5 減 1 等於 4。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "159",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "看圖算一算：6 個拿走 3 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 6,
      "removed": 3
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "6 減 3 等於 3。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "160",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "看圖算一算：7 個拿走 2 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 7,
      "removed": 2
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "7 減 2 等於 5。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "161",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "看圖算一算：8 個拿走 4 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 8,
      "removed": 4
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "8 減 4 等於 4。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "162",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "看圖算一算：9 個拿走 3 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 9,
      "removed": 3
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "9 減 3 等於 6。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "163",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "看圖算一算：10 個拿走 5 個，剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 10,
      "removed": 5
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "10 減 5 等於 5。",
    "tags": [
      "圖片減法"
    ]
  },
  {
    "id": "164",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "5 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 5,
      "removed": 0
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "5 減 0 等於 5。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "165",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "6 - 1 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 6,
      "removed": 1
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "6 減 1 等於 5。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "166",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "7 - 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 7,
      "removed": 3
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "7 減 3 等於 4。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "167",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "8 - 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 8,
      "removed": 2
    },
    "options": [
      "5",
      "6",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "8 減 2 等於 6。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "168",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "9 - 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 9,
      "removed": 5
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "9 減 5 等於 4。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "169",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "10 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 10,
      "removed": 4
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "10 減 4 等於 6。",
    "tags": [
      "橫式減法"
    ]
  },
  {
    "id": "170",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "原有 5 個蘋果，吃掉 2 個，還剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 5,
      "removed": 2
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "5 減 2 等於 3。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "171",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "原有 7 個小狗，離開 3 個，還剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 7,
      "removed": 3
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "7 減 3 等於 4。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "172",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "原有 8 個鉛筆，拿走 5 個，還剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 8,
      "removed": 5
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "8 減 5 等於 3。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "173",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "原有 9 個禮物，送出 4 個，還剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 9,
      "removed": 4
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "9 減 4 等於 5。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "174",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "原有 10 個積木，用掉 6 個，還剩幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 10,
      "removed": 6
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "10 減 6 等於 4。",
    "tags": [
      "生活情境"
    ]
  },
  {
    "id": "175",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "5 - ？ = 2，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 5,
      "removed": 3
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "5 減 3 等於 2。",
    "tags": [
      "缺少數字"
    ]
  },
  {
    "id": "176",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "6 - ？ = 4，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 6,
      "removed": 2
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "6 減 2 等於 4。",
    "tags": [
      "缺少數字"
    ]
  },
  {
    "id": "177",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "7 - ？ = 3，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 7,
      "removed": 4
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "7 減 4 等於 3。",
    "tags": [
      "缺少數字"
    ]
  },
  {
    "id": "178",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "9 - ？ = 5，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 9,
      "removed": 4
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "9 減 4 等於 5。",
    "tags": [
      "缺少數字"
    ]
  },
  {
    "id": "179",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "10 - ？ = 7，缺少的數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 10,
      "removed": 3
    },
    "options": [
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "10 減 3 等於 7。",
    "tags": [
      "缺少數字"
    ]
  },
  {
    "id": "180",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 6,
      "right": 2,
      "operator": "-",
      "total": 4
    },
    "options": [
      "6 - 2 = 3",
      "6 - 2 = 5",
      "6 - 2 = 4"
    ],
    "correctAnswer": "6 - 2 = 4",
    "explanation": "6 減 2 等於 4。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "181",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 7,
      "right": 5,
      "operator": "-",
      "total": 2
    },
    "options": [
      "7 - 5 = 2",
      "7 - 5 = 1",
      "7 - 5 = 3"
    ],
    "correctAnswer": "7 - 5 = 2",
    "explanation": "7 減 5 等於 2。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "182",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 8,
      "right": 3,
      "operator": "-",
      "total": 5
    },
    "options": [
      "8 - 3 = 4",
      "8 - 3 = 5",
      "8 - 3 = 6"
    ],
    "correctAnswer": "8 - 3 = 5",
    "explanation": "8 減 3 等於 5。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "183",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 9,
      "right": 2,
      "operator": "-",
      "total": 7
    },
    "options": [
      "9 - 2 = 6",
      "9 - 2 = 8",
      "9 - 2 = 7"
    ],
    "correctAnswer": "9 - 2 = 7",
    "explanation": "9 減 2 等於 7。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "184",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 10,
      "right": 3,
      "operator": "-",
      "total": 7
    },
    "options": [
      "10 - 3 = 7",
      "10 - 3 = 6",
      "10 - 3 = 8"
    ],
    "correctAnswer": "10 - 3 = 7",
    "explanation": "10 減 3 等於 7。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "185",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "number-choice",
    "prompt": "哪一個算式正確？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "equation-card",
      "left": 10,
      "right": 8,
      "operator": "-",
      "total": 2
    },
    "options": [
      "10 - 8 = 1",
      "10 - 8 = 2",
      "10 - 8 = 3"
    ],
    "correctAnswer": "10 - 8 = 2",
    "explanation": "10 減 8 等於 2。",
    "tags": [
      "判斷算式"
    ]
  },
  {
    "id": "186",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "短短的指針叫什麼？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock-anatomy",
      "highlight": "hour",
      "hour": 4,
      "minute": 0
    },
    "options": [
      "分針",
      "秒針",
      "時針"
    ],
    "correctAnswer": "時針",
    "explanation": "短短的指針是時針。",
    "tags": [
      "時針"
    ]
  },
  {
    "id": "187",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "長長的指針叫什麼？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock-anatomy",
      "highlight": "minute",
      "hour": 8,
      "minute": 0
    },
    "options": [
      "分針",
      "時針",
      "秒針"
    ],
    "correctAnswer": "分針",
    "explanation": "長長的指針是分針；整點時指向 12。",
    "tags": [
      "分針"
    ]
  },
  {
    "id": "188",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 1,
      "minute": 0
    },
    "options": [
      "2點",
      "1點",
      "12點"
    ],
    "correctAnswer": "1點",
    "explanation": "分針指向 12、時針指向 1，所以是 1 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "189",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 2,
      "minute": 0
    },
    "options": [
      "3點",
      "1點",
      "2點"
    ],
    "correctAnswer": "2點",
    "explanation": "分針指向 12、時針指向 2，所以是 2 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "190",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 3,
      "minute": 0
    },
    "options": [
      "3點",
      "4點",
      "2點"
    ],
    "correctAnswer": "3點",
    "explanation": "分針指向 12、時針指向 3，所以是 3 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "191",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 4,
      "minute": 0
    },
    "options": [
      "5點",
      "4點",
      "3點"
    ],
    "correctAnswer": "4點",
    "explanation": "分針指向 12、時針指向 4，所以是 4 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "192",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 5,
      "minute": 0
    },
    "options": [
      "6點",
      "4點",
      "5點"
    ],
    "correctAnswer": "5點",
    "explanation": "分針指向 12、時針指向 5，所以是 5 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "193",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 6,
      "minute": 0
    },
    "options": [
      "6點",
      "7點",
      "5點"
    ],
    "correctAnswer": "6點",
    "explanation": "分針指向 12、時針指向 6，所以是 6 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "194",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 7,
      "minute": 0
    },
    "options": [
      "8點",
      "7點",
      "6點"
    ],
    "correctAnswer": "7點",
    "explanation": "分針指向 12、時針指向 7，所以是 7 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "195",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 8,
      "minute": 0
    },
    "options": [
      "9點",
      "7點",
      "8點"
    ],
    "correctAnswer": "8點",
    "explanation": "分針指向 12、時針指向 8，所以是 8 點。",
    "tags": [
      "看時鐘"
    ]
  },
  {
    "id": "196",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "哪一個時鐘是 9 點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock-options",
      "hour": 9,
      "hours": [
        9,
        10,
        8
      ],
      "minute": 0,
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 的分針指向 12、時針指向 9。",
    "tags": [
      "選時鐘"
    ]
  },
  {
    "id": "197",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "哪一個時鐘是 10 點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock-options",
      "hour": 10,
      "hours": [
        10,
        11,
        9
      ],
      "minute": 0,
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "A 的分針指向 12、時針指向 10。",
    "tags": [
      "選時鐘"
    ]
  },
  {
    "id": "198",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "哪一個時鐘是 11 點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock-options",
      "hour": 11,
      "hours": [
        11,
        12,
        10
      ],
      "minute": 0,
      "labels": [
        "A",
        "B",
        "C"
      ]
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "A 的分針指向 12、時針指向 11。",
    "tags": [
      "選時鐘"
    ]
  },
  {
    "id": "199",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "小朋友在 7 點起床，應該選哪個時間？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 7,
      "minute": 0
    },
    "options": [
      "7點",
      "8點",
      "6點"
    ],
    "correctAnswer": "7點",
    "explanation": "起床時間是 7 點。",
    "tags": [
      "日常作息"
    ]
  },
  {
    "id": "200",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "小朋友在 12 點吃午餐，應該選哪個時間？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 12,
      "minute": 0
    },
    "options": [
      "1點",
      "12點",
      "11點"
    ],
    "correctAnswer": "12點",
    "explanation": "吃午餐時間是 12 點。",
    "tags": [
      "日常作息"
    ]
  }
]);

  function validateQuestions(items) {
    const errors = [];
    if (!Array.isArray(items) || items.length !== 200) return ['題庫必須剛好 200 題'];
    const expectedCounts = [25, 15, 20, 25, 15, 25, 30, 30, 15];
    const seen = new Set();
    const positions = [0, 0, 0];
    const difficulties = { easy: 0, medium: 0, hard: 0 };
    items.forEach((q, index) => {
      const expectedId = String(index + 1).padStart(3, '0');
      if (!q || q.id !== expectedId || seen.has(q.id)) errors.push(expectedId + ' 題號無效');
      seen.add(q && q.id);
      if (!Array.isArray(q.options) || q.options.length !== 3 || new Set(q.options).size !== 3) errors.push(expectedId + ' 選項必須三個且不同');
      const answerIndex = q && Array.isArray(q.options) ? q.options.indexOf(q.correctAnswer) : -1;
      if (answerIndex < 0 || q.options.lastIndexOf(q.correctAnswer) !== answerIndex) errors.push(expectedId + ' 必須只有一個正解');
      else positions[answerIndex] += 1;
      if (!q.prompt || !q.explanation || !q.visual) errors.push(expectedId + ' 缺少題幹、解析或視覺');
      if (difficulties[q.difficulty] === undefined) errors.push(expectedId + ' 難度無效'); else difficulties[q.difficulty] += 1;
      if (q.type === 'addition') { const [a, b] = q.prompt.match(/\d+/g).map(Number); if (a + b !== Number(q.correctAnswer) || a + b > 10 || q.visual.groups[0].count !== a || q.visual.groups[1].count !== b) errors.push(expectedId + ' 加法資料錯誤'); }
      if (q.type === 'subtraction') { const [a, b] = q.prompt.match(/\d+/g).map(Number); if (a - b !== Number(q.correctAnswer) || Number(q.correctAnswer) < 0 || q.visual.total !== a || q.visual.removed !== b) errors.push(expectedId + ' 減法資料錯誤'); }
      if (q.type === 'number-bond' && q.visual.left + Number(q.correctAnswer) !== q.visual.total) errors.push(expectedId + ' 分合資料錯誤');
      if (q.type === 'clock' && (q.visual.minute !== 0 || q.visual.hour < 1 || q.visual.hour > 12)) errors.push(expectedId + ' 時鐘資料錯誤');
      if (q.unitId === 6 && q.options.some((value) => Number(value) > 30)) errors.push(expectedId + ' 超過 30');
    });
    expectedCounts.forEach((count, index) => { if (items.filter((q) => q.unitId === index + 1).length !== count) errors.push('單元 ' + (index + 1) + ' 題數錯誤'); });
    if (positions.join(',') !== '67,67,66') errors.push('答案位置必須為 67/67/66');
    if (difficulties.easy !== 80 || difficulties.medium !== 80 || difficulties.hard !== 40) errors.push('難度必須為 80/80/40');
    const signatures = items.map((q) => q.prompt + '|' + JSON.stringify(q.visual));
    if (new Set(signatures).size !== signatures.length) errors.push('不得有完全重複題目');
    return errors;
  }

  return { UNITS, QUESTIONS, validateQuestions };
});
