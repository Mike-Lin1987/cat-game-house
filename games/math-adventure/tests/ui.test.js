'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

test('完整介面提供首頁、四模式、紀錄、語音與鍵盤操作契約', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
  assert.match(html, /一年級數學冒險/);
  for (const action of ['start-adventure', 'show-units', 'start-wrong', 'start-quick', 'show-progress']) assert.match(app, new RegExp(action));
  assert.match(app, /keydown/);
  assert.match(app, /confirm-clear/);
  assert.match(html, /speech\.js/);
  assert.match(app, /unit-milestone/);
  assert.match(app, /advanceReady/);
  assert.match(app, /saveProgress[\s\S]*unable-to-save/);
});

test('視覺 renderer 以結構化資料繪製數量、長度、分合、形狀與整點時鐘', () => {
  const Visual = require('../js/visual.js');
  const kinds = ['object-groups', 'length-bars', 'number-bond', 'shape', 'clock'];
  for (const kind of kinds) assert.equal(typeof Visual.renderers[kind], 'function');
  const clock = Visual.render({ kind: 'clock', hour: 5, minute: 0 });
  assert.match(clock, /<svg/);
  assert.match(clock, /rotate\(150 100 100\)/);
  const lengths = Visual.render({ kind: 'measurement-bars', measure: 'length', sameStart: true, items: [{ id: 'A', value: 80 }, { id: 'B', value: 120 }, { id: 'C', value: 100 }] });
  assert.match(lengths, /measurement-bars--same-start/);
  assert.match(lengths, /共同起點/);
});
