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
      ],
      "variant": 1
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "一個一個數，共有 0 個。",
    "tags": [
      "數數"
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
      ],
      "variant": 2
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
      ],
      "variant": 3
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
      ],
      "variant": 4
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
      ],
      "variant": 5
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
      ],
      "variant": 6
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
      ],
      "variant": 7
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
      ],
      "variant": 8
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
      ],
      "variant": 9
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
      ],
      "variant": 10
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
    "type": "count",
    "prompt": "圖中有幾個物品？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 10
        }
      ],
      "variant": 11
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "一個一個數，共有 10 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "012",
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
          "count": 0
        }
      ],
      "variant": 12
    },
    "options": [
      "1",
      "2",
      "0"
    ],
    "correctAnswer": "0",
    "explanation": "一個一個數，共有 0 個。",
    "tags": [
      "數數"
    ]
  },
  {
    "id": "013",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "0 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        0,
        "?",
        2
      ],
      "variant": 13
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "數字依序增加 1，所以答案是 1。",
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
    "prompt": "1 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        1,
        "?",
        3
      ],
      "variant": 14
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
    "id": "015",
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
      ],
      "variant": 15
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
    "id": "016",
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
      ],
      "variant": 16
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
    "id": "017",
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
      ],
      "variant": 17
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
    "id": "018",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "sequence",
    "prompt": "5 的下一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        5,
        "?",
        7
      ],
      "variant": 18
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "數字依序增加 1，所以答案是 6。",
    "tags": [
      "順序"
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
      "kind": "compare-groups",
      "asset": "dog",
      "left": 1,
      "right": 0,
      "variant": 19
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "1 和 0 比一比，0 比較少。",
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
      "kind": "compare-groups",
      "asset": "blocks",
      "left": 4,
      "right": 5,
      "variant": 20
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "4 和 5 比一比，5 比較多。",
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
    "prompt": "哪一組比較多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "compare-groups",
      "asset": "gift",
      "left": 7,
      "right": 5,
      "variant": 21
    },
    "options": [
      "6",
      "8",
      "7"
    ],
    "correctAnswer": "7",
    "explanation": "7 和 5 比一比，7 比較多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "022",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "compare-groups",
      "asset": "apple",
      "left": 1,
      "right": 2,
      "variant": 22
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "1 和 2 比一比，1 比較少。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "023",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "compare-groups",
      "asset": "pencil",
      "left": 4,
      "right": 2,
      "variant": 23
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "4 和 2 比一比，4 比較多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "024",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "compare-groups",
      "asset": "ball",
      "left": 7,
      "right": 8,
      "variant": 24
    },
    "options": [
      "7",
      "9",
      "8"
    ],
    "correctAnswer": "8",
    "explanation": "7 和 8 比一比，8 比較多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "025",
    "unitId": 1,
    "unitName": "10以內的數",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組比較少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "compare-groups",
      "asset": "cat",
      "left": 1,
      "right": 0,
      "variant": 25
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "1 和 0 比一比，0 比較少。",
    "tags": [
      "多少"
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
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 70
        },
        {
          "id": "B",
          "length": 120
        },
        {
          "id": "C",
          "length": 90
        }
      ],
      "variant": 26
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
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
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 80
        },
        {
          "id": "B",
          "length": 130
        },
        {
          "id": "C",
          "length": 98
        }
      ],
      "variant": 27
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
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
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 90
        },
        {
          "id": "B",
          "length": 140
        },
        {
          "id": "C",
          "length": 106
        }
      ],
      "variant": 28
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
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
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 100
        },
        {
          "id": "B",
          "length": 120
        },
        {
          "id": "C",
          "length": 114
        }
      ],
      "variant": 29
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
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
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 70
        },
        {
          "id": "B",
          "length": 130
        },
        {
          "id": "C",
          "length": 122
        }
      ],
      "variant": 30
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "031",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 80
        },
        {
          "id": "B",
          "length": 140
        },
        {
          "id": "C",
          "length": 90
        }
      ],
      "variant": 31
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "032",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 90
        },
        {
          "id": "B",
          "length": 120
        },
        {
          "id": "C",
          "length": 98
        }
      ],
      "variant": 32
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "033",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 100
        },
        {
          "id": "B",
          "length": 130
        },
        {
          "id": "C",
          "length": 106
        }
      ],
      "variant": 33
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "034",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 70
        },
        {
          "id": "B",
          "length": 140
        },
        {
          "id": "C",
          "length": 114
        }
      ],
      "variant": 34
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "035",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 80
        },
        {
          "id": "B",
          "length": 120
        },
        {
          "id": "C",
          "length": 122
        }
      ],
      "variant": 35
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "036",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 90
        },
        {
          "id": "B",
          "length": 130
        },
        {
          "id": "C",
          "length": 90
        }
      ],
      "variant": 36
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "037",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 100
        },
        {
          "id": "B",
          "length": 140
        },
        {
          "id": "C",
          "length": 98
        }
      ],
      "variant": 37
    },
    "options": [
      "C",
      "A",
      "B"
    ],
    "correctAnswer": "C",
    "explanation": "三支都從同一邊開始，C 最早結束。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "038",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 70
        },
        {
          "id": "B",
          "length": 120
        },
        {
          "id": "C",
          "length": 106
        }
      ],
      "variant": 38
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "039",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最短？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 80
        },
        {
          "id": "B",
          "length": 130
        },
        {
          "id": "C",
          "length": 114
        }
      ],
      "variant": 39
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "三支都從同一邊開始，A 最早結束。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "040",
    "unitId": 2,
    "unitName": "比長短",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一支最長？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "length-bars",
      "items": [
        {
          "id": "A",
          "length": 90
        },
        {
          "id": "B",
          "length": 140
        },
        {
          "id": "C",
          "length": 122
        }
      ],
      "variant": 40
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "三支都從同一邊開始，B 伸得最遠。",
    "tags": [
      "長短"
    ]
  },
  {
    "id": "041",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "apple",
      "count": 5,
      "markedIndex": 0,
      "direction": "left",
      "variant": 41
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "1",
    "explanation": "從左邊開始數，標記的是第 1 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "042",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "pencil",
      "count": 6,
      "markedIndex": 2,
      "direction": "right",
      "variant": 42
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "從右邊開始數，標記的是第 4 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "043",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "ball",
      "count": 7,
      "markedIndex": 4,
      "direction": "left",
      "variant": 43
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "從左邊開始數，標記的是第 5 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "044",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "cat",
      "count": 8,
      "markedIndex": 6,
      "direction": "right",
      "variant": 44
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "從右邊開始數，標記的是第 2 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "045",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "dog",
      "count": 5,
      "markedIndex": 3,
      "direction": "left",
      "variant": 45
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "從左邊開始數，標記的是第 4 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "046",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "blocks",
      "count": 6,
      "markedIndex": 4,
      "direction": "right",
      "variant": 46
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "從右邊開始數，標記的是第 2 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "047",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "gift",
      "count": 7,
      "markedIndex": 5,
      "direction": "left",
      "variant": 47
    },
    "options": [
      "5",
      "6",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "從左邊開始數，標記的是第 6 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "048",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "apple",
      "count": 8,
      "markedIndex": 6,
      "direction": "right",
      "variant": 48
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "從右邊開始數，標記的是第 2 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "049",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "pencil",
      "count": 5,
      "markedIndex": 1,
      "direction": "left",
      "variant": 49
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "從左邊開始數，標記的是第 2 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "050",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "ball",
      "count": 6,
      "markedIndex": 0,
      "direction": "right",
      "variant": 50
    },
    "options": [
      "5",
      "6",
      "4"
    ],
    "correctAnswer": "6",
    "explanation": "從右邊開始數，標記的是第 6 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "051",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從左邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "cat",
      "count": 7,
      "markedIndex": 6,
      "direction": "left",
      "variant": 51
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "7",
    "explanation": "從左邊開始數，標記的是第 7 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "052",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "position",
    "prompt": "標記的物品從右邊數是第幾個？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "position-row",
      "asset": "dog",
      "count": 8,
      "markedIndex": 6,
      "direction": "right",
      "variant": 52
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "從右邊開始數，標記的是第 2 個。",
    "tags": [
      "位置"
    ]
  },
  {
    "id": "053",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "blocks",
      "counts": [
        2,
        4,
        3
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 53
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "數一數三組物品，B 組最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "054",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "gift",
      "counts": [
        3,
        5,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 54
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "數一數三組物品，A 組最少。",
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
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "apple",
      "counts": [
        4,
        6,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 55
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "B",
    "explanation": "數一數三組物品，B 組最多。",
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
    "prompt": "哪一組最少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "pencil",
      "counts": [
        5,
        4,
        1
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 56
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "C",
    "explanation": "數一數三組物品，C 組最少。",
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
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "ball",
      "counts": [
        2,
        5,
        2
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 57
    },
    "options": [
      "A",
      "C",
      "B"
    ],
    "correctAnswer": "B",
    "explanation": "數一數三組物品，B 組最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "058",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "cat",
      "counts": [
        3,
        6,
        3
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 58
    },
    "options": [
      "A",
      "B",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "數一數三組物品，A 組最少。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "059",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最多？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "dog",
      "counts": [
        4,
        4,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 59
    },
    "options": [
      "B",
      "A",
      "C"
    ],
    "correctAnswer": "A",
    "explanation": "數一數三組物品，A 組最多。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "060",
    "unitId": 3,
    "unitName": "排順序、比多少",
    "difficulty": "easy",
    "type": "compare",
    "prompt": "哪一組最少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "labeled-groups",
      "asset": "blocks",
      "counts": [
        5,
        5,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "variant": 60
    },
    "options": [
      "B",
      "C",
      "A"
    ],
    "correctAnswer": "A",
    "explanation": "數一數三組物品，A 組最少。",
    "tags": [
      "多少"
    ]
  },
  {
    "id": "061",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "2 可以分成 0 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 2,
      "left": 0,
      "right": null,
      "variant": 61
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "0 和 2 合起來是 2。",
    "tags": [
      "分與合"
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
      "variant": 62
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "1 和 2 合起來是 3。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "063",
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
      "variant": 63
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "2 和 2 合起來是 4。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "064",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "5 可以分成 3 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 5,
      "left": 3,
      "right": null,
      "variant": 64
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "3 和 2 合起來是 5。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "065",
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
      "variant": 65
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "4 和 2 合起來是 6。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "066",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "7 可以分成 5 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 7,
      "left": 5,
      "right": null,
      "variant": 66
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "5 和 2 合起來是 7。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "067",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "8 可以分成 6 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 8,
      "left": 6,
      "right": null,
      "variant": 67
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "6 和 2 合起來是 8。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "068",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "9 可以分成 7 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 9,
      "left": 7,
      "right": null,
      "variant": 68
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "7 和 2 合起來是 9。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "069",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "10 可以分成 8 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 10,
      "left": 8,
      "right": null,
      "variant": 69
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "8 和 2 合起來是 10。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "070",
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
      "variant": 70
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "1 和 1 合起來是 2。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "071",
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
      "variant": 71
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "1 和 2 合起來是 3。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "072",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "4 可以分成 3 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 4,
      "left": 3,
      "right": null,
      "variant": 72
    },
    "options": [
      "0",
      "2",
      "1"
    ],
    "correctAnswer": "1",
    "explanation": "3 和 1 合起來是 4。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "073",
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
      "variant": 73
    },
    "options": [
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "2 和 3 合起來是 5。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "074",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "6 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 6,
      "left": 1,
      "right": null,
      "variant": 74
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "1 和 5 合起來是 6。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "075",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "7 可以分成 0 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 7,
      "left": 0,
      "right": null,
      "variant": 75
    },
    "options": [
      "6",
      "8",
      "7"
    ],
    "correctAnswer": "7",
    "explanation": "0 和 7 合起來是 7。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "076",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "8 可以分成 7 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 8,
      "left": 7,
      "right": null,
      "variant": 76
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "7 和 1 合起來是 8。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "077",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "9 可以分成 7 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 9,
      "left": 7,
      "right": null,
      "variant": 77
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "7 和 2 合起來是 9。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "078",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "10 可以分成 7 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 10,
      "left": 7,
      "right": null,
      "variant": 78
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "7 和 3 合起來是 10。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "079",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "easy",
    "type": "number-bond",
    "prompt": "2 可以分成 0 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 2,
      "left": 0,
      "right": null,
      "variant": 79
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "0 和 2 合起來是 2。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "080",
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
      "variant": 80
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "1 和 2 合起來是 3。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "081",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "4 可以分成 0 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 4,
      "left": 0,
      "right": null,
      "variant": 81
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "0 和 4 合起來是 4。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "082",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "5 可以分成 1 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 5,
      "left": 1,
      "right": null,
      "variant": 82
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "1 和 4 合起來是 5。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "083",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "6 可以分成 4 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 6,
      "left": 4,
      "right": null,
      "variant": 83
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "4 和 2 合起來是 6。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "084",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "7 可以分成 2 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 7,
      "left": 2,
      "right": null,
      "variant": 84
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "2 和 5 合起來是 7。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "085",
    "unitId": 4,
    "unitName": "分與合",
    "difficulty": "medium",
    "type": "number-bond",
    "prompt": "8 可以分成 0 和多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-bond",
      "total": 8,
      "left": 0,
      "right": null,
      "variant": 85
    },
    "options": [
      "8",
      "7",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "0 和 8 合起來是 8。",
    "tags": [
      "分與合"
    ]
  },
  {
    "id": "086",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "box",
      "variant": 86
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "087",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "can",
      "variant": 87
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐上下平平、旁邊是圓弧形。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "088",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "sphere",
      "variant": 88
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "089",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最容易滾動？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 89
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "090",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最適合穩穩堆高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 90
    },
    "options": [
      "圓罐",
      "球",
      "方盒"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "091",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "sphere",
      "variant": 91
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "092",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "box",
      "variant": 92
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "093",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "can",
      "variant": 93
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐上下平平、旁邊是圓弧形。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "094",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最容易滾動？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 94
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "095",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最適合穩穩堆高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 95
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "096",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "can",
      "variant": 96
    },
    "options": [
      "方盒",
      "球",
      "圓罐"
    ],
    "correctAnswer": "圓罐",
    "explanation": "圓罐上下平平、旁邊是圓弧形。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "097",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "sphere",
      "variant": 97
    },
    "options": [
      "球",
      "方盒",
      "圓罐"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "098",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "圖中物品最像哪一種形狀？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "box",
      "variant": 98
    },
    "options": [
      "圓罐",
      "方盒",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "099",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最容易滾動？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 99
    },
    "options": [
      "方盒",
      "圓罐",
      "球"
    ],
    "correctAnswer": "球",
    "explanation": "球的表面圓圓的，容易往各方向滾動。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "100",
    "unitId": 5,
    "unitName": "方盒、圓罐、球",
    "difficulty": "medium",
    "type": "shape",
    "prompt": "哪一種最適合穩穩堆高？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "shape",
      "shape": "all",
      "variant": 100
    },
    "options": [
      "方盒",
      "圓罐",
      "球"
    ],
    "correctAnswer": "方盒",
    "explanation": "方盒有平平的面，可以穩穩堆疊。",
    "tags": [
      "形狀"
    ]
  },
  {
    "id": "101",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "11 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        11,
        "?"
      ],
      "variant": 101
    },
    "options": [
      "11",
      "12",
      "13"
    ],
    "correctAnswer": "12",
    "explanation": "相鄰的數相差 1，答案是 12。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "102",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "12 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        12
      ],
      "variant": 102
    },
    "options": [
      "10",
      "12",
      "11"
    ],
    "correctAnswer": "11",
    "explanation": "相鄰的數相差 1，答案是 11。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "103",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "13、14、？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        13,
        14,
        "?"
      ],
      "variant": 103
    },
    "options": [
      "15",
      "14",
      "16"
    ],
    "correctAnswer": "15",
    "explanation": "每次增加 1，所以接著是 15。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "104",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        14,
        17,
        12
      ],
      "variant": 104
    },
    "options": [
      "14",
      "17",
      "12"
    ],
    "correctAnswer": "17",
    "explanation": "14、17、12 中，17 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "105",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        15,
        18,
        13
      ],
      "variant": 105
    },
    "options": [
      "15",
      "18",
      "13"
    ],
    "correctAnswer": "13",
    "explanation": "15、18、13 中，13 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "106",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "16 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        16,
        "?"
      ],
      "variant": 106
    },
    "options": [
      "17",
      "16",
      "18"
    ],
    "correctAnswer": "17",
    "explanation": "相鄰的數相差 1，答案是 17。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "107",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "17 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        17
      ],
      "variant": 107
    },
    "options": [
      "15",
      "16",
      "17"
    ],
    "correctAnswer": "16",
    "explanation": "相鄰的數相差 1，答案是 16。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "108",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "18、19、？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        18,
        19,
        "?"
      ],
      "variant": 108
    },
    "options": [
      "19",
      "21",
      "20"
    ],
    "correctAnswer": "20",
    "explanation": "每次增加 1，所以接著是 20。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "109",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        19,
        22,
        17
      ],
      "variant": 109
    },
    "options": [
      "22",
      "19",
      "17"
    ],
    "correctAnswer": "22",
    "explanation": "19、22、17 中，22 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "110",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        20,
        23,
        18
      ],
      "variant": 110
    },
    "options": [
      "20",
      "18",
      "23"
    ],
    "correctAnswer": "18",
    "explanation": "20、23、18 中，18 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "111",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "21 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        21,
        "?"
      ],
      "variant": 111
    },
    "options": [
      "21",
      "23",
      "22"
    ],
    "correctAnswer": "22",
    "explanation": "相鄰的數相差 1，答案是 22。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "112",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "22 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        22
      ],
      "variant": 112
    },
    "options": [
      "21",
      "20",
      "22"
    ],
    "correctAnswer": "21",
    "explanation": "相鄰的數相差 1，答案是 21。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "113",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "23、24、？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        23,
        24,
        "?"
      ],
      "variant": 113
    },
    "options": [
      "24",
      "25",
      "26"
    ],
    "correctAnswer": "25",
    "explanation": "每次增加 1，所以接著是 25。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "114",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        24,
        27,
        22
      ],
      "variant": 114
    },
    "options": [
      "24",
      "22",
      "27"
    ],
    "correctAnswer": "27",
    "explanation": "24、27、22 中，27 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "115",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        25,
        28,
        23
      ],
      "variant": 115
    },
    "options": [
      "23",
      "25",
      "28"
    ],
    "correctAnswer": "23",
    "explanation": "25、28、23 中，23 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "116",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "26 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        26,
        "?"
      ],
      "variant": 116
    },
    "options": [
      "26",
      "27",
      "28"
    ],
    "correctAnswer": "27",
    "explanation": "相鄰的數相差 1，答案是 27。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "117",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "27 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        27
      ],
      "variant": 117
    },
    "options": [
      "25",
      "27",
      "26"
    ],
    "correctAnswer": "26",
    "explanation": "相鄰的數相差 1，答案是 26。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "118",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "28、29、？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        28,
        29,
        "?"
      ],
      "variant": 118
    },
    "options": [
      "30",
      "29",
      "28"
    ],
    "correctAnswer": "30",
    "explanation": "每次增加 1，所以接著是 30。",
    "tags": [
      "順序"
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
        29,
        30,
        27
      ],
      "variant": 119
    },
    "options": [
      "29",
      "30",
      "27"
    ],
    "correctAnswer": "30",
    "explanation": "29、30、27 中，30 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "120",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        30,
        28,
        11
      ],
      "variant": 120
    },
    "options": [
      "30",
      "28",
      "11"
    ],
    "correctAnswer": "11",
    "explanation": "30、28、11 中，11 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "121",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "11 的後一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        11,
        "?"
      ],
      "variant": 121
    },
    "options": [
      "12",
      "11",
      "13"
    ],
    "correctAnswer": "12",
    "explanation": "相鄰的數相差 1，答案是 12。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "122",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "sequence",
    "prompt": "12 的前一個數是多少？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        "?",
        12
      ],
      "variant": 122
    },
    "options": [
      "10",
      "11",
      "12"
    ],
    "correctAnswer": "11",
    "explanation": "相鄰的數相差 1，答案是 11。",
    "tags": [
      "30以內"
    ]
  },
  {
    "id": "123",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "number-choice",
    "prompt": "13、14、？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-line",
      "values": [
        13,
        14,
        "?"
      ],
      "variant": 123
    },
    "options": [
      "14",
      "16",
      "15"
    ],
    "correctAnswer": "15",
    "explanation": "每次增加 1，所以接著是 15。",
    "tags": [
      "順序"
    ]
  },
  {
    "id": "124",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最大？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        14,
        17,
        12
      ],
      "variant": 124
    },
    "options": [
      "17",
      "14",
      "12"
    ],
    "correctAnswer": "17",
    "explanation": "14、17、12 中，17 最大。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "125",
    "unitId": 6,
    "unitName": "30以內的數",
    "difficulty": "medium",
    "type": "compare",
    "prompt": "哪一個數最小？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "number-cards",
      "values": [
        15,
        18,
        13
      ],
      "variant": 125
    },
    "options": [
      "15",
      "13",
      "18"
    ],
    "correctAnswer": "13",
    "explanation": "15、18、13 中，13 最小。",
    "tags": [
      "比較"
    ]
  },
  {
    "id": "126",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 1 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 1
        }
      ],
      "operator": "+",
      "variant": 126
    },
    "options": [
      "0",
      "2",
      "1"
    ],
    "correctAnswer": "1",
    "explanation": "0 個和 1 個合起來，共有 1 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "127",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 3
        }
      ],
      "operator": "+",
      "variant": 127
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "1 個和 3 個合起來，共有 4 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "128",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 128
    },
    "options": [
      "6",
      "7",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "2 個和 5 個合起來，共有 7 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "129",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 7 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 7
        }
      ],
      "operator": "+",
      "variant": 129
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "10",
    "explanation": "3 個和 7 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "130",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 2
        }
      ],
      "operator": "+",
      "variant": 130
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "4 個和 2 個合起來，共有 6 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "131",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 131
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 個和 5 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "132",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 2
        }
      ],
      "operator": "+",
      "variant": 132
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "0 個和 2 個合起來，共有 2 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "133",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 133
    },
    "options": [
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "explanation": "1 個和 5 個合起來，共有 6 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "134",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 8 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 8
        }
      ],
      "operator": "+",
      "variant": 134
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "2 個和 8 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "135",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 3
        }
      ],
      "operator": "+",
      "variant": 135
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "3 個和 3 個合起來，共有 6 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "136",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 0
        }
      ],
      "operator": "+",
      "variant": 136
    },
    "options": [
      "4",
      "3",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "4 個和 0 個合起來，共有 4 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "137",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 137
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 個和 5 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "138",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 3
        }
      ],
      "operator": "+",
      "variant": 138
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "0 個和 3 個合起來，共有 3 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "139",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 7 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 7
        }
      ],
      "operator": "+",
      "variant": 139
    },
    "options": [
      "8",
      "7",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "1 個和 7 個合起來，共有 8 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "140",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 2
        }
      ],
      "operator": "+",
      "variant": 140
    },
    "options": [
      "3",
      "4",
      "5"
    ],
    "correctAnswer": "4",
    "explanation": "2 個和 2 個合起來，共有 4 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "141",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 7 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 7
        }
      ],
      "operator": "+",
      "variant": 141
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "10",
    "explanation": "3 個和 7 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "142",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 142
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "9",
    "explanation": "4 個和 5 個合起來，共有 9 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "143",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 143
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 個和 5 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "144",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 4
        }
      ],
      "operator": "+",
      "variant": 144
    },
    "options": [
      "3",
      "5",
      "4"
    ],
    "correctAnswer": "4",
    "explanation": "0 個和 4 個合起來，共有 4 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "145",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 9 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 9
        }
      ],
      "operator": "+",
      "variant": 145
    },
    "options": [
      "10",
      "9",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "1 個和 9 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "146",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 146
    },
    "options": [
      "6",
      "7",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "2 個和 5 個合起來，共有 7 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "147",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 3
        }
      ],
      "operator": "+",
      "variant": 147
    },
    "options": [
      "5",
      "7",
      "6"
    ],
    "correctAnswer": "6",
    "explanation": "3 個和 3 個合起來，共有 6 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "148",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 3
        }
      ],
      "operator": "+",
      "variant": 148
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "4 個和 3 個合起來，共有 7 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "149",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "ball",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 149
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 個和 5 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "150",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "0 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "cat",
      "groups": [
        {
          "count": 0
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 150
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "0 個和 5 個合起來，共有 5 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "151",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "1 + 1 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "dog",
      "groups": [
        {
          "count": 1
        },
        {
          "count": 1
        }
      ],
      "operator": "+",
      "variant": 151
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "1 個和 1 個合起來，共有 2 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "152",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "2 + 8 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "blocks",
      "groups": [
        {
          "count": 2
        },
        {
          "count": 8
        }
      ],
      "operator": "+",
      "variant": 152
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "2 個和 8 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "153",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "3 + 7 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "gift",
      "groups": [
        {
          "count": 3
        },
        {
          "count": 7
        }
      ],
      "operator": "+",
      "variant": 153
    },
    "options": [
      "9",
      "8",
      "10"
    ],
    "correctAnswer": "10",
    "explanation": "3 個和 7 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "154",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "4 + 1 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "apple",
      "groups": [
        {
          "count": 4
        },
        {
          "count": 1
        }
      ],
      "operator": "+",
      "variant": 154
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "4 個和 1 個合起來，共有 5 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "155",
    "unitId": 7,
    "unitName": "10以內的加法",
    "difficulty": "medium",
    "type": "addition",
    "prompt": "5 + 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "object-groups",
      "asset": "pencil",
      "groups": [
        {
          "count": 5
        },
        {
          "count": 5
        }
      ],
      "operator": "+",
      "variant": 155
    },
    "options": [
      "9",
      "10",
      "8"
    ],
    "correctAnswer": "10",
    "explanation": "5 個和 5 個合起來，共有 10 個。",
    "tags": [
      "加法"
    ]
  },
  {
    "id": "156",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "1 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 1,
      "removed": 0,
      "variant": 156
    },
    "options": [
      "0",
      "2",
      "1"
    ],
    "correctAnswer": "1",
    "explanation": "1 個拿走 0 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "157",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "2 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 2,
      "removed": 0,
      "variant": 157
    },
    "options": [
      "2",
      "1",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "2 個拿走 0 個，還剩下 2 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "158",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "3 - 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 3,
      "removed": 2,
      "variant": 158
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "3 個拿走 2 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "159",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "4 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 4,
      "removed": 4,
      "variant": 159
    },
    "options": [
      "1",
      "2",
      "0"
    ],
    "correctAnswer": "0",
    "explanation": "4 個拿走 4 個，還剩下 0 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "160",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "medium",
    "type": "subtraction",
    "prompt": "5 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 5,
      "removed": 0,
      "variant": 160
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "5 個拿走 0 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "161",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "6 - 1 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 6,
      "removed": 1,
      "variant": 161
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "6 個拿走 1 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "162",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "7 - 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 7,
      "removed": 2,
      "variant": 162
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "7 個拿走 2 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "163",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "8 - 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 8,
      "removed": 3,
      "variant": 163
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "8 個拿走 3 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "164",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "9 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 9,
      "removed": 4,
      "variant": 164
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "9 個拿走 4 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "165",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "10 - 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 10,
      "removed": 5,
      "variant": 165
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "10 個拿走 5 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "166",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "1 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 1,
      "removed": 0,
      "variant": 166
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "1 個拿走 0 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "167",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "2 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 2,
      "removed": 0,
      "variant": 167
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "2 個拿走 0 個，還剩下 2 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "168",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "3 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 3,
      "removed": 0,
      "variant": 168
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "3 個拿走 0 個，還剩下 3 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "169",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "4 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 4,
      "removed": 4,
      "variant": 169
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "4 個拿走 4 個，還剩下 0 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "170",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "5 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 5,
      "removed": 0,
      "variant": 170
    },
    "options": [
      "4",
      "5",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "5 個拿走 0 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "171",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "6 - 3 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 6,
      "removed": 3,
      "variant": 171
    },
    "options": [
      "2",
      "4",
      "3"
    ],
    "correctAnswer": "3",
    "explanation": "6 個拿走 3 個，還剩下 3 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "172",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "7 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 7,
      "removed": 0,
      "variant": 172
    },
    "options": [
      "7",
      "6",
      "8"
    ],
    "correctAnswer": "7",
    "explanation": "7 個拿走 0 個，還剩下 7 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "173",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "8 - 6 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "cat",
      "total": 8,
      "removed": 6,
      "variant": 173
    },
    "options": [
      "1",
      "2",
      "3"
    ],
    "correctAnswer": "2",
    "explanation": "8 個拿走 6 個，還剩下 2 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "174",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "9 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 9,
      "removed": 4,
      "variant": 174
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "9 個拿走 4 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "175",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "10 - 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 10,
      "removed": 2,
      "variant": 175
    },
    "options": [
      "8",
      "7",
      "9"
    ],
    "correctAnswer": "8",
    "explanation": "10 個拿走 2 個，還剩下 8 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "176",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "1 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 1,
      "removed": 0,
      "variant": 176
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "1 個拿走 0 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "177",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "2 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 2,
      "removed": 0,
      "variant": 177
    },
    "options": [
      "1",
      "3",
      "2"
    ],
    "correctAnswer": "2",
    "explanation": "2 個拿走 0 個，還剩下 2 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "178",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "3 - 2 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 3,
      "removed": 2,
      "variant": 178
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "3 個拿走 2 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "179",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "4 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "ball",
      "total": 4,
      "removed": 4,
      "variant": 179
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "4 個拿走 4 個，還剩下 0 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "180",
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
      "removed": 0,
      "variant": 180
    },
    "options": [
      "4",
      "6",
      "5"
    ],
    "correctAnswer": "5",
    "explanation": "5 個拿走 0 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "181",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "6 - 5 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "dog",
      "total": 6,
      "removed": 5,
      "variant": 181
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "6 個拿走 5 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "182",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "7 - 6 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "blocks",
      "total": 7,
      "removed": 6,
      "variant": 182
    },
    "options": [
      "0",
      "1",
      "2"
    ],
    "correctAnswer": "1",
    "explanation": "7 個拿走 6 個，還剩下 1 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "183",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "8 - 0 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "gift",
      "total": 8,
      "removed": 0,
      "variant": 183
    },
    "options": [
      "7",
      "9",
      "8"
    ],
    "correctAnswer": "8",
    "explanation": "8 個拿走 0 個，還剩下 8 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "184",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "9 - 4 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "apple",
      "total": 9,
      "removed": 4,
      "variant": 184
    },
    "options": [
      "5",
      "4",
      "6"
    ],
    "correctAnswer": "5",
    "explanation": "9 個拿走 4 個，還剩下 5 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "185",
    "unitId": 8,
    "unitName": "10以內的減法",
    "difficulty": "hard",
    "type": "subtraction",
    "prompt": "10 - 10 = ？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "subtraction-group",
      "asset": "pencil",
      "total": 10,
      "removed": 10,
      "variant": 185
    },
    "options": [
      "1",
      "0",
      "2"
    ],
    "correctAnswer": "0",
    "explanation": "10 個拿走 10 個，還剩下 0 個。",
    "tags": [
      "減法"
    ]
  },
  {
    "id": "186",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 1,
      "minute": 0,
      "variant": 186
    },
    "options": [
      "2點",
      "12點",
      "1點"
    ],
    "correctAnswer": "1點",
    "explanation": "分針指向 12、時針指向 1，所以是 1 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "187",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 2,
      "minute": 0,
      "variant": 187
    },
    "options": [
      "2點",
      "3點",
      "1點"
    ],
    "correctAnswer": "2點",
    "explanation": "分針指向 12、時針指向 2，所以是 2 點。",
    "tags": [
      "整點"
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
      "hour": 3,
      "minute": 0,
      "variant": 188
    },
    "options": [
      "4點",
      "3點",
      "2點"
    ],
    "correctAnswer": "3點",
    "explanation": "分針指向 12、時針指向 3，所以是 3 點。",
    "tags": [
      "整點"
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
      "hour": 4,
      "minute": 0,
      "variant": 189
    },
    "options": [
      "5點",
      "3點",
      "4點"
    ],
    "correctAnswer": "4點",
    "explanation": "分針指向 12、時針指向 4，所以是 4 點。",
    "tags": [
      "整點"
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
      "hour": 5,
      "minute": 0,
      "variant": 190
    },
    "options": [
      "5點",
      "6點",
      "4點"
    ],
    "correctAnswer": "5點",
    "explanation": "分針指向 12、時針指向 5，所以是 5 點。",
    "tags": [
      "整點"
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
      "hour": 6,
      "minute": 0,
      "variant": 191
    },
    "options": [
      "7點",
      "6點",
      "5點"
    ],
    "correctAnswer": "6點",
    "explanation": "分針指向 12、時針指向 6，所以是 6 點。",
    "tags": [
      "整點"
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
      "hour": 7,
      "minute": 0,
      "variant": 192
    },
    "options": [
      "8點",
      "6點",
      "7點"
    ],
    "correctAnswer": "7點",
    "explanation": "分針指向 12、時針指向 7，所以是 7 點。",
    "tags": [
      "整點"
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
      "hour": 8,
      "minute": 0,
      "variant": 193
    },
    "options": [
      "8點",
      "9點",
      "7點"
    ],
    "correctAnswer": "8點",
    "explanation": "分針指向 12、時針指向 8，所以是 8 點。",
    "tags": [
      "整點"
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
      "hour": 9,
      "minute": 0,
      "variant": 194
    },
    "options": [
      "10點",
      "9點",
      "8點"
    ],
    "correctAnswer": "9點",
    "explanation": "分針指向 12、時針指向 9，所以是 9 點。",
    "tags": [
      "整點"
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
      "hour": 10,
      "minute": 0,
      "variant": 195
    },
    "options": [
      "11點",
      "9點",
      "10點"
    ],
    "correctAnswer": "10點",
    "explanation": "分針指向 12、時針指向 10，所以是 10 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "196",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 11,
      "minute": 0,
      "variant": 196
    },
    "options": [
      "11點",
      "12點",
      "10點"
    ],
    "correctAnswer": "11點",
    "explanation": "分針指向 12、時針指向 11，所以是 11 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "197",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 12,
      "minute": 0,
      "variant": 197
    },
    "options": [
      "1點",
      "12點",
      "11點"
    ],
    "correctAnswer": "12點",
    "explanation": "分針指向 12、時針指向 12，所以是 12 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "198",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 1,
      "minute": 0,
      "variant": 198
    },
    "options": [
      "2點",
      "12點",
      "1點"
    ],
    "correctAnswer": "1點",
    "explanation": "分針指向 12、時針指向 1，所以是 1 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "199",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 2,
      "minute": 0,
      "variant": 199
    },
    "options": [
      "2點",
      "3點",
      "1點"
    ],
    "correctAnswer": "2點",
    "explanation": "分針指向 12、時針指向 2，所以是 2 點。",
    "tags": [
      "整點"
    ]
  },
  {
    "id": "200",
    "unitId": 9,
    "unitName": "幾點鐘",
    "difficulty": "hard",
    "type": "clock",
    "prompt": "時鐘現在是幾點？",
    "instruction": "選出正確答案",
    "visual": {
      "kind": "clock",
      "hour": 3,
      "minute": 0,
      "variant": 200
    },
    "options": [
      "4點",
      "3點",
      "2點"
    ],
    "correctAnswer": "3點",
    "explanation": "分針指向 12、時針指向 3，所以是 3 點。",
    "tags": [
      "整點"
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
