'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Questions = require('../js/questions.js');
const QuestionBankValidator = require('../scripts/validate-question-bank.js');

test('題庫產生器驗證忽略跨平台換行但仍偵測內容差異', () => {
  const lfSource = 'const question = 1;\nconst answer = 2;\n';
  const crlfSource = lfSource.replace(/\n/g, '\r\n');
  assert.equal(QuestionBankValidator.sourcesMatch(lfSource, crlfSource), true);
  assert.equal(QuestionBankValidator.sourcesMatch(lfSource, crlfSource.replace('answer = 2', 'answer = 3')), false);
});

test('固定題庫完整提供 001～200 共 200 題', () => {
  assert.equal(Questions.QUESTIONS.length, 200);
  assert.deepEqual(
    Questions.QUESTIONS.map((question) => question.id),
    Array.from({ length: 200 }, (_, index) => String(index + 1).padStart(3, '0')),
  );
});

test('九單元題數、難度與三選一答案位置符合教材規格', () => {
  assert.deepEqual(
    Questions.UNITS.map((unit) => Questions.QUESTIONS.filter((question) => question.unitId === unit.id).length),
    [25, 15, 20, 25, 15, 25, 30, 30, 15],
  );
  assert.deepEqual(
    Questions.QUESTIONS.reduce((counts, question) => ({ ...counts, [question.difficulty]: counts[question.difficulty] + 1 }), { easy: 0, medium: 0, hard: 0 }),
    { easy: 80, medium: 80, hard: 40 },
  );
  assert.deepEqual(
    Questions.QUESTIONS.reduce((counts, question) => { counts[question.options.indexOf(question.correctAnswer)] += 1; return counts; }, [0, 0, 0]),
    [67, 67, 66],
  );
  assert.equal(Questions.validateQuestions(Questions.QUESTIONS).length, 0);
});

test('加減法、分與合及整點視覺資料可獨立驗算', () => {
  for (const question of Questions.QUESTIONS) {
    assert.equal(question.options.length, 3);
    assert.equal(new Set(question.options).size, 3);
    if (question.type === 'addition') {
      const [left, right] = question.prompt.match(/\d+/g).map(Number);
      assert.equal(left + right, Number(question.correctAnswer));
      assert.ok(left + right <= 10);
      assert.deepEqual(question.visual.groups.map((group) => group.count), [left, right]);
    }
    if (question.type === 'subtraction') {
      const [total, removed] = question.prompt.match(/\d+/g).map(Number);
      assert.equal(total - removed, Number(question.correctAnswer));
      assert.ok(Number(question.correctAnswer) >= 0);
    }
    if (question.type === 'number-bond') {
      assert.equal(question.visual.left + Number(question.correctAnswer), question.visual.total);
    }
    if (question.type === 'clock') assert.equal(question.visual.minute, 0);
  }
});

test('九個單元涵蓋規格指定的主要題型且所有視覺題只有一個答案', () => {
  const requiredTags = {
    1: ['數數', '認識0', '指定數量', '順序', '多少', '一樣多'],
    2: ['長短', '高矮', '厚薄', '排序', '相同起點'],
    3: ['左邊', '右邊', '前後', '中間', '多少', '一樣多', '排序'],
    4: ['分解', '合成'],
    5: ['辨認', '滾動', '堆疊', '分類', '不同類型'],
    6: ['認讀', '缺數', '前後', '排序', '比較', '兩個一數', '五個一數'],
    7: ['圖片加法', '橫式加法', '生活情境', '缺少加數', '判斷算式'],
    8: ['圖片減法', '橫式減法', '生活情境', '缺少數字', '判斷算式'],
    9: ['時針', '分針', '看時鐘', '選時鐘', '日常作息'],
  };
  for (const [unitId, tags] of Object.entries(requiredTags)) {
    const actual = new Set(Questions.QUESTIONS.filter((question) => question.unitId === Number(unitId)).flatMap((question) => question.tags));
    for (const tag of tags) assert.equal(actual.has(tag), true, `單元 ${unitId} 缺少 ${tag}`);
  }
  assert.equal(Questions.QUESTIONS.every((question) => question.options.filter((option) => option === question.correctAnswer).length === 1), true);
});

test('生活情境文字與 GPT Image 物件一致，長度比較使用共同起點', () => {
  const assetByNoun = { 蘋果: 'apple', 小球: 'ball', 鉛筆: 'pencil', 禮物: 'gift', 積木: 'blocks', 小狗: 'dog' };
  const contexts = Questions.QUESTIONS.filter((question) => question.tags.includes('生活情境'));
  for (const question of contexts) {
    const noun = Object.keys(assetByNoun).find((label) => question.prompt.includes(label));
    assert.notEqual(noun, undefined, `${question.id} 缺少具體物件名稱`);
    assert.equal(question.visual.asset, assetByNoun[noun], `${question.id} 圖文不一致`);
  }
  const lengthQuestions = Questions.QUESTIONS.filter((question) => question.unitId === 2 && question.visual.measure === 'length');
  assert.ok(lengthQuestions.length > 0);
  assert.equal(lengthQuestions.every((question) => question.visual.sameStart === true), true);
});
