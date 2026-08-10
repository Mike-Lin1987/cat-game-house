#!/usr/bin/env node
'use strict';

/** Exercise the six icon-updated games in a real Chromium mobile viewport. */

const fs = require('node:fs');
const path = require('node:path');

const GAMES = Object.freeze([
  'cat-grid', 'cat-color-connect', 'cat-milk-pipes',
  'cat-storage-master', 'cat-triple-match', 'cat-courier',
]);
const BOARD_SELECTORS = Object.freeze({
  'cat-grid': '.game-board',
  'cat-color-connect': '.connect-board',
  'cat-milk-pipes': '.pipe-board',
  'cat-storage-master': '.board',
  'cat-triple-match': '.tile-board',
  'cat-courier': '.courier-map',
});
const VIEWPORTS = Object.freeze([
  Object.freeze({ width: 320, height: 800 }),
  Object.freeze({ width: 390, height: 844 }),
]);
const FLOWS = Object.freeze({
  'cat-grid': Object.freeze([
    Object.freeze({ name: 'levels', selector: null }),
    Object.freeze({ name: 'game', selector: '[data-action="open-level"]:not(:disabled)' }),
  ]),
  'cat-color-connect': Object.freeze([
    Object.freeze({ name: 'home', selector: null }),
    Object.freeze({ name: 'levels', selector: '[data-action="levels"]' }),
    Object.freeze({ name: 'game', selector: '.level-button:not(:disabled)' }),
  ]),
  'cat-milk-pipes': Object.freeze([
    Object.freeze({ name: 'home', selector: null }),
    Object.freeze({ name: 'levels', selector: '[data-open-levels]' }),
    Object.freeze({ name: 'game', selector: '[data-level-id]:not(:disabled)' }),
  ]),
  'cat-storage-master': Object.freeze([
    Object.freeze({ name: 'home', selector: null }),
    Object.freeze({ name: 'levels', selector: '[data-action="levels"]' }),
    Object.freeze({ name: 'game', selector: '[data-level-id]:not(:disabled)' }),
  ]),
  'cat-triple-match': Object.freeze([
    Object.freeze({ name: 'home', selector: null }),
    Object.freeze({ name: 'levels', selector: '#play-button' }),
    Object.freeze({ name: 'game', selector: '#level-grid button:not(:disabled)' }),
  ]),
  'cat-courier': Object.freeze([
    Object.freeze({ name: 'home', selector: null }),
    Object.freeze({ name: 'levels', selector: '[data-action="levels"]' }),
    Object.freeze({ name: 'game', selector: '[data-action="level"]:not(:disabled)' }),
  ]),
});

function selfCheck() {
  if (GAMES.length !== 6 || VIEWPORTS.map(({ width }) => width).join(',') !== '320,390') {
    throw new Error('Mobile QA contract must cover six games at 320px and 390px');
  }
  if (Object.values(FLOWS).some((steps) => !steps.some(({ name }) => name === 'game'))) {
    throw new Error('Mobile QA contract must reach a real game screen for every game');
  }
  if (Object.keys(BOARD_SELECTORS).length !== GAMES.length) {
    throw new Error('Mobile QA contract must define the interactive board for every game');
  }
  console.log('Mobile browser QA contract passed: 6 games, 320/390px, home/levels/game, reduced motion.');
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function connect(endpoint) {
  const pages = await fetch(`${endpoint}/json/list`).then((response) => response.json());
  const page = pages.find((entry) => entry.type === 'page');
  if (!page) throw new Error('No Chromium page target found');

  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  let loadResolver = null;
  const browserErrors = [];
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      const request = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    }
    if (message.method === 'Page.loadEventFired' && loadResolver) {
      loadResolver();
      loadResolver = null;
    }
    if (message.method === 'Runtime.exceptionThrown') {
      browserErrors.push(message.params.exceptionDetails.text);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
  }

  async function navigate(url) {
    const loaded = new Promise((resolve) => { loadResolver = resolve; });
    await send('Page.navigate', { url });
    await Promise.race([loaded, delay(4000)]);
    await delay(300);
  }

  return { socket, send, navigate, browserErrors };
}

async function snapshot(send, selector, screen, boardSelector = null) {
  let interactionFound = true;
  if (selector) {
    const interaction = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const target = document.querySelector(${JSON.stringify(selector)});
        if (target) target.click();
        return Boolean(target);
      })()`,
    });
    interactionFound = interaction.result.value;
    await delay(500);
  }
  const expression = `(() => {
    const visible = (element) => !element.hidden && getComputedStyle(element).display !== 'none';
    const visibleScreens = [...document.querySelectorAll('.screen')]
      .filter(visible).map((element) => element.id || element.className);
    const board = ${JSON.stringify(boardSelector)}
      ? document.querySelector(${JSON.stringify(boardSelector)}) : null;
    return {
      screen: ${JSON.stringify(screen)},
      interactionFound: ${JSON.stringify(interactionFound)},
      innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      visibleScreens,
      appRootPresent: Boolean(document.querySelector('#app, #courier-app, main.app-shell, .app-shell')),
      loadedImageCount: [...document.images]
        .filter((image) => image.complete && image.naturalWidth > 0).length,
      documentTitle: document.title,
      currentUrl: location.href,
      boardTouchAction: board ? getComputedStyle(board).touchAction : null,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      brokenImages: [...document.images]
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.getAttribute('src')),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1
    };
  })()`;
  const evaluated = await send('Runtime.evaluate', { returnByValue: true, expression });
  await delay(100);
  return evaluated.result.value;
}

async function run() {
  if (process.argv.includes('--self-check')) {
    selfCheck();
    return;
  }

  const endpoint = process.argv[2] || 'http://127.0.0.1:9225';
  const origins = process.argv.slice(3);
  if (origins.length === 0) origins.push('http://127.0.0.1:4173');
  const outputArgument = origins.find((value) => value.startsWith('--output='));
  const testedOrigins = origins.filter((value) => !value.startsWith('--output='));
  const client = await connect(endpoint);
  const results = [];
  const offlineResults = [];

  try {
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');
    for (const origin of testedOrigins) {
      const normalizedOrigin = origin.replace(/\/$/, '');
      for (const viewport of VIEWPORTS) {
        await client.send('Emulation.setDeviceMetricsOverride', {
          ...viewport, deviceScaleFactor: 1, mobile: true,
        });
        await client.send('Emulation.setEmulatedMedia', {
          features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
        });
        for (const game of GAMES) {
          await client.navigate(`${normalizedOrigin}/games/${game}/index.html`);
          await client.send('Runtime.evaluate', {
            expression: 'localStorage.clear(); location.reload();',
          });
          await delay(700);
          for (const step of FLOWS[game]) {
            const result = await snapshot(
              client.send, step.selector, step.name, BOARD_SELECTORS[game],
            );
            results.push({ origin, viewport: `${viewport.width}x${viewport.height}`, game, ...result });
          }
        }
      }
      if (/^https?:/i.test(normalizedOrigin)) {
        await client.send('Network.emulateNetworkConditions', {
          offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
        });
        await client.navigate(`${normalizedOrigin}/`);
        await client.send('Runtime.evaluate', {
          expression: 'navigator.serviceWorker ? navigator.serviceWorker.ready : Promise.resolve()',
          awaitPromise: true,
        });
        await client.navigate(`${normalizedOrigin}/`);
        const controller = await client.send('Runtime.evaluate', {
          returnByValue: true,
          expression: 'Boolean(navigator.serviceWorker && navigator.serviceWorker.controller)',
        });
        if (!controller.result.value) {
          throw new Error(`Service Worker did not control ${normalizedOrigin}`);
        }
        for (const game of GAMES) {
          await client.navigate(`${normalizedOrigin}/games/${game}/index.html`);
          await client.send('Network.emulateNetworkConditions', {
            offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0,
          });
          await client.navigate(`${normalizedOrigin}/games/${game}/index.html`);
          await delay(500);
          const result = await snapshot(client.send, null, 'offline-reload');
          offlineResults.push({ origin, viewport: '390x844', game, ...result });
          await client.send('Network.emulateNetworkConditions', {
            offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
          });
        }
      }
    }
  } finally {
    await client.send('Network.emulateNetworkConditions', {
      offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
    }).catch(() => {});
    client.socket.close();
  }

  const payload = {
    generatedBy: 'scripts/mobile-browser-qa.js',
    browserErrors: client.browserErrors,
    results,
    offlineResults,
  };
  const failures = results.filter((result) => result.horizontalOverflow
    || result.brokenImages.length > 0 || !result.reducedMotion || !result.interactionFound
    || !result.appRootPresent || result.loadedImageCount === 0
    || (result.screen === 'game' && result.boardTouchAction !== 'none'));
  failures.push(...offlineResults.filter((result) => result.horizontalOverflow
    || result.brokenImages.length > 0 || !result.appRootPresent
    || result.loadedImageCount === 0 || !result.currentUrl.includes(`/games/${result.game}/`)));
  if (outputArgument) {
    const outputPath = path.resolve(outputArgument.slice('--output='.length));
    fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`);
    console.log(`Mobile browser QA wrote ${outputPath}: ${results.length} responsive checks + ${offlineResults.length} offline reloads, ${failures.length} failures, ${client.browserErrors.length} browser errors.`);
  } else {
    console.log(JSON.stringify(payload, null, 2));
  }
  if (client.browserErrors.length > 0 || failures.length > 0) process.exitCode = 1;
}

run().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
