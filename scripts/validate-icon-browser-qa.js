#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const qaPath = path.join(__dirname, '..', 'assets', 'game-icons', 'browser-qa.json');
const qa = JSON.parse(fs.readFileSync(qaPath, 'utf8'));
const errors = [];
const games = new Set((qa.results || []).map((result) => result.game));
const widths = new Set((qa.results || []).map((result) => result.viewport.split('x')[0]));
const origins = new Set((qa.results || []).map((result) => result.origin));

if (games.size !== 6) errors.push(`responsive QA 遊戲數應為 6，實際 ${games.size}`);
if (widths.size !== 2 || !widths.has('320') || !widths.has('390')) {
  errors.push('responsive QA 必須包含 320px 與 390px');
}
if (origins.size !== 3 || ![...origins].some((origin) => origin.startsWith('file:'))) {
  errors.push('responsive QA 必須包含 source、build 與 file 三種載入方式');
}
if ((qa.results || []).length !== 102) errors.push('responsive QA 應有 102 筆畫面紀錄');
if ((qa.offlineResults || []).length !== 12) errors.push('offline QA 應有 12 筆斷網重載紀錄');
if ((qa.browserErrors || []).length > 0) errors.push('browser QA 有主控台例外');

for (const result of qa.results || []) {
  if (!result.interactionFound || !result.appRootPresent || result.loadedImageCount === 0
      || result.horizontalOverflow || result.brokenImages.length > 0 || !result.reducedMotion
      || (result.screen === 'game' && result.boardTouchAction !== 'none')) {
    errors.push(`${result.origin} ${result.viewport} ${result.game}/${result.screen} 不合格`);
  }
}
for (const result of qa.offlineResults || []) {
  if (!result.appRootPresent || result.loadedImageCount === 0 || result.horizontalOverflow
      || result.brokenImages.length > 0 || !result.currentUrl.includes(`/games/${result.game}/`)) {
    errors.push(`${result.origin} ${result.game} 離線重載未顯示遊戲內容`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Browser QA evidence passed: 102 responsive interactions and 12 offline game reloads.');
}
