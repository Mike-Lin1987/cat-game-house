'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Icons = require('../js/icons.js');

test('配送物品、地形與工具都有本機 GPT WebP 圖示', () => {
  const required = [
    'courier', 'milk', 'dried-fish', 'parcel', 'cat-food', 'yarn', 'mouse',
    'cat-grass', 'letter', 'flowers', 'paw-cookie', 'tree', 'crate', 'barrier',
    'fence', 'water', 'bridge', 'hint', 'eraser', 'restart', 'depart', 'settings',
  ];
  for (const name of required) {
    const markup = Icons.get(name);
    assert.match(markup, /^<img /, name);
    assert.match(markup, new RegExp(`src="\\./assets/icons/${name}\\.webp"`), name);
    assert.match(markup, /alt="[^"]+"/, name);
    assert.doesNotMatch(markup, /<script|https?:|on\w+=/i, name);
    assert.ok(fs.existsSync(path.resolve(__dirname, `../assets/icons/${name}.webp`)), name);
  }
  assert.equal(new Set(required.map((name) => Icons.get(name))).size, required.length);
});

test('十種配送物品提供穩定中文標籤', () => {
  const labels = [
    Icons.getLabel('milk'), Icons.getLabel('dried-fish'), Icons.getLabel('parcel'),
    Icons.getLabel('cat-food'), Icons.getLabel('yarn'), Icons.getLabel('mouse'),
    Icons.getLabel('cat-grass'), Icons.getLabel('letter'), Icons.getLabel('flowers'),
    Icons.getLabel('paw-cookie'),
  ];
  assert.equal(new Set(labels).size, 10);
  assert.ok(labels.every(Boolean));
});

test('快遞員以灰貓、琥珀眼與深藍橘紋安全帽形成一致識別', () => {
  const courier = Icons.get('courier');
  const cover = fs.readFileSync(
    path.resolve(__dirname, '../../../assets/game-covers/cat-courier.svg'),
    'utf8',
  );
  const tutorialGenerator = fs.readFileSync(
    path.resolve(__dirname, '../../../scripts/tutorial-videos/generator.js'),
    'utf8',
  );

  assert.match(Icons.getLabel('courier'), /灰貓/);
  assert.match(Icons.getLabel('courier'), /安全帽/);
  assert.match(courier, /assets\/icons\/courier\.webp/);
  assert.ok(fs.statSync(path.resolve(__dirname, '../assets/icons/courier.webp')).size > 1000);
  assert.match(cover, /深藍橘紋安全帽/);
  assert.match(cover, /#17324d/i);
  assert.match(cover, /#f47a1f/i);
  assert.match(tutorialGenerator, /function drawHelmetCourier/);
});
