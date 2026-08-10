'use strict';

const fs = require('node:fs');
const path = require('node:path');

const UNITS = Object.freeze([
  { id: 1, name: '10以內的數', start: 1, end: 25, count: 25, icon: '🍎' },
  { id: 2, name: '比長短', start: 26, end: 40, count: 15, icon: '✏️' },
  { id: 3, name: '排順序、比多少', start: 41, end: 60, count: 20, icon: '🚂' },
  { id: 4, name: '分與合', start: 61, end: 85, count: 25, icon: '🏠' },
  { id: 5, name: '方盒、圓罐、球', start: 86, end: 100, count: 15, icon: '🎁' },
  { id: 6, name: '30以內的數', start: 101, end: 125, count: 25, icon: '🔢' },
  { id: 7, name: '10以內的加法', start: 126, end: 155, count: 30, icon: '➕' },
  { id: 8, name: '10以內的減法', start: 156, end: 185, count: 30, icon: '➖' },
  { id: 9, name: '幾點鐘', start: 186, end: 200, count: 15, icon: '🕐' },
]);

const ASSETS = ['apple', 'pencil', 'ball', 'cat', 'dog', 'blocks', 'gift'];
const pad = (value) => String(value).padStart(3, '0');
const difficultyFor = (id) => id <= 80 ? 'easy' : id <= 160 ? 'medium' : 'hard';

function numericChoices(answer, min, max, id) {
  const values = [answer];
  for (let distance = 1; values.length < 3; distance += 1) {
    for (const candidate of [answer - distance, answer + distance]) {
      if (candidate >= min && candidate <= max && !values.includes(candidate)) values.push(candidate);
      if (values.length === 3) break;
    }
  }
  return placeAnswer(values.map(String), String(answer), id);
}

function placeAnswer(values, answer, id) {
  const unique = [...new Set(values)];
  if (unique.length !== 3 || !unique.includes(answer)) throw new Error(`題目 ${id} 選項無效`);
  const distractors = unique.filter((value) => value !== answer);
  const position = (id - 1) % 3;
  const result = [...distractors];
  result.splice(position, 0, answer);
  return result;
}

function question(id, unitId, type, prompt, correctAnswer, options, visual, explanation, tags = []) {
  const unit = UNITS.find((item) => item.id === unitId);
  return {
    id: pad(id), unitId, unitName: unit.name, difficulty: difficultyFor(id), type,
    prompt, instruction: '選出正確答案', visual: { ...visual }, options, correctAnswer: String(correctAnswer),
    explanation, tags,
  };
}

function buildQuestions() {
  const questions = [];
  let id = 1;

  // 單元 1：數數、0、指定數量、順序、多少與一樣多。
  for (let count = 0; count <= 9; count += 1, id += 1) {
    const asset = ASSETS[count % ASSETS.length];
    questions.push(question(id, 1, 'count', `圖中有幾個${asset === 'apple' ? '蘋果' : '物品'}？`, count,
      numericChoices(count, 0, 10, id), { kind: 'object-groups', asset, groups: [{ count }] },
      count === 0 ? '沒有任何物品時，用 0 表示。' : `一個一個數，共有 ${count} 個。`, count === 0 ? ['數數', '認識0'] : ['數數']));
  }
  for (let index = 0; index < 4; index += 1, id += 1) {
    const start = index + 1;
    questions.push(question(id, 1, 'sequence', `${start} 的下一個數是多少？`, start + 1,
      numericChoices(start + 1, 0, 10, id), { kind: 'number-line', values: [start, '?', start + 2] },
      `數字依序增加 1，所以答案是 ${start + 1}。`, ['順序']));
  }
  for (let index = 0; index < 3; index += 1, id += 1) {
    const counts = [index + 2, index + 5, index + 1];
    const labels = ['A', 'B', 'C'];
    questions.push(question(id, 1, 'count', `哪一組有 ${counts[1]} 個物品？`, 'B',
      placeAnswer(labels, 'B', id), { kind: 'labeled-groups', asset: ASSETS[index], counts, labels },
      `B 組一個一個數，剛好有 ${counts[1]} 個。`, ['指定數量']));
  }
  for (let index = 0; index < 3; index += 1, id += 1) {
    const counts = [index + 2, index + 6, index + 4];
    const labels = ['A', 'B', 'C'];
    const askMost = index !== 1;
    const answer = askMost ? 'B' : 'A';
    questions.push(question(id, 1, 'compare', `哪一組${askMost ? '比較多' : '比較少'}？`, answer,
      placeAnswer(labels, answer, id), { kind: 'labeled-groups', asset: ASSETS[index + 3], counts, labels },
      `${answer} 組的數量${askMost ? '最多' : '最少'}。`, ['多少']));
  }
  for (let index = 0; index < 2; index += 1, id += 1) {
    const counts = [index + 3, index + 3, index + 6];
    const options = ['A和B', 'A和C', 'B和C'];
    questions.push(question(id, 1, 'compare', '哪兩組一樣多？', 'A和B',
      placeAnswer(options, 'A和B', id), { kind: 'labeled-groups', asset: ASSETS[index + 1], counts, labels: ['A', 'B', 'C'] },
      `A 組和 B 組都有 ${counts[0]} 個，所以一樣多。`, ['一樣多']));
  }
  for (let index = 0; index < 3; index += 1, id += 1) {
    const start = index + 5;
    questions.push(question(id, 1, 'sequence', `${start}、？、${start + 2}，中間少了哪個數？`, start + 1,
      numericChoices(start + 1, 0, 10, id), { kind: 'number-line', values: [start, '?', start + 2] },
      `${start} 的下一個數是 ${start + 1}。`, ['順序']));
  }

  // 單元 2：長短、高矮、厚薄、排序與相同起點。
  const measurementSpecs = [
    ['length', '哪一支最長？', [80, 150, 110], 'B', ['長短']],
    ['length', '哪一支最短？', [95, 130, 70], 'C', ['長短']],
    ['length', 'A、B、C 三條線，哪一條伸得最遠？', [140, 90, 115], 'A', ['長短']],
    ['length', '三條彩帶中，哪一條最短？', [105, 75, 155], 'B', ['長短']],
    ['height', '哪一棵最高？', [85, 145, 110], 'B', ['高矮']],
    ['height', '哪一棵最矮？', [130, 95, 155], 'B', ['高矮']],
    ['height', '三座積木塔中，哪一座最高？', [160, 120, 90], 'A', ['高矮']],
    ['thickness', '哪一本書最厚？', [34, 58, 44], 'B', ['厚薄']],
    ['thickness', '哪一本書最薄？', [48, 30, 66], 'B', ['厚薄']],
    ['thickness', '三塊木板中，哪一塊最厚？', [72, 45, 60], 'A', ['厚薄']],
  ];
  for (const [measure, prompt, values, answer, tags] of measurementSpecs) {
    questions.push(question(id, 2, 'compare', prompt, answer, placeAnswer(['A', 'B', 'C'], answer, id),
      { kind: 'measurement-bars', measure, sameStart: measure === 'length', items: ['A', 'B', 'C'].map((label, index) => ({ id: label, value: values[index] })) },
      `${answer} 的${measure === 'height' ? '高度' : measure === 'thickness' ? '厚度' : '長度'}最符合題目。`, tags));
    id += 1;
  }
  const orderingValues = [[90, 140, 115], [150, 80, 120], [105, 135, 75]];
  for (const values of orderingValues) {
    const labels = ['A', 'B', 'C'];
    const answer = labels.map((label, index) => ({ label, value: values[index] })).sort((a, b) => a.value - b.value).map((item) => item.label).join('、');
    const distractors = ['A、B、C', 'C、B、A', 'B、A、C'].filter((value) => value !== answer).slice(0, 2);
    while (distractors.length < 2) distractors.push(['A、C、B', 'B、C、A'][distractors.length]);
    questions.push(question(id, 2, 'compare', '從最短排到最長，哪個順序正確？', answer,
      placeAnswer([answer, ...distractors], answer, id), { kind: 'measurement-bars', measure: 'length', sameStart: true, items: labels.map((label, index) => ({ id: label, value: values[index] })) },
      `比較共同起點後，順序是 ${answer}。`, ['排序']));
    id += 1;
  }
  for (let index = 0; index < 2; index += 1, id += 1) {
    const values = index === 0 ? [120, 165, 95] : [150, 80, 115];
    const answer = index === 0 ? 'B' : 'B';
    questions.push(question(id, 2, 'compare', `三支鉛筆從同一起點排好，哪一支${index === 0 ? '最長' : '最短'}？`, answer,
      placeAnswer(['A', 'B', 'C'], answer, id), { kind: 'measurement-bars', measure: 'length', sameStart: true, items: ['A', 'B', 'C'].map((label, itemIndex) => ({ id: label, value: values[itemIndex] })) },
      `從同一條起點線比較，${answer} ${index === 0 ? '伸得最遠' : '最早結束'}。`, ['相同起點']));
  }

  // 單元 3：左右、前後、中間、多少、一樣多與排序。
  for (let index = 0; index < 8; index += 1, id += 1) {
    const total = 5 + (index % 4);
    const fromRight = index % 2 === 1;
    const markedIndex = (index * 2 + 1) % total;
    const answer = fromRight ? total - markedIndex : markedIndex + 1;
    questions.push(question(id, 3, 'position', `黃色圈圈的物品從${fromRight ? '右邊' : '左邊'}數是第幾個？`, answer,
      numericChoices(answer, 1, total, id), { kind: 'position-row', asset: ASSETS[index % ASSETS.length], count: total, markedIndex, direction: fromRight ? 'right' : 'left' },
      `從${fromRight ? '右' : '左'}邊開始數，是第 ${answer} 個。`, [fromRight ? '右邊' : '左邊']));
  }
  for (let index = 0; index < 3; index += 1, id += 1) {
    const count = 6 + index;
    const markedIndex = 2 + index;
    const askBefore = index !== 1;
    const answer = askBefore ? markedIndex : count - markedIndex - 1;
    questions.push(question(id, 3, 'position', `黃色圈圈的物品${askBefore ? '前面' : '後面'}有幾個？`, answer,
      numericChoices(answer, 0, count, id), { kind: 'position-row', asset: ASSETS[index + 2], count, markedIndex, direction: 'left' },
      `${askBefore ? '前面' : '後面'}共有 ${answer} 個。`, ['前後']));
  }
  for (const count of [5, 7]) {
    const answer = (count + 1) / 2;
    questions.push(question(id, 3, 'position', `${count} 個位置中，中間是第幾個？`, answer,
      numericChoices(answer, 1, count, id), { kind: 'position-row', asset: ASSETS[id % ASSETS.length], count, markedIndex: -1, direction: 'left' },
      `${count} 個位置的正中間是第 ${answer} 個。`, ['中間']));
    id += 1;
  }
  for (let index = 0; index < 3; index += 1, id += 1) {
    const counts = [index + 2, index + 6, index + 4];
    const askMost = index !== 1;
    const answer = askMost ? 'B' : 'A';
    questions.push(question(id, 3, 'compare', `哪一組${askMost ? '最多' : '最少'}？`, answer,
      placeAnswer(['A', 'B', 'C'], answer, id), { kind: 'labeled-groups', asset: ASSETS[index], counts, labels: ['A', 'B', 'C'] },
      `${answer} 組${askMost ? '最多' : '最少'}。`, ['多少']));
  }
  for (let index = 0; index < 2; index += 1, id += 1) {
    const counts = [index + 2, index + 5, index + 5];
    questions.push(question(id, 3, 'compare', '哪兩組一樣多？', 'B和C',
      placeAnswer(['A和B', 'A和C', 'B和C'], 'B和C', id), { kind: 'labeled-groups', asset: ASSETS[index + 4], counts, labels: ['A', 'B', 'C'] },
      `B 組和 C 組都有 ${counts[1]} 個。`, ['一樣多']));
  }
  for (const values of [[3, 1, 2], [7, 9, 8]]) {
    const answer = [...values].sort((a, b) => a - b).join('、');
    questions.push(question(id, 3, 'sequence', '從小到大排列，哪個順序正確？', answer,
      placeAnswer([answer, [...values].sort((a, b) => b - a).join('、'), values.join('、')], answer, id), { kind: 'number-cards', values },
      `從最小的數開始，順序是 ${answer}。`, ['排序']));
    id += 1;
  }

  // 單元 4：2～10 的分解與合成。
  const splitPairs = [[2, 1], [3, 1], [3, 2], [4, 1], [4, 2], [5, 1], [5, 2], [6, 2], [6, 4], [7, 3], [8, 5], [9, 4], [10, 6]];
  for (const [total, left] of splitPairs) {
    const answer = total - left;
    questions.push(question(id, 4, 'number-bond', `${total} 可以分成 ${left} 和多少？`, answer,
      numericChoices(answer, 0, 10, id), { kind: 'number-bond', total, left, right: null, missing: 'right' },
      `${left} 和 ${answer} 合起來是 ${total}。`, ['分解']));
    id += 1;
  }
  const combinePairs = [[1, 2], [1, 3], [2, 3], [1, 5], [2, 4], [3, 4], [2, 6], [4, 4], [3, 6], [4, 6], [5, 5], [1, 9]];
  for (const [left, right] of combinePairs) {
    const total = left + right;
    questions.push(question(id, 4, 'number-choice', `${left} 和 ${right} 合起來是多少？`, total,
      numericChoices(total, 0, 10, id), { kind: 'number-bond', total: null, left, right, answerTotal: total, missing: 'total' },
      `${left} 加 ${right}，合起來是 ${total}。`, ['合成']));
    id += 1;
  }

  // 單元 5：生活化形狀辨認、滾動、堆疊與分類。
  const shapes = [['box', '方盒'], ['can', '圓罐'], ['sphere', '球']];
  for (const [shape, name] of shapes) {
    questions.push(question(id, 5, 'shape', `圖中的物品最像哪一種形狀？`, name,
      placeAnswer(['方盒', '圓罐', '球'], name, id), { kind: 'shape', shape }, `${name}的外形和圖中物品相同。`, ['辨認'])); id += 1;
  }
  const traitQuestions = [
    ['哪一種最容易往各方向滾動？', '球', '滾動'],
    ['哪一種有平平的面，最適合穩穩堆高？', '方盒', '堆疊'],
    ['哪一種可以躺下往一個方向滾？', '圓罐', '滾動'],
  ];
  for (const [prompt, answer, tag] of traitQuestions) {
    questions.push(question(id, 5, 'shape', prompt, answer, placeAnswer(['方盒', '圓罐', '球'], answer, id),
      { kind: 'shape', shape: 'all' }, `${answer}的表面特徵最符合題目。`, [tag])); id += 1;
  }
  for (const [shape, name] of shapes) {
    questions.push(question(id, 5, 'shape', `把這個生活物品分一類，它屬於哪一類？`, name,
      placeAnswer(['方盒', '圓罐', '球'], name, id), { kind: 'shape', shape }, `這個物品可以分在${name}類。`, ['分類'])); id += 1;
  }
  const oddSets = [
    [['box', 'box', 'sphere'], 'C'],
    [['can', 'sphere', 'can'], 'B'],
    [['sphere', 'box', 'sphere'], 'B'],
  ];
  for (const [shapeSet, answer] of oddSets) {
    questions.push(question(id, 5, 'shape', '哪一個和另外兩個不同類型？', answer,
      placeAnswer(['A', 'B', 'C'], answer, id), { kind: 'shape-set', shapes: shapeSet, labels: ['A', 'B', 'C'] },
      `${answer} 的形狀和另外兩個不同。`, ['不同類型'])); id += 1;
  }
  const finalTraits = [
    ['哪一種有六個平平的面？', '方盒'],
    ['哪一種上下平平、旁邊彎彎的？', '圓罐'],
    ['哪一種沒有平平的面？', '球'],
  ];
  for (const [prompt, answer] of finalTraits) {
    questions.push(question(id, 5, 'shape', prompt, answer, placeAnswer(['方盒', '圓罐', '球'], answer, id),
      { kind: 'shape', shape: 'all' }, `${answer}的表面特徵最符合題目。`, ['辨認'])); id += 1;
  }

  // 單元 6：11～30 認讀、順序、比較、排序與跳數。
  for (const value of [11, 16, 24, 30]) {
    questions.push(question(id, 6, 'number-choice', '數字卡上是哪一個數？', value,
      numericChoices(value, 10, 30, id), { kind: 'number-cards', values: [value] }, `數字卡寫的是 ${value}。`, ['認讀'])); id += 1;
  }
  for (const start of [12, 17, 22, 27]) {
    questions.push(question(id, 6, 'sequence', `${start}、？、${start + 2}，少了哪個數？`, start + 1,
      numericChoices(start + 1, 10, 30, id), { kind: 'number-line', values: [start, '?', start + 2] }, `中間少了 ${start + 1}。`, ['缺數'])); id += 1;
  }
  for (const [base, delta] of [[15, -1], [19, 1], [25, -1], [29, 1]]) {
    const answer = base + delta;
    questions.push(question(id, 6, 'sequence', `${base} 的${delta < 0 ? '前一個' : '後一個'}數是多少？`, answer,
      numericChoices(answer, 10, 30, id), { kind: 'number-line', values: delta < 0 ? ['?', base] : [base, '?'] }, `相鄰的數相差 1，答案是 ${answer}。`, ['前後'])); id += 1;
  }
  for (const values of [[18, 12, 15], [27, 21, 24], [30, 26, 28], [14, 11, 13]]) {
    const answer = [...values].sort((a, b) => a - b).join('、');
    questions.push(question(id, 6, 'sequence', '從小到大排列，哪個順序正確？', answer,
      placeAnswer([answer, [...values].sort((a, b) => b - a).join('、'), values.join('、')], answer, id), { kind: 'number-cards', values }, `正確順序是 ${answer}。`, ['排序'])); id += 1;
  }
  for (const [values, askMax] of [[[12, 19, 16], true], [[23, 28, 25], false], [[30, 17, 21], true]]) {
    const answer = askMax ? Math.max(...values) : Math.min(...values);
    questions.push(question(id, 6, 'compare', `哪一個數${askMax ? '最大' : '最小'}？`, answer,
      placeAnswer(values.map(String), String(answer), id), { kind: 'number-cards', values }, `${answer} ${askMax ? '最大' : '最小'}。`, ['比較'])); id += 1;
  }
  for (const values of [[12, 14, 16], [20, 22, 24], [24, 26, 28]]) {
    const answer = values[2] + 2;
    questions.push(question(id, 6, 'sequence', `${values.join('、')}，兩個一數，下一個是多少？`, answer,
      numericChoices(answer, 10, 30, id), { kind: 'number-line', values: [...values, '?'] }, `每次增加 2，下一個是 ${answer}。`, ['兩個一數'])); id += 1;
  }
  for (const values of [[10, 15, 20], [15, 20, 25], [5, 10, 15]]) {
    const answer = values[2] + 5;
    questions.push(question(id, 6, 'sequence', `${values.join('、')}，五個一數，下一個是多少？`, answer,
      numericChoices(answer, 10, 30, id), { kind: 'number-line', values: [...values, '?'] }, `每次增加 5，下一個是 ${answer}。`, ['五個一數'])); id += 1;
  }

  // 單元 7：圖片、橫式、生活情境、缺數與算式判斷。
  function addAddition(left, right, prompt, tag, asset) {
    const answer = left + right;
    questions.push(question(id, 7, 'addition', prompt, answer, numericChoices(answer, 0, 10, id),
      { kind: 'object-groups', asset: asset || ASSETS[id % ASSETS.length], groups: [{ count: left }, { count: right }], operator: '+' },
      `${left} 加 ${right} 等於 ${answer}。`, [tag])); id += 1;
  }
  for (const [left, right] of [[1, 2], [2, 2], [3, 1], [2, 4], [4, 3], [5, 2], [1, 8], [6, 4]]) addAddition(left, right, `看圖算一算：${left} 加 ${right}，合起來有幾個？`, '圖片加法');
  for (const [left, right] of [[0, 5], [1, 4], [2, 5], [3, 5], [4, 5], [5, 5]]) addAddition(left, right, `${left} + ${right} = ？`, '橫式加法');
  for (const [left, right, noun, asset] of [[2, 3, '蘋果', 'apple'], [4, 2, '小球', 'ball'], [3, 4, '鉛筆', 'pencil'], [5, 1, '禮物', 'gift'], [6, 3, '積木', 'blocks']]) addAddition(left, right, `原有 ${left} 個${noun}，又增加 ${right} 個，一共有幾個？`, '生活情境', asset);
  for (const [left, total] of [[1, 5], [2, 7], [3, 9], [4, 10], [5, 8]]) {
    const answer = total - left;
    questions.push(question(id, 7, 'number-bond', `${left} + ？ = ${total}，缺少的數是多少？`, answer,
      numericChoices(answer, 0, 10, id), { kind: 'number-bond', total, left, right: null, missing: 'right' }, `${left} 加 ${answer} 等於 ${total}。`, ['缺少加數'])); id += 1;
  }
  for (const [left, right] of [[1, 6], [2, 6], [3, 6], [4, 4], [5, 3], [7, 3]]) {
    const total = left + right;
    const answer = `${left} + ${right} = ${total}`;
    const otherTotals = total >= 9 ? [total - 1, total - 2] : [total - 1, total + 1];
    const values = [answer, ...otherTotals.map((value) => `${left} + ${right} = ${value}`)];
    questions.push(question(id, 7, 'number-choice', '哪一個算式正確？', answer,
      placeAnswer(values, answer, id), { kind: 'equation-card', left, right, operator: '+', total }, `${left} 加 ${right} 等於 ${total}。`, ['判斷算式'])); id += 1;
  }

  // 單元 8：圖片、橫式、生活情境、缺數與算式判斷。
  function addSubtraction(total, removed, prompt, tag, asset) {
    const answer = total - removed;
    questions.push(question(id, 8, 'subtraction', prompt, answer, numericChoices(answer, 0, 10, id),
      { kind: 'subtraction-group', asset: asset || ASSETS[id % ASSETS.length], total, removed }, `${total} 減 ${removed} 等於 ${answer}。`, [tag])); id += 1;
  }
  for (const [total, removed] of [[3, 1], [4, 2], [5, 1], [6, 3], [7, 2], [8, 4], [9, 3], [10, 5]]) addSubtraction(total, removed, `看圖算一算：${total} 個拿走 ${removed} 個，剩幾個？`, '圖片減法');
  for (const [total, removed] of [[5, 0], [6, 1], [7, 3], [8, 2], [9, 5], [10, 4]]) addSubtraction(total, removed, `${total} - ${removed} = ？`, '橫式減法');
  for (const [total, removed, noun, action, asset] of [[5, 2, '蘋果', '吃掉', 'apple'], [7, 3, '小狗', '離開', 'dog'], [8, 5, '鉛筆', '拿走', 'pencil'], [9, 4, '禮物', '送出', 'gift'], [10, 6, '積木', '用掉', 'blocks']]) addSubtraction(total, removed, `原有 ${total} 個${noun}，${action} ${removed} 個，還剩幾個？`, '生活情境', asset);
  for (const [total, answer] of [[5, 2], [6, 4], [7, 3], [9, 5], [10, 7]]) {
    const removed = total - answer;
    questions.push(question(id, 8, 'number-choice', `${total} - ？ = ${answer}，缺少的數是多少？`, removed,
      numericChoices(removed, 0, 10, id), { kind: 'subtraction-group', asset: ASSETS[id % ASSETS.length], total, removed }, `${total} 減 ${removed} 等於 ${answer}。`, ['缺少數字'])); id += 1;
  }
  for (const [total, removed] of [[6, 2], [7, 5], [8, 3], [9, 2], [10, 3], [10, 8]]) {
    const result = total - removed;
    const answer = `${total} - ${removed} = ${result}`;
    const values = [answer, `${total} - ${removed} = ${Math.max(0, result - 1)}`, `${total} - ${removed} = ${result + 1}`];
    questions.push(question(id, 8, 'number-choice', '哪一個算式正確？', answer,
      placeAnswer(values, answer, id), { kind: 'equation-card', left: total, right: removed, operator: '-', total: result }, `${total} 減 ${removed} 等於 ${result}。`, ['判斷算式'])); id += 1;
  }

  // 單元 9：指針、看時鐘、選時鐘與日常作息，全部只用整點。
  questions.push(question(id, 9, 'clock', '短短的指針叫什麼？', '時針', placeAnswer(['時針', '分針', '秒針'], '時針', id),
    { kind: 'clock-anatomy', highlight: 'hour', hour: 4, minute: 0 }, '短短的指針是時針。', ['時針'])); id += 1;
  questions.push(question(id, 9, 'clock', '長長的指針叫什麼？', '分針', placeAnswer(['時針', '分針', '秒針'], '分針', id),
    { kind: 'clock-anatomy', highlight: 'minute', hour: 8, minute: 0 }, '長長的指針是分針；整點時指向 12。', ['分針'])); id += 1;
  for (let hour = 1; hour <= 8; hour += 1, id += 1) {
    questions.push(question(id, 9, 'clock', '時鐘現在是幾點？', `${hour}點`,
      placeAnswer([`${hour}點`, `${hour % 12 + 1}點`, `${(hour + 10) % 12 + 1}點`], `${hour}點`, id),
      { kind: 'clock', hour, minute: 0 }, `分針指向 12、時針指向 ${hour}，所以是 ${hour} 點。`, ['看時鐘']));
  }
  for (const hour of [9, 10, 11]) {
    const hours = [hour, hour % 12 + 1, (hour + 10) % 12 + 1];
    questions.push(question(id, 9, 'clock', `哪一個時鐘是 ${hour} 點？`, 'A', placeAnswer(['A', 'B', 'C'], 'A', id),
      { kind: 'clock-options', hour, hours, minute: 0, labels: ['A', 'B', 'C'] }, `A 的分針指向 12、時針指向 ${hour}。`, ['選時鐘'])); id += 1;
  }
  for (const [hour, activity] of [[7, '起床'], [12, '吃午餐']]) {
    questions.push(question(id, 9, 'clock', `小朋友在 ${hour} 點${activity}，應該選哪個時間？`, `${hour}點`,
      placeAnswer([`${hour}點`, `${hour % 12 + 1}點`, `${(hour + 10) % 12 + 1}點`], `${hour}點`, id),
      { kind: 'clock', hour, minute: 0 }, `${activity}時間是 ${hour} 點。`, ['日常作息'])); id += 1;
  }

  return questions;
}

function renderModule(questions) {
  return `(function (root, factory) {\n  const api = factory();\n  if (typeof module === 'object' && module.exports) module.exports = api;\n  else root.MathAdventureQuestions = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this, function () {\n  'use strict';\n  const UNITS = Object.freeze(${JSON.stringify(UNITS, null, 2)});\n  const QUESTIONS = Object.freeze(${JSON.stringify(questions, null, 2)});\n\n  function validateQuestions(items) {\n    const errors = [];\n    if (!Array.isArray(items) || items.length !== 200) return ['題庫必須剛好 200 題'];\n    const expectedCounts = [25, 15, 20, 25, 15, 25, 30, 30, 15];\n    const seen = new Set();\n    const positions = [0, 0, 0];\n    const difficulties = { easy: 0, medium: 0, hard: 0 };\n    items.forEach((q, index) => {\n      const expectedId = String(index + 1).padStart(3, '0');\n      if (!q || q.id !== expectedId || seen.has(q.id)) errors.push(expectedId + ' 題號無效');\n      seen.add(q && q.id);\n      if (!Array.isArray(q.options) || q.options.length !== 3 || new Set(q.options).size !== 3) errors.push(expectedId + ' 選項必須三個且不同');\n      const answerIndex = q && Array.isArray(q.options) ? q.options.indexOf(q.correctAnswer) : -1;\n      if (answerIndex < 0 || q.options.lastIndexOf(q.correctAnswer) !== answerIndex) errors.push(expectedId + ' 必須只有一個正解');\n      else positions[answerIndex] += 1;\n      if (!q.prompt || !q.explanation || !q.visual) errors.push(expectedId + ' 缺少題幹、解析或視覺');\n      if (difficulties[q.difficulty] === undefined) errors.push(expectedId + ' 難度無效'); else difficulties[q.difficulty] += 1;\n      if (q.type === 'addition') { const [a, b] = q.prompt.match(/\\d+/g).map(Number); if (a + b !== Number(q.correctAnswer) || a + b > 10 || q.visual.groups[0].count !== a || q.visual.groups[1].count !== b) errors.push(expectedId + ' 加法資料錯誤'); }\n      if (q.type === 'subtraction') { const [a, b] = q.prompt.match(/\\d+/g).map(Number); if (a - b !== Number(q.correctAnswer) || Number(q.correctAnswer) < 0 || q.visual.total !== a || q.visual.removed !== b) errors.push(expectedId + ' 減法資料錯誤'); }\n      if (q.type === 'number-bond' && q.visual.left + Number(q.correctAnswer) !== q.visual.total) errors.push(expectedId + ' 分合資料錯誤');\n      if (q.type === 'clock' && (q.visual.minute !== 0 || q.visual.hour < 1 || q.visual.hour > 12)) errors.push(expectedId + ' 時鐘資料錯誤');\n      if (q.unitId === 6 && q.options.some((value) => Number(value) > 30)) errors.push(expectedId + ' 超過 30');\n    });\n    expectedCounts.forEach((count, index) => { if (items.filter((q) => q.unitId === index + 1).length !== count) errors.push('單元 ' + (index + 1) + ' 題數錯誤'); });\n    if (positions.join(',') !== '67,67,66') errors.push('答案位置必須為 67/67/66');\n    if (difficulties.easy !== 80 || difficulties.medium !== 80 || difficulties.hard !== 40) errors.push('難度必須為 80/80/40');\n    const signatures = items.map((q) => q.prompt + '|' + JSON.stringify(q.visual));\n    if (new Set(signatures).size !== signatures.length) errors.push('不得有完全重複題目');\n    return errors;\n  }\n\n  return { UNITS, QUESTIONS, validateQuestions };\n});\n`;
}

function main() {
  const questions = buildQuestions();
  const output = path.resolve(__dirname, '../js/questions.js');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, renderModule(questions), 'utf8');
  process.stdout.write(`generated ${questions.length} questions: ${output}\n`);
}

if (require.main === module) main();

module.exports = { UNITS, buildQuestions, renderModule };
