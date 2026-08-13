(function () {
  'use strict';

  const PORTAL_HREF = window.location.protocol === 'file:' ? '../../index.html' : '../../';
  const root = document.getElementById('app');
  const toast = document.getElementById('toast');
  const announcer = document.getElementById('announcer');
  const clearDialog = document.getElementById('clear-dialog');
  const levels = globalThis.ABC_SOUND_LEVELS;
  const core = globalThis.AbcSoundCore;
  const storage = globalThis.AbcSoundStorage;
  const renderer = globalThis.AbcSoundRenderer;

  if (!Array.isArray(levels) || !core || !storage || !renderer
    || core.validateAlphabetLevels(levels).length > 0) {
    root.textContent = '字母題庫載入失敗，請重新整理。';
    return;
  }

  let persistentStorage = null;
  try { persistentStorage = window.localStorage; } catch { /* 使用記憶體內進度 */ }
  let progress = storage.loadProgress(persistentStorage);
  let view = 'home';
  let currentOptions = [];
  let wrongAttempts = 0;
  let wrongIndex = null;
  let answerLocked = false;
  let lastLevel = levels[0];
  let nextTimer = null;
  let feedbackTimer = null;
  let audioContexts = [];

  const speech = globalThis.AbcEnglishSpeech.createController({
    window,
    isEnabled: () => progress.soundEnabled,
  });

  function levelNow() {
    return levels.find((level) => level.letter === progress.currentLetter);
  }

  function clearTimers() {
    clearTimeout(nextTimer);
    clearTimeout(feedbackTimer);
    nextTimer = null;
    feedbackTimer = null;
  }

  function announce(message) {
    announcer.textContent = '';
    requestAnimationFrame(() => { announcer.textContent = message; });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => { toast.hidden = true; }, 3000);
  }

  function commit(nextProgress) {
    progress = core.sanitizeProgress(nextProgress);
    if (!storage.saveProgress(persistentStorage, progress)) {
      showToast('儲存空間暫時不可用，仍可繼續本次遊戲。');
    }
  }

  function focusMain() {
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
  }

  function renderHome() {
    clearTimers();
    speech.stopSpeech();
    view = 'home';
    answerLocked = false;
    root.innerHTML = renderer.homeMarkup(progress, PORTAL_HREF);
    focusMain();
  }

  function renderLearning() {
    clearTimers();
    speech.stopSpeech();
    view = 'learning';
    wrongAttempts = 0;
    wrongIndex = null;
    answerLocked = false;
    lastLevel = levelNow();
    root.innerHTML = renderer.learningMarkup(lastLevel, progress);
    focusMain();
  }

  function beginChallenge() {
    view = 'quiz';
    wrongAttempts = 0;
    wrongIndex = null;
    answerLocked = false;
    lastLevel = levelNow();
    currentOptions = core.shuffleOptions(lastLevel);
    renderQuiz();
  }

  function renderQuiz(message = '') {
    view = 'quiz';
    root.innerHTML = renderer.quizMarkup(lastLevel, currentOptions, progress, {
      message,
      relisten: wrongAttempts > 0,
      wrongIndex,
    });
    focusMain();
  }

  function renderCorrect(level) {
    clearTimeout(nextTimer);
    view = 'correct';
    lastLevel = level;
    root.innerHTML = renderer.correctMarkup(level, progress);
    focusMain();
    const nextButton = root.querySelector('[data-action="next"]');
    nextTimer = setTimeout(() => {
      if (!nextButton?.isConnected) return;
      nextButton.disabled = false;
      nextButton.focus();
    }, 1200);
  }

  function renderCollection() {
    clearTimers();
    speech.stopSpeech();
    view = 'collection';
    root.innerHTML = renderer.collectionMarkup(levels, progress);
    focusMain();
  }

  function renderMilestone() {
    clearTimers();
    speech.stopSpeech();
    view = 'milestone';
    root.innerHTML = renderer.milestoneMarkup(progress);
    root.querySelector('[data-action="accept-milestone"]')?.focus();
  }

  function renderComplete() {
    clearTimers();
    speech.stopSpeech();
    view = 'complete';
    root.innerHTML = renderer.completeMarkup(progress, core.calculateMostMissedLetter(progress));
    focusMain();
  }

  function startOrContinue() {
    if (progress.pendingMilestone) renderMilestone();
    else if (progress.completedGame) renderComplete();
    else renderLearning();
  }

  function requestSpeak(kind, level = lastLevel) {
    if (!progress.soundEnabled) {
      showToast('音效目前已關閉。');
      return;
    }
    const method = {
      letter: 'speakLetter',
      word: 'speakWord',
      sentence: 'speakSentence',
      feedback: 'speakFeedback',
    }[kind];
    const started = speech[method]?.(level);
    if (!started && !speech.isSupported) showToast('此瀏覽器不支援語音，仍可正常作答。');
  }

  function playTone(correct) {
    if (!progress.soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    audioContexts.push(context);
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.setValueAtTime(correct ? 540 : 230, context.currentTime);
    if (correct) oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + 0.16);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.23);
    oscillator.addEventListener('ended', () => {
      context.close();
      audioContexts = audioContexts.filter((item) => item !== context);
    });
  }

  function chooseOption(index) {
    if (view !== 'quiz' || answerLocked || ![0, 1].includes(index)) return;
    const selected = currentOptions[index];
    if (selected !== lastLevel.letter) {
      wrongAttempts += 1;
      wrongIndex = index;
      commit(core.recordWrongAnswer(progress, lastLevel.letter));
      renderQuiz('再聽一次，試試看！');
      playTone(false);
      announce('再聽一次，試試看！');
      root.querySelector(`[data-option="${index}"]`)?.focus();
      if (wrongAttempts >= 2) requestSpeak('word');
      feedbackTimer = setTimeout(() => {
        if (view !== 'quiz') return;
        wrongIndex = null;
        renderQuiz('再聽一次，試試看！');
      }, 650);
      return;
    }

    answerLocked = true;
    root.querySelectorAll('.answer-card').forEach((button) => { button.disabled = true; });
    root.querySelector(`[data-option="${index}"]`)?.classList.add('is-correct');
    commit(core.completeCurrentLetter(progress, lastLevel.letter));
    playTone(true);
    requestSpeak('feedback', lastLevel);
    announce(`答對了！${lastLevel.letter} ${lastLevel.lowercase}，${lastLevel.word}，${lastLevel.meaningZh}`);
    feedbackTimer = setTimeout(() => renderCorrect(lastLevel), 450);
  }

  function goNext() {
    if (view !== 'correct') return;
    if (progress.pendingMilestone) renderMilestone();
    else if (progress.completedGame) renderComplete();
    else renderLearning();
  }

  function acceptMilestone() {
    if (!progress.pendingMilestone) return;
    commit(core.consumeMilestone(progress));
    if (progress.completedGame) renderComplete();
    else renderLearning();
  }

  function toggleSound() {
    commit({ ...progress, soundEnabled: !progress.soundEnabled });
    if (!progress.soundEnabled) {
      speech.stopSpeech();
      audioContexts.forEach((context) => context.close());
      audioContexts = [];
    }
    if (view === 'home') renderHome();
    else if (view === 'learning') root.innerHTML = renderer.learningMarkup(lastLevel, progress);
    else if (view === 'quiz') renderQuiz(wrongAttempts ? '再聽一次，試試看！' : '');
    else if (view === 'correct') renderCorrect(lastLevel);
    else if (view === 'collection') renderCollection();
  }

  function reviewLetter(letter, kind) {
    const level = levels.find((item) => item.letter === letter);
    if (!level || !progress.completedLetters.includes(letter)) {
      showToast('先完成前面的字母吧！');
      announce('先完成前面的字母吧！');
      return;
    }
    requestSpeak(kind || 'letter', level);
    const labels = { letter: '字母', word: '單字', sentence: '例句' };
    showToast(`${labels[kind] || '字母'}：${level.letter} ${level.lowercase} — ${level.word}`);
  }

  function replay() {
    commit(core.restartRun(progress));
    renderLearning();
  }

  function clearAllProgress() {
    if (!storage.clearProgress(persistentStorage)) {
      clearDialog.close();
      showToast('目前無法清除進度，原有紀錄已保留。');
      announce('目前無法清除進度，原有紀錄已保留。');
      return;
    }
    progress = core.createDefaultProgress();
    clearDialog.close();
    renderHome();
    showToast('所有 ABC 學習進度已清除。');
  }

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button, a');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'sound') toggleSound();
    else if (action === 'start') startOrContinue();
    else if (action === 'home') renderHome();
    else if (action === 'collection') renderCollection();
    else if (action === 'clear') clearDialog.showModal();
    else if (action === 'speak-letter') requestSpeak('letter');
    else if (action === 'speak-word') requestSpeak('word');
    else if (action === 'speak-sentence') requestSpeak('sentence');
    else if (action === 'speak-feedback') requestSpeak('feedback');
    else if (action === 'challenge') beginChallenge();
    else if (action === 'next') goNext();
    else if (action === 'accept-milestone') acceptMilestone();
    else if (action === 'replay') replay();
    if (target.dataset.option !== undefined) chooseOption(Number(target.dataset.option));
    if (target.dataset.reviewLetter) reviewLetter(target.dataset.reviewLetter, target.dataset.reviewKind);
  });

  clearDialog.addEventListener('click', (event) => {
    if (event.target.dataset.action === 'confirm-clear') clearAllProgress();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && clearDialog.open) {
      clearDialog.close();
      return;
    }
    if (event.key === 'Escape' && view !== 'home') {
      renderHome();
      return;
    }
    if (view === 'quiz' && event.key === '1') {
      chooseOption(0);
      return;
    }
    if (view === 'quiz' && event.key === '2') {
      chooseOption(1);
      return;
    }
    const interactiveTarget = event.target instanceof Element
      && (event.target.closest('button, a, input, select, textarea')
        || event.target.closest('[contenteditable="true"]'));
    if (interactiveTarget) return;
    if (event.code === 'Space' && ['learning', 'quiz'].includes(view)) {
      event.preventDefault();
      requestSpeak('word');
      return;
    }
    if (event.key === 'Enter' && view === 'learning' && event.target === root) beginChallenge();
    if (event.key === 'Enter' && view === 'correct') {
      const nextButton = root.querySelector('[data-action="next"]');
      if (nextButton && !nextButton.disabled) goNext();
    }
  });

  renderHome();
})();
