'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { pathToFileURL } = require('node:url');

function loadPlaywright() {
  try {
    return require('playwright');
  } catch (_error) {
    const candidates = [
      process.env.PLAYWRIGHT_NODE_MODULES,
      path.join(
        process.env.USERPROFILE || '',
        '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules',
      ),
    ].filter(Boolean);
    for (const modulesPath of candidates) {
      const packageFile = path.join(modulesPath, 'playwright', 'package.json');
      if (fs.existsSync(packageFile)) return createRequire(packageFile)('playwright');
    }
    throw new Error('找不到 Playwright，無法重新產生教學影片。');
  }
}

const targets = Object.freeze({
  'cat-zhuyin-treasure': 'games/cat-zhuyin-treasure/tutorial.webm',
  'abc-sound': 'games/abc-sound/tutorial.webm',
});

async function render() {
  const root = path.resolve(__dirname, '../..');
  const { chromium } = loadPlaywright();
  const launchOptions = { headless: true };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  } else if (process.platform === 'win32') {
    launchOptions.channel = 'chrome';
  }
  const browser = await chromium.launch(launchOptions);
  try {
    const page = await browser.newPage({ acceptDownloads: true });
    page.setDefaultTimeout(45_000);
    await page.goto(pathToFileURL(path.join(__dirname, 'generator.html')).href);
    for (const [kind, relativeTarget] of Object.entries(targets)) {
      const downloadPromise = page.waitForEvent('download');
      await page.locator(`[data-render="${kind}"]`).click();
      const download = await downloadPromise;
      const target = path.join(root, relativeTarget);
      await download.saveAs(target);
      process.stdout.write(`updated ${relativeTarget}\n`);
    }
  } finally {
    await browser.close();
  }
}

render().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exitCode = 1;
});
