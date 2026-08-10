#!/usr/bin/env node
/** Measure the six icon-updated games in a real Chromium mobile viewport. */

const endpoint = process.argv[2] || 'http://127.0.0.1:9225';
const origin = process.argv[3] || 'http://127.0.0.1:4173';
const games = [
  'cat-grid', 'cat-color-connect', 'cat-milk-pipes',
  'cat-storage-master', 'cat-triple-match', 'cat-courier',
];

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
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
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

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 390, height: 844, deviceScaleFactor: 1, mobile: true,
});

const results = [];
for (const game of games) {
  const loaded = new Promise((resolve) => { loadResolver = resolve; });
  await send('Page.navigate', { url: `${origin}/games/${game}/index.html` });
  await Promise.race([loaded, new Promise((resolve) => setTimeout(resolve, 4000))]);
  await new Promise((resolve) => setTimeout(resolve, 250));
  const evaluated = await send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => ({
      innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      brokenImages: [...document.images]
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.getAttribute('src')),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1
    }))()`,
  });
  results.push({ game, ...evaluated.result.value });
}

socket.close();
console.log(JSON.stringify({ viewport: '390x844', browserErrors, results }, null, 2));
