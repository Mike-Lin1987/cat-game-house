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
    prompt, instruction: '選出正確答案', visual: { ...visual, variant: id }, options, correctAnswer: String(correctAnswer),
    explanation, tags,
  };
}

function buildQuestions() {
  const questions = [];
  let id = 1;

  // 單元 1：數數、0、順序與多少。
  for (let index = 0; index < 25; index += 1, id += 1) {
    const asset = ASSETS[index % ASSETS.length];
    if (index < 12) {
      const count = index % 11;
      questions.push(question(id, 1, 'count', `圖中有幾個${asset === 'apple' ? '蘋果' : '物品'}？`, count,
        numericChoices(count, 0, 10, id), { kind: 'object-groups', asset, groups: [{ count }] },
        `一個一個數，共有 ${count} 個。`, ['數數']));
    } else if (index < 18) {
      const start = (index - 12) % 8;
      const answer = start + 1;
      questions.push(question(id, 1, 'sequence', `${start} 的下一個數是多少？`, answer,
        numericChoices(answer, 0, 10, id), { kind: 'number-line', values: [start, '?', start + 2] },
        `數字依序增加 1，所以答案是 ${answer}。`, ['順序']));
    } else {
      const left = (index * 3) % 9 + 1;
      const right = index % 2 === 0 ? Math.max(0, left - 2) : Math.min(10, left + 1);
      const askMore = index % 3 !== 0;
      const answer = askMore ? Math.max(left, right) : Math.min(left, right);
      questions.push(question(id, 1, 'compare', `哪一組${askMore ? '比較多' : '比較少'}？`, answer,
        numericChoices(answer, 0, 10, id), { kind: 'compare-groups', asset, left, right },
        `${left} 和 ${right} 比一比，${answer} ${askMore ? '比較多' : '比較少'}。`, ['多少']));
    }
  }

  // 單元 2：以相同起點的精準長度條比較。
  for (let index = 0; index < 15; index += 1, id += 1) {
    const lengths = [70 + (index % 4) * 10, 120 + (index % 3) * 10, 90 + (index % 5) * 8];
    const labels = ['A', 'B', 'C'];
    const askLongest = index % 2 === 0;
    const target = askLongest ? Math.max(...lengths) : Math.min(...lengths);
    const answer = labels[lengths.indexOf(target)];
    questions.push(question(id, 2, 'compare', `哪一支${askLongest ? '最長' : '最短'}？`, answer,
      placeAnswer(labels, answer, id), { kind: 'length-bars', items: labels.map((label, itemIndex) => ({ id: label, length: lengths[itemIndex] })) },
      `三支都從同一邊開始，${answer} ${askLongest ? '伸得最遠' : '最早結束'}。`, ['長短']));
  }

  // 單元 3：左右位置與多少。
  for (let index = 0; index < 20; index += 1, id += 1) {
    if (index < 12) {
      const total = 5 + (index % 4);
      const fromRight = index % 2 === 1;
      const position = 1 + (index * 2) % total;
      const answer = fromRight ? total - position + 1 : position;
      questions.push(question(id, 3, 'position', `標記的物品從${fromRight ? '右邊' : '左邊'}數是第幾個？`, answer,
        numericChoices(answer, 1, total, id), { kind: 'position-row', asset: ASSETS[index % ASSETS.length], count: total, markedIndex: position - 1, direction: fromRight ? 'right' : 'left' },
        `從${fromRight ? '右' : '左'}邊開始數，標記的是第 ${answer} 個。`, ['位置']));
    } else {
      const counts = [2 + index % 4, 4 + index % 3, 1 + index % 5];
      const labels = ['A', 'B', 'C'];
      const askMost = index % 2 === 0;
      const target = askMost ? Math.max(...counts) : Math.min(...counts);
      const answer = labels[counts.indexOf(target)];
      questions.push(question(id, 3, 'compare', `哪一組${askMost ? '最多' : '最少'}？`, answer,
        placeAnswer(labels, answer, id), { kind: 'labeled-groups', asset: ASSETS[index % ASSETS.length], counts, labels },
        `數一數三組物品，${answer} 組${askMost ? '最多' : '最少'}。`, ['多少']));
    }
  }

  // 單元 4：2～10 的分解與合成。
  for (let index = 0; index < 25; index += 1, id += 1) {
    const total = 2 + (index % 9);
    const part = index % total;
    const answer = total - part;
    questions.push(question(id, 4, 'number-bond', `${total} 可以分成 ${part} 和多少？`, answer,
      numericChoices(answer, 0, 10, id), { kind: 'number-bond', total, left: part, right: null },
      `${part} 和 ${answer} 合起來是 ${total}。`, ['分與合']));
  }

  // 單元 5：生活化形狀辨認。
  const shapeKinds = ['box', 'can', 'sphere'];
  const shapeNames = { box: '方盒', can: '圓罐', sphere: '球' };
  for (let index = 0; index < 15; index += 1, id += 1) {
    const kind = shapeKinds[index % 3];
    const scenario = index % 5;
    let prompt = `圖中物品最像哪一種形狀？`;
    let answer = shapeNames[kind];
    if (scenario === 3) { prompt = '哪一種最容易滾動？'; answer = '球'; }
    if (scenario === 4) { prompt = '哪一種最適合穩穩堆高？'; answer = '方盒'; }
    questions.push(question(id, 5, 'shape', prompt, answer,
      placeAnswer(['方盒', '圓罐', '球'], answer, id), { kind: 'shape', shape: scenario < 3 ? kind : 'all' },
      answer === '球' ? '球的表面圓圓的，容易往各方向滾動。' : answer === '方盒' ? '方盒有平平的面，可以穩穩堆疊。' : '圓罐上下平平、旁邊是圓弧形。', ['形狀']));
  }

  // 單元 6：11～30 的讀數與順序。
  for (let index = 0; index < 25; index += 1, id += 1) {
    const base = 11 + index % 20;
    const variant = index % 5;
    if (variant === 0 || variant === 1) {
      const delta = variant === 0 ? 1 : -1;
      const answer = base + delta;
      questions.push(question(id, 6, 'sequence', `${base} 的${delta > 0 ? '後一個' : '前一個'}數是多少？`, answer,
        numericChoices(answer, 10, 30, id), { kind: 'number-line', values: delta > 0 ? [base, '?'] : ['?', base] },
        `相鄰的數相差 1，答案是 ${answer}。`, ['30以內']));
    } else if (variant === 2) {
      const answer = Math.min(30, base + 2);
      questions.push(question(id, 6, 'number-choice', `${base}、${base + 1}、？`, answer,
        numericChoices(answer, 10, 30, id), { kind: 'number-line', values: [base, base + 1, '?'] },
        `每次增加 1，所以接著是 ${answer}。`, ['順序']));
    } else {
      const values = [...new Set([base, Math.min(30, base + 3), Math.max(11, base - 2)])];
      for (let candidate = 11; values.length < 3 && candidate <= 30; candidate += 1) {
        if (!values.includes(candidate)) values.push(candidate);
      }
      const askMax = variant === 3;
      const answer = askMax ? Math.max(...values) : Math.min(...values);
      questions.push(question(id, 6, 'compare', `哪一個數${askMax ? '最大' : '最小'}？`, answer,
        placeAnswer(values.map(String), String(answer), id), { kind: 'number-cards', values },
        `${values.join('、')} 中，${answer} ${askMax ? '最大' : '最小'}。`, ['比較']));
    }
  }

  // 單元 7：10 以內加法。
  for (let index = 0; index < 30; index += 1, id += 1) {
    const left = index % 6;
    const right = (index * 2 + 1) % (11 - left);
    const answer = left + right;
    questions.push(question(id, 7, 'addition', `${left} + ${right} = ？`, answer,
      numericChoices(answer, 0, 10, id), { kind: 'object-groups', asset: ASSETS[index % ASSETS.length], groups: [{ count: left }, { count: right }], operator: '+' },
      `${left} 個和 ${right} 個合起來，共有 ${answer} 個。`, ['加法']));
  }

  // 單元 8：10 以內減法。
  for (let index = 0; index < 30; index += 1, id += 1) {
    const total = 1 + index % 10;
    const removed = (index * 3) % (total + 1);
    const answer = total - removed;
    questions.push(question(id, 8, 'subtraction', `${total} - ${removed} = ？`, answer,
      numericChoices(answer, 0, 10, id), { kind: 'subtraction-group', asset: ASSETS[index % ASSETS.length], total, removed },
      `${total} 個拿走 ${removed} 個，還剩下 ${answer} 個。`, ['減法']));
  }

  // 單元 9：只使用整點。
  for (let index = 0; index < 15; index += 1, id += 1) {
    const hour = index % 12 + 1;
    questions.push(question(id, 9, 'clock', '時鐘現在是幾點？', `${hour}點`,
      placeAnswer([`${hour}點`, `${hour % 12 + 1}點`, `${(hour + 10) % 12 + 1}點`], `${hour}點`, id),
      { kind: 'clock', hour, minute: 0 }, `分針指向 12、時針指向 ${hour}，所以是 ${hour} 點。`, ['整點']));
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
