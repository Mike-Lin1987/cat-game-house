'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Questions = require('../js/questions.js');
const Generator = require('./generate-question-bank.js');

function normalizeLineEndings(source) {
  return source.replace(/\r\n?/g, '\n');
}

function sourcesMatch(left, right) {
  return normalizeLineEndings(left) === normalizeLineEndings(right);
}

function main() {
  const errors = Questions.validateQuestions(Questions.QUESTIONS);
  const generatedSource = Generator.renderModule(Generator.buildQuestions());
  const savedSource = fs.readFileSync(path.resolve(__dirname, '../js/questions.js'), 'utf8');
  if (!sourcesMatch(generatedSource, savedSource)) errors.push('固定題庫與 seeded generator 輸出不一致，請重新產生題庫');
  if (errors.length > 0) {
    process.stderr.write(`${errors.join('\n')}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write('一年級數學冒險題庫驗證通過：200 題、9 單元、答案位置 67/67/66、難度 80/80/40。\n');
  }
}

if (require.main === module) main();

module.exports = { normalizeLineEndings, sourcesMatch };
