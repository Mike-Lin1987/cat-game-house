'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const GAMES = [
  { id: 'cat-grid', css: 'styles.css', selector: '.game-board' },
  { id: 'cat-color-connect', css: 'games/cat-color-connect/styles.css', selector: '.connect-board' },
  { id: 'cat-milk-pipes', css: 'games/cat-milk-pipes/css/app.css', selector: '.pipe-board' },
  { id: 'cat-storage-master', css: 'games/cat-storage-master/css/app.css', selector: '.board' },
  { id: 'cat-triple-match', css: 'games/cat-triple-match/css/app.css', selector: '.tile-board' },
  { id: 'cat-courier', css: 'games/cat-courier/css/app.css', selector: '.courier-map' },
  { id: 'cat-word-solitaire', css: 'games/cat-word-solitaire/css/app.css', selector: '.game-table' },
];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('每款遊戲只在互動棋盤關閉雙擊放大與雙指縮放', () => {
  for (const game of GAMES) {
    const css = read(game.css);
    const rule = new RegExp(`${escapeRegExp(game.selector)}\\s*\\{[^}]*touch-action:\\s*none`, 's');
    assert.match(css, rule, `${game.id} 的互動棋盤必須設定 touch-action: none`);

    const html = read(`games/${game.id}/index.html`);
    assert.doesNotMatch(html, /user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i,
      `${game.id} 不得用 viewport 全頁停用縮放`);
  }
});
