'use strict';

const Questions = require('../js/questions.js');

const errors = Questions.validateQuestions(Questions.QUESTIONS);
if (errors.length > 0) {
  process.stderr.write(`${errors.join('\n')}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write('一年級數學冒險題庫驗證通過：200 題、9 單元、答案位置 67/67/66、難度 80/80/40。\n');
}

