'use strict';

const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
const read = (filename) => fs.readFileSync(path.join(root, filename), 'utf8');

test('file runtime 使用本機傳統 script 且不依賴網路', () => {
  const html = read('index.html');
  const runtime = [html, read('js/app.js'), read('js/core.js'), read('js/storage.js'), read('js/renderer.js'), read('js/speech.js')].join('\n');
  assert.doesNotMatch(runtime, /type=["']module|(?:^|\s)(?:import|export)\s|fetch\s*\(|serviceWorker|https?:\/\//m);
  assert.match(html, /href="\.\.\/\.\.\/manifest\.webmanifest"/);
  assert.match(html, /data-service-worker="\.\.\/\.\.\/service-worker\.js"/);
  assert.match(html, /aria-live="polite"/);
  assert.doesNotMatch(html, /js\/illustrations\.js/);
});

test('首頁、學習、挑戰、圖鑑、里程碑與完成畫面都有公開 UI contract', () => {
  const renderer = read('js/renderer.js');
  for (const phrase of [
    'ABC 發音小冒險', 'ABC Sound Adventure', '開始學習', '字母圖鑑', '清除所有進度',
    '聽字母', '聽單字', '開始挑戰', '找出正確的字母', '聽一聽', '再聽一次，試試看！',
    '答對了！', '下一個字母', '先在隨機挑戰中完成這個字母吧！', '恭喜完成 ABC 發音小冒險！',
    '自由複習', '再玩一次', '回到首頁',
  ]) assert.match(renderer, new RegExp(phrase));
  assert.match(renderer, /role="dialog"/);
  assert.match(renderer, /data-action="sound"/);
  assert.match(renderer, /class="round-status">本輪/);
});

test('語音、鍵盤、答題鎖定與注音遊戲一致風格契約存在', () => {
  const app = read('js/app.js');
  const speech = read('js/speech.js');
  const css = read('css/app.css');
  assert.match(app, /answerLocked/);
  assert.match(app, /event\.key === '1'/);
  assert.match(app, /event\.key === '2'/);
  assert.match(app, /event\.code === 'Space'/);
  assert.match(app, /event\.key === 'Enter'/);
  assert.match(app, /event\.key === 'Escape'/);
  assert.match(app, /closest\('button, a, input, select, textarea'/);
  assert.match(app, /if \(!storage\.clearProgress\(persistentStorage\)\)/);
  assert.match(app, /window\.scrollTo\(0, 0\)/);
  assert.match(speech, /voiceschanged/);
  assert.match(speech, /en-US/);
  assert.match(speech, /\.cancel\(\)/);
  assert.match(css, /--cream:\s*#fff8ec/);
  assert.match(css, /--coral:\s*#f4776f/);
  assert.match(css, /min-height:\s*90px/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /overflow-x:\s*hidden/);
  assert.match(css, /\.back-link[^}]*min-height:\s*48px/s);
});

test('26 張題目圖為本機 GPT WebP，圖鑑提供三種語音複習', () => {
  const renderer = require('../js/renderer.js');
  const levels = require('../js/levels.js');
  assert.equal(new Set(levels.map((level) => level.image.value)).size, 26);
  for (const level of levels) {
    const imagePath = path.join(root, level.image.value.replace(/^\.\//, ''));
    assert.equal(fs.existsSync(imagePath), true, imagePath);
    assert.equal(fs.statSync(imagePath).size > 1_000, true, imagePath);
  }
  const collection = renderer.collectionMarkup(levels, {
    completedLetters: ['A'], soundEnabled: true,
  });
  assert.equal((collection.match(/data-review-kind=/g) || []).length, 3);
  assert.match(collection, /data-review-kind="letter"/);
  assert.match(collection, /data-review-kind="word"/);
  assert.match(collection, /data-review-kind="sentence"/);
});
