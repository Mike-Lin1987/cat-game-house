'use strict';

const path = require('node:path');
const { validateProjectGameIcons } = require('./game-icon-contract.js');

const root = path.resolve(__dirname, '..');
const errors = validateProjectGameIcons(root);

if (errors.length > 0) {
  process.stderr.write(`${errors.join('\n')}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write('遊戲圖示驗證通過：manifest、提示詞、透明 WebP 與 QA 雜湊皆一致。\n');
}
