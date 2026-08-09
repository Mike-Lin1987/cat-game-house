'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const ASSETS = [
  'assets/backgrounds/classroom.webp',
  'assets/mascot/bunny-idle.webp', 'assets/mascot/bunny-happy.webp', 'assets/mascot/bunny-encourage.webp',
  'assets/icons/star.webp',
  ...['apple', 'pencil', 'ball', 'cat', 'dog', 'blocks', 'gift', 'can', 'sphere'].map((name) => `assets/objects/${name}.webp`),
  'assets/rewards/unit-badge.webp', 'assets/rewards/trophy.webp',
];

test('GPT Image 原創角色、背景、物件與獎勵都為不同的本機 WebP', () => {
  const hashes = ASSETS.map((relative) => {
    const data = fs.readFileSync(path.join(ROOT, relative));
    assert.equal(data.subarray(0, 4).toString('ascii'), 'RIFF', relative);
    assert.equal(data.subarray(8, 12).toString('ascii'), 'WEBP', relative);
    assert.ok(data.length > 15_000, relative);
    return crypto.createHash('sha256').update(data).digest('hex');
  });
  assert.equal(new Set(hashes).size, ASSETS.length);
});

test('提示詞文件記錄 17 張最終資產與精確數量圖像原則', () => {
  const prompts = fs.readFileSync(path.resolve(ROOT, '../../docs/gpt-image-prompts.md'), 'utf8');
  assert.match(prompts, /17\. `math-adventure\.webp`/);
  assert.match(prompts, /精確數量題只重複上述單一物件圖/);
  assert.match(prompts, /內建 GPT Image/);
});

