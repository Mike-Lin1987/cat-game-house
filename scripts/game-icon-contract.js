'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const MANIFEST_PATH = path.join('assets', 'game-icons', 'manifest.json');
const PROMPTS_PATH = path.join('assets', 'game-icons', 'prompts.json');
const QA_PATH = path.join('assets', 'game-icons', 'qa.json');
const VALID_ROLES = new Set(['mascot', 'gameplay', 'ui', 'decoration']);

function loadJson(root, relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8'));
}

function loadGameIconManifest(root) {
  return loadJson(root, MANIFEST_PATH);
}

function isSafeProjectPath(value) {
  if (typeof value !== 'string' || value === '' || value.includes('\\')) {
    return false;
  }
  if (path.posix.isAbsolute(value) || /^(?:https?:)?\/\//i.test(value)) {
    return false;
  }
  const segments = value.split('/');
  return segments.every((segment) => segment !== '' && segment !== '.' && segment !== '..');
}

function validateGameIconManifest(manifest) {
  const errors = [];
  if (!manifest || typeof manifest !== 'object' || manifest.schemaVersion !== 1) {
    return ['圖示 manifest schemaVersion 必須是 1'];
  }
  if (!manifest.style || manifest.style.id !== 'soft-3d-clay-family') {
    errors.push('圖示 manifest 缺少核准的 soft-3d-clay-family 風格');
  }
  if (!Array.isArray(manifest.games)) {
    errors.push('圖示 manifest games 必須是陣列');
    return errors;
  }

  const gameIds = new Set();
  for (const game of manifest.games) {
    if (!game || typeof game !== 'object' || !/^[a-z0-9-]+$/.test(game.id || '')) {
      errors.push('遊戲圖示清單缺少有效 game ID');
      continue;
    }
    if (gameIds.has(game.id)) {
      errors.push(`重複遊戲 ID：${game.id}`);
    }
    gameIds.add(game.id);
    if (typeof game.label !== 'string' || game.label.trim() === '') {
      errors.push(`${game.id} 缺少中文標籤`);
    }
    if (!Array.isArray(game.icons) || game.icons.length === 0) {
      errors.push(`${game.id} 缺少 icons`);
      continue;
    }

    const iconIds = new Set();
    for (const icon of game.icons) {
      const label = `${game.id}/${icon?.id || 'unknown'}`;
      if (!icon || typeof icon !== 'object' || !/^[a-z0-9-]+$/.test(icon.id || '')) {
        errors.push(`${game.id} 包含無效圖示 ID`);
        continue;
      }
      if (iconIds.has(icon.id)) {
        errors.push(`${game.id} 有重複圖示 ID：${icon.id}`);
      }
      iconIds.add(icon.id);
      if (typeof icon.label !== 'string' || icon.label.trim() === '') {
        errors.push(`${label} 缺少中文標籤`);
      }
      if (!VALID_ROLES.has(icon.role)) {
        errors.push(`${label} 的 role 無效`);
      }
      if (![256, 512].includes(icon.width) || icon.height !== icon.width) {
        errors.push(`${label} 尺寸必須是 256×256 或 512×512`);
      }
      if (!isSafeProjectPath(icon.path)) {
        errors.push(`${label} 使用不安全路徑：${icon.path}`);
      } else if (!icon.path.endsWith('.webp')) {
        errors.push(`${label} 必須使用 WebP`);
      }
      if (typeof icon.promptId !== 'string' || icon.promptId.trim() === '') {
        errors.push(`${label} 缺少 promptId`);
      }
    }
  }
  return errors;
}

function readWebpInfo(buffer) {
  if (buffer.length < 25 || buffer.toString('ascii', 0, 4) !== 'RIFF'
      || buffer.toString('ascii', 8, 12) !== 'WEBP') {
    return null;
  }
  const chunk = buffer.toString('ascii', 12, 16);
  if (chunk === 'VP8L' && buffer[20] === 0x2f) {
    const width = 1 + buffer[21] + ((buffer[22] & 0x3f) << 8);
    const height = 1 + ((buffer[22] & 0xc0) >> 6)
      + (buffer[23] << 2) + ((buffer[24] & 0x0f) << 10);
    return { width, height, supportsAlpha: true };
  }
  if (chunk === 'VP8X' && buffer.length >= 30) {
    const width = 1 + buffer.readUIntLE(24, 3);
    const height = 1 + buffer.readUIntLE(27, 3);
    return { width, height, supportsAlpha: Boolean(buffer[20] & 0x10) };
  }
  return null;
}

function validateProjectGameIcons(root) {
  let manifest;
  let prompts;
  let qa;
  try {
    manifest = loadGameIconManifest(root);
    prompts = loadJson(root, PROMPTS_PATH);
    qa = loadJson(root, QA_PATH);
  } catch (error) {
    return [`無法載入遊戲圖示契約：${error.message}`];
  }

  const errors = validateGameIconManifest(manifest);
  const promptIds = new Set((prompts.prompts || []).map((prompt) => prompt.id));
  const qaByKey = new Map(
    (qa.records || []).map((record) => [`${record.gameId}/${record.iconId}`, record]),
  );

  for (const game of manifest.games) {
    for (const icon of game.icons) {
      const key = `${game.id}/${icon.id}`;
      if (!promptIds.has(icon.promptId)) {
        errors.push(`${key} 找不到提示詞 ${icon.promptId}`);
      }
      if (!isSafeProjectPath(icon.path)) {
        continue;
      }
      const absolutePath = path.resolve(root, icon.path);
      if (!absolutePath.startsWith(`${path.resolve(root)}${path.sep}`)) {
        errors.push(`${key} 指向專案外`);
        continue;
      }
      if (!fs.existsSync(absolutePath)) {
        errors.push(`${key} 缺少檔案：${icon.path}`);
        continue;
      }

      const raw = fs.readFileSync(absolutePath);
      const webp = readWebpInfo(raw);
      if (!webp) {
        errors.push(`${key} 不是有效的 WebP`);
      } else {
        if (webp.width !== icon.width || webp.height !== icon.height) {
          errors.push(`${key} WebP 尺寸不符`);
        }
        if (!webp.supportsAlpha) {
          errors.push(`${key} WebP 不支援透明通道`);
        }
      }

      const record = qaByKey.get(key);
      if (!record) {
        errors.push(`${key} 缺少 QA 記錄`);
        continue;
      }
      const sha256 = crypto.createHash('sha256').update(raw).digest('hex');
      if (record.sha256 !== sha256) {
        errors.push(`${key} 檔案雜湊與 QA 記錄不符`);
      }
      if (record.width !== icon.width || record.height !== icon.height) {
        errors.push(`${key} QA 尺寸不符`);
      }
      if (record.alphaMin !== 0 || record.alphaMax !== 255
          || !Array.isArray(record.transparentCorners)
          || record.transparentCorners.some((value) => value !== 0)) {
        errors.push(`${key} 透明通道或角落不合格`);
      }
      if (!(record.coverage > 0.1 && record.coverage < 0.9)) {
        errors.push(`${key} 主體覆蓋率不合理`);
      }
      if (record.keyFringePixels !== 0) {
        errors.push(`${key} 殘留去背色`);
      }
    }
  }
  return errors;
}

module.exports = {
  isSafeProjectPath,
  loadGameIconManifest,
  readWebpInfo,
  validateGameIconManifest,
  validateProjectGameIcons,
};
