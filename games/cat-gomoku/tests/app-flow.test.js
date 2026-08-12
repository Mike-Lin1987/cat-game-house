'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const Config = require('../js/config.js');
const Core = require('../js/core.js');
const AI = require('../js/ai.js');
const Storage = require('../js/storage.js');
const Renderer = require('../js/renderer.js');

function createHarness(options = {}) {
  const values = new Map();
  const localStorage = options.localStorage || {
    get length() { return values.size; },
    key(index) { return Array.from(values.keys())[index] ?? null; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
  let nextSaveGate = null;
  const lockManagerFor = (gate) => (gate ? {
    request(_name, callback) { return gate.then(callback); },
  } : undefined);
  const appListeners = {};
  const dialogListeners = {};
  const windowListeners = {};
  const form = {
    elements: {
      difficulty: { value: 'challenge' },
      playerColor: { value: 'black' },
    },
  };
  const focusTarget = { focus() {} };
  const appAttributes = new Map();
  const appRoot = {
    innerHTML: '',
    setAttribute(name, value) { appAttributes.set(name, String(value)); },
    removeAttribute(name) { appAttributes.delete(name); },
    hasAttribute(name) { return appAttributes.has(name); },
    insertAdjacentHTML(_position, markup) { this.innerHTML += markup; },
    addEventListener(type, listener) { appListeners[type] = listener; },
    querySelector(selector) {
      if (selector === '[data-setup-form]') return form;
      return focusTarget;
    },
  };
  const confirmButton = { textContent: '' };
  const resignDialog = {
    querySelector() { return confirmButton; },
    addEventListener(type, listener) { dialogListeners[type] = listener; },
    showModal() {},
    setAttribute() {},
  };
  const announcer = { textContent: '' };
  const resignTitle = { textContent: '' };
  const resignMessage = { textContent: '' };
  const document = {
    getElementById(id) {
      if (id === 'gomoku-app') return appRoot;
      if (id === 'gomoku-announcer') return announcer;
      return null;
    },
    querySelector(selector) {
      return {
        '[data-resign-dialog]': resignDialog,
        '[data-resign-title]': resignTitle,
        '[data-resign-message]': resignMessage,
      }[selector] || null;
    },
  };
  const browserStorage = {
    ...Storage,
    load: () => Storage.load(localStorage),
    save(progress) {
      Storage.save(progress, localStorage);
      return Storage.load(localStorage);
    },
    saveLocked(progress) {
      const gate = nextSaveGate;
      nextSaveGate = null;
      return Storage.saveLocked(progress, localStorage, lockManagerFor(gate));
    },
    saveSessionLocked(progress) {
      const gate = nextSaveGate;
      nextSaveGate = null;
      return Storage.saveSessionLocked(progress, localStorage, lockManagerFor(gate));
    },
    reconcileSettlementsLocked() {
      return Storage.reconcileSettlementsLocked(localStorage);
    },
    recordAndSaveResultLocked(progress, difficulty, outcome, sessionId) {
      return Storage.recordAndSaveResultLocked(
        progress,
        difficulty,
        outcome,
        sessionId,
        localStorage,
        lockManagerFor(options.resultGate),
      );
    },
  };
  if (options.initialProgress) Storage.save(options.initialProgress, localStorage);
  const root = {
    CAT_GOMOKU_CONFIG: Config,
    CatGomokuCore: Core,
    CatGomokuAI: AI,
    CatGomokuStorage: browserStorage,
    CatGomokuRenderer: Renderer,
    location: { protocol: 'https:' },
    setTimeout(callback) { callback(); return 1; },
    addEventListener(type, listener) { windowListeners[type] = listener; },
  };
  root.window = root;
  const source = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  vm.runInNewContext(source, { window: root, document });

  function actionTarget(action) {
    return {
      closest(selector) {
        return selector === '[data-action]' ? { dataset: { action } } : null;
      },
    };
  }

  return {
    appRoot,
    start() {
      appListeners.submit({
        target: { matches: (selector) => selector === '[data-setup-form]' },
        preventDefault() {},
      });
    },
    click(action) { appListeners.click({ target: actionTarget(action) }); },
    clickCell(row, column) {
      appListeners.click({
        target: {
          closest(selector) {
            return selector === '[data-cell]'
              ? { dataset: { row: String(row), column: String(column) } }
              : null;
          },
        },
      });
    },
    async confirmResign() {
      dialogListeners.click({ target: actionTarget('confirm-resign') });
      await new Promise((resolve) => setImmediate(resolve));
    },
    pagehide() { windowListeners.pagehide?.(); },
    progress() { return Storage.load(localStorage); },
    canonicalProgress() {
      return JSON.parse(localStorage.getItem(Storage.STORAGE_KEY));
    },
    localStorage,
    setNextSaveGate(gate) { nextSaveGate = gate; },
    async flush() { await new Promise((resolve) => setImmediate(resolve)); },
  };
}

test('認輸結算後切換畫面或離開都不會復活已清除的 session', async () => {
  const harness = createHarness();
  await harness.flush();
  harness.start();
  await harness.flush();
  assert.equal(harness.progress().session?.status, 'playing');

  harness.click('resign');
  await harness.confirmResign();
  assert.equal(harness.progress().stats.challenge.losses, 1);
  assert.equal(harness.progress().session, null);

  harness.pagehide();
  harness.click('back-setup');
  await harness.flush();
  assert.equal(harness.progress().session, null);
  assert.doesNotMatch(harness.appRoot.innerHTML, /data-action="continue"/);
});

test('終局結果可切換查看棋盤，再返回結果視窗', async () => {
  const harness = createHarness();
  await harness.flush();
  harness.start();
  await harness.flush();
  harness.click('resign');
  await harness.confirmResign();

  harness.click('view-board');
  assert.doesNotMatch(harness.appRoot.innerHTML, /class="result-backdrop"/);
  assert.match(harness.appRoot.innerHTML, /data-action="show-result"/);

  harness.click('show-result');
  assert.match(harness.appRoot.innerHTML, /class="result-backdrop"/);
});

test('等待跨分頁結算鎖時會鎖住舊畫面並忽略過期操作', async () => {
  let releaseResult;
  const resultGate = new Promise((resolve) => { releaseResult = resolve; });
  const harness = createHarness({ resultGate });
  await harness.flush();
  harness.start();
  await harness.flush();
  harness.click('resign');
  await harness.confirmResign();

  assert.match(
    harness.appRoot.innerHTML,
    /data-screen="game" inert aria-disabled="true"/,
  );
  assert.equal(harness.canonicalProgress().stats.challenge.losses, 0);
  assert.equal(harness.progress().stats.challenge.losses, 1);
  assert.equal(harness.progress().session, null);
  harness.click('back-setup');
  assert.match(
    harness.appRoot.innerHTML,
    /data-screen="game" inert aria-disabled="true"/,
  );

  releaseResult();
  await harness.flush();
  assert.equal(harness.progress().stats.challenge.losses, 1);
  assert.match(harness.appRoot.innerHTML, /class="result-backdrop"/);
  assert.match(harness.appRoot.innerHTML, /這局先休息/);
});

test('從設定畫面放棄續局等待結算鎖時不會遺失或誤操作畫面', async () => {
  const savedState = Core.createInitialState({ playerColor: 'black' });
  const initialProgress = {
    ...Storage.createDefaultProgress(),
    session: { ...Core.serializeSession(savedState), id: 'saved-before-abandon' },
  };
  let releaseResult;
  const resultGate = new Promise((resolve) => { releaseResult = resolve; });
  const harness = createHarness({ initialProgress, resultGate });
  await harness.flush();

  harness.start();
  await harness.confirmResign();
  assert.equal(harness.appRoot.hasAttribute('inert'), true);
  assert.equal(harness.canonicalProgress().stats.challenge.losses, 0);
  assert.equal(harness.progress().stats.challenge.losses, 1);
  assert.equal(harness.progress().session, null);

  releaseResult();
  await harness.flush();
  assert.equal(harness.appRoot.hasAttribute('inert'), false);
  assert.equal(harness.progress().stats.challenge.losses, 1);
  assert.equal(harness.progress().session.status, 'playing');
  assert.notEqual(harness.progress().session.id, 'saved-before-abandon');
});

test('一般棋局等待存檔鎖時會鎖住導頁，關頁重開仍可恢復最新棋局', async () => {
  const harness = createHarness();
  await harness.flush();
  let releaseSave;
  const saveGate = new Promise((resolve) => { releaseSave = resolve; });
  harness.setNextSaveGate(saveGate);

  harness.start();
  assert.equal(harness.appRoot.hasAttribute('inert'), true);
  assert.equal(harness.progress().session?.status, 'playing');
  harness.click('back-setup');
  assert.match(harness.appRoot.innerHTML, /data-screen="game"/);

  const reloaded = createHarness({ localStorage: harness.localStorage });
  assert.equal(reloaded.progress().session?.status, 'playing');
  await reloaded.flush();
  assert.match(reloaded.appRoot.innerHTML, /data-action="continue"/);

  releaseSave();
  await harness.flush();
  assert.equal(harness.appRoot.hasAttribute('inert'), false);
  assert.match(harness.appRoot.innerHTML, /data-screen="game"/);
});

test('玩家落子存檔鎖排隊時 AI 計時仍從確認當下開始', async () => {
  const harness = createHarness();
  await harness.flush();
  harness.start();
  await harness.flush();
  let releaseSave;
  const saveGate = new Promise((resolve) => { releaseSave = resolve; });
  harness.setNextSaveGate(saveGate);

  harness.clickCell(7, 7);
  harness.click('confirm-move');
  await harness.flush();

  assert.equal(harness.progress().session.moves.length, 2);
  releaseSave();
  await harness.flush();
});

test('認輸結果在鎖排隊期間關頁，重開不會顯示繼續棋局且只結算一次', async () => {
  let releaseResult;
  const resultGate = new Promise((resolve) => { releaseResult = resolve; });
  const firstPage = createHarness({ resultGate });
  await firstPage.flush();
  firstPage.start();
  await firstPage.flush();
  firstPage.click('resign');
  await firstPage.confirmResign();

  const reloaded = createHarness({ localStorage: firstPage.localStorage });
  assert.equal(reloaded.progress().session, null);
  assert.equal(reloaded.progress().stats.challenge.losses, 1);
  await reloaded.flush();
  assert.doesNotMatch(reloaded.appRoot.innerHTML, /data-action="continue"/);

  releaseResult();
  await firstPage.flush();
  assert.equal(firstPage.progress().stats.challenge.losses, 1);
});
