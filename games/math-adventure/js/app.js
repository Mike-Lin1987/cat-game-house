(function () {
  'use strict';
  const { QUESTIONS, UNITS } = window.MathAdventureQuestions;
  const Core = window.MathAdventureCore;
  const Storage = window.MathAdventureStorage;
  const Visual = window.MathAdventureVisual;
  const Speech = window.MathAdventureSpeech;
  const app = document.getElementById('app');
  const announcer = document.getElementById('announcer');
  const clearDialog = document.getElementById('clear-dialog');
  let progress = Storage.loadProgress(window.localStorage);
  let screen = 'home';
  let session = null;
  let advanceTimer = null;
  const PORTAL_HREF = window.location.protocol === 'file:' ? '../../index.html' : '../../';

  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const questionById = (id) => QUESTIONS.find((question) => question.id === id);
  const mascot = (state = 'idle', text = '一起動動腦吧！') => `<aside class="bunny"><img src="./assets/mascot/bunny-${state}.webp" alt="戴圓框眼鏡的小兔子老師"><p>${escape(text)}</p></aside>`;
  const header = (title = '一年級數學冒險') => `<header class="topbar"><a class="home-link" href="${PORTAL_HREF}" data-portal-home aria-label="回到遊戲小屋">⌂ 遊戲小屋</a><h1>${escape(title)}</h1><button class="sound-button" data-action="toggle-sound" aria-pressed="${progress.soundEnabled}">${progress.soundEnabled ? '🔊 聲音開' : '🔇 聲音關'}</button></header>`;
  const percent = (value) => `${Math.max(0, Math.min(100, value))}%`;

  function renderHome() {
    const stats = Core.getStats(progress);
    app.innerHTML = `<div class="page page--home">${header()}<section class="hero"><div class="hero-copy"><span class="eyebrow">6～7 歲的快樂數學教室</span><h2>跟小兔子老師<br>展開數學冒險！</h2><p>數一數、比一比、算一算，完成 200 題收集九枚徽章。</p><div class="hero-actions"><button class="button button--primary" data-action="start-adventure">▶ 開始冒險</button><button class="button button--yellow" data-action="start-quick">⚡ 快速挑戰</button></div></div>${mascot('idle')}</section><section class="stats-grid"><article><b>${stats.completedCount}</b><span>已完成題數</span></article><article><b>⭐ ${stats.totalStars}</b><span>獲得星星</span></article><article><b>${stats.accuracy}%</b><span>整體正確率</span></article></section><nav class="mode-grid" aria-label="遊戲模式"><button data-action="show-units"><span>🗺️</span>選擇單元</button><button data-action="start-wrong" ${progress.wrongQuestionIds.length ? '' : 'disabled'}><span>📝</span>錯題練習</button><button data-action="show-progress"><span>📊</span>學習紀錄</button></nav><section class="unit-section"><div class="section-heading"><h2>九大冒險單元</h2><button class="text-button" data-action="show-units">查看全部 →</button></div>${unitGrid(stats)}</section></div>`;
  }

  function unitGrid(stats) {
    return `<div class="unit-grid">${stats.units.map((unit) => `<article class="unit-card ${unit.completed === unit.count ? 'unit-card--complete' : ''}"><button data-action="start-unit" data-unit-id="${unit.id}" aria-label="練習單元 ${unit.id} ${escape(unit.name)}"><span class="unit-icon">${unit.icon}</span><span class="unit-number">單元 ${unit.id}</span><h3>${escape(unit.name)}</h3><p>${unit.count} 題 · 正確率 ${unit.accuracy}%</p><div class="mini-progress"><i style="width:${percent(unit.completed / unit.count * 100)}"></i></div><small>${unit.completed}/${unit.count}${unit.completed === unit.count ? '　🏅' : ''}</small></button></article>`).join('')}</div>`;
  }

  function renderUnits() {
    app.innerHTML = `<div class="page">${header('選擇單元')}<div class="page-actions"><button class="button button--soft" data-action="go-home">← 回首頁</button></div><section class="unit-section"><h2>想練習哪一個單元？</h2>${unitGrid(Core.getStats(progress))}</section></div>`;
  }

  function startSession(mode, options = {}) {
    const ids = Core.createQuestionSequence(mode, progress, options);
    if (!ids.length) { screen = mode === 'wrong' ? 'progress' : 'home'; render(); announcer.textContent = '目前沒有可練習的題目'; return; }
    const sessionSeed = Number.isInteger(options.seed) ? options.seed : Date.now();
    const answerOptionsById = Object.fromEntries(ids.map((id, index) => {
      const question = questionById(id);
      const answerOptions = mode === 'adventure'
        ? Core.getAdventureAnswerOptions(progress, question)
        : Core.createAnswerOptions(question, { seed: sessionSeed + index });
      return [id, answerOptions];
    }));
    session = {
      mode,
      ids,
      index: 0,
      selected: null,
      locked: false,
      advanceReady: false,
      correctCount: 0,
      unitId: options.unitId || null,
      adventureStartIndex: mode === 'adventure' ? progress.adventureIndex : 0,
      answerOptionsById,
      milestoneUnitId: null,
      resumeAfterMilestone: 'next',
    };
    screen = 'game'; render(); requestAnimationFrame(() => readCurrentQuestion());
  }

  function currentQuestion() { return session ? questionById(session.ids[session.index]) : null; }
  function currentAnswerOptions() { return session?.answerOptionsById[currentQuestion()?.id] || []; }

  function renderGame() {
    const question = currentQuestion();
    const feedback = session.selected === null ? '' : `<section class="feedback ${session.selected === question.correctAnswer ? 'feedback--correct' : 'feedback--wrong'}" role="status"><img src="./assets/icons/star.webp" alt="" aria-hidden="true"><div><h3>${session.selected === question.correctAnswer ? '答對了！你好棒！' : '沒關係，我們一起看看。'}</h3><p>${escape(question.explanation)}</p></div></section>`;
    const label = session.mode === 'adventure'
      ? `本輪 ${session.adventureStartIndex + session.index + 1} / 200`
      : `本輪 ${session.index + 1} / ${session.ids.length}`;
    app.innerHTML = `<div class="game-shell">${header(question.unitName)}<section class="game-hud"><div class="progress-track"><i style="width:${percent((session.index + 1) / session.ids.length * 100)}"></i></div><strong>${label}</strong><span>⭐ ${progress.totalStars}</span></section><div class="game-layout"><section class="question-card"><div class="question-title"><span>單元 ${question.unitId}</span><button class="round-button" data-action="speak-question" aria-label="朗讀題目">🔊</button></div><h2>${escape(question.prompt)}</h2><div class="visual-stage">${Visual.render(question.visual)}</div>${feedback}<div class="answer-grid">${currentAnswerOptions().map((option, index) => `<button class="answer-button ${session.selected === option ? 'answer-button--selected' : ''} ${session.locked && option === question.correctAnswer ? 'answer-button--correct' : ''}" data-action="answer" data-answer="${escape(option)}" ${session.locked ? 'disabled' : ''}><span>${index + 1}</span>${escape(option)}</button>`).join('')}</div><div class="question-actions"><button class="button button--soft" data-action="go-home">⌂ 回首頁</button><button class="button button--soft" data-action="retry-question" ${session.selected === null ? 'disabled' : ''}>↻ 重新作答</button><button class="button button--primary" data-action="next-question" ${session.locked && session.advanceReady ? '' : 'disabled'}>${session.index + 1 === session.ids.length ? '看結果' : '下一題 →'}</button></div></section>${mascot(session.selected === null ? 'idle' : session.selected === question.correctAnswer ? 'happy' : 'encourage', session.selected === null ? '仔細看圖，再選答案喔！' : session.selected === question.correctAnswer ? '算得真準確！' : '記住方法，下次一定會答對！')}</div></div>`;
  }

  function answer(value) {
    if (!session || session.locked) return;
    const question = currentQuestion();
    const correct = value === question.correctAnswer;
    const previousBadges = progress.badges;
    const nextProgress = Core.recordAnswer(progress, question.id, correct, session.mode);
    if (!Storage.saveProgress(window.localStorage, nextProgress)) {
      announcer.dataset.state = 'unable-to-save';
      announcer.textContent = '目前無法保存進度，請確認瀏覽器儲存空間後再試一次。';
      return;
    }
    progress = nextProgress;
    session.milestoneUnitId = Core.findNewBadges(previousBadges, progress.badges)[0] || null;
    session.selected = value; session.locked = true; session.advanceReady = false;
    if (correct) session.correctCount += 1;
    const message = correct ? '答對了！你好棒！' : `正確答案是 ${question.correctAnswer}。${question.explanation}`;
    announcer.textContent = message;
    Speech.speak(message, progress.soundEnabled);
    renderGame();
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
      if (session && session.locked) { session.advanceReady = true; renderGame(); }
    }, 900);
  }

  function nextQuestion() {
    if (!session || !session.locked || !session.advanceReady) return;
    if (session.milestoneUnitId) {
      session.resumeAfterMilestone = session.index + 1 >= session.ids.length ? 'result' : 'next';
      screen = 'unit-milestone';
      render();
      return;
    }
    if (session.index + 1 >= session.ids.length) { screen = 'result'; render(); return; }
    advanceQuestion();
  }

  function advanceQuestion() {
    session.index += 1; session.selected = null; session.locked = false; session.advanceReady = false; renderGame(); readCurrentQuestion();
  }

  function renderUnitMilestone() {
    const unit = UNITS.find((item) => item.id === session.milestoneUnitId);
    app.innerHTML = `<div class="page result-page">${header('單元完成')}<section class="result-card" data-screen="unit-milestone"><img class="trophy" src="./assets/rewards/unit-badge.webp" alt="單元完成徽章"><h2>完成單元 ${unit.id}！</h2><p>${escape(unit.name)}的 ${unit.count} 題都走過一次了。</p><div class="result-stars">⭐ ${progress.totalStars}</div><div class="hero-actions"><button class="button button--primary" data-action="continue-adventure">繼續下一單元 →</button><button class="button button--soft" data-action="go-home">先回首頁</button></div></section>${mascot('happy', '得到新的單元徽章，繼續前進！')}</div>`;
  }

  function renderResult() {
    const rate = Math.round(session.correctCount / session.ids.length * 100);
    const completedUnit = session.unitId && progress.badges.includes(Number(session.unitId));
    app.innerHTML = `<div class="page result-page">${header('冒險成果')}<section class="result-card"><img class="trophy" src="./assets/rewards/${progress.hasTrophy ? 'trophy' : completedUnit ? 'unit-badge' : 'star-badge'}.webp" alt="${progress.hasTrophy ? '總冠軍獎盃' : '冒險獎勵'}"><h2>${progress.hasTrophy ? '200 題全部完成！' : completedUnit ? '單元完成！' : '這次練習完成！'}</h2><p>答對 ${session.correctCount} / ${session.ids.length} 題，正確率 ${rate}%</p><div class="result-stars">⭐ ${progress.totalStars}</div><div class="hero-actions"><button class="button button--primary" data-action="go-home">回到首頁</button><button class="button button--yellow" data-action="repeat-session">再玩一次</button></div></section>${mascot('happy', rate >= 80 ? '你好棒，繼續前進！' : '每一次練習都會更厲害！')}</div>`;
  }

  function renderProgress() {
    const stats = Core.getStats(progress);
    const attemptedUnits = stats.units.filter((unit) => unit.attempts > 0);
    const weakest = [...attemptedUnits].sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)[0];
    const playedDate = progress.lastPlayedAt ? new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium' }).format(new Date(progress.lastPlayedAt)) : '尚未開始';
    app.innerHTML = `<div class="page">${header('學習紀錄')}<div class="page-actions"><button class="button button--soft" data-action="go-home">← 回首頁</button><button class="button button--danger-outline" data-action="clear-progress">清除學習紀錄</button></div><section class="record-summary"><article><b>${stats.completedCount}</b><span>完成題數</span></article><article><b>${stats.remainingCount}</b><span>未完成題數</span></article><article><b>${stats.accuracy}%</b><span>整體正確率</span></article><article><b>${stats.firstTryAccuracy}%</b><span>第一次正確率</span></article><article><b>⭐ ${stats.totalStars}</b><span>星星總數</span></article><article><b>${stats.wrongCount}</b><span>錯題數</span></article></section><section class="record-card"><h2>各單元學習狀況</h2><p>最近遊玩日期：${escape(playedDate)}</p>${stats.units.map((unit) => `<div class="record-row"><div><strong>${unit.id}. ${escape(unit.name)}</strong><small>${unit.completed}/${unit.count} 題 · ${unit.accuracy}%</small></div><div class="mini-progress"><i style="width:${percent(unit.completed / unit.count * 100)}"></i></div>${progress.badges.includes(unit.id) ? '<span>🏅</span>' : ''}</div>`).join('')}<p class="weakest">${weakest ? `最常答錯的單元：${escape(weakest.name)}` : '完成第一題後，這裡會顯示需要多練習的單元。'}</p><button class="button button--primary" data-action="start-wrong" ${stats.wrongCount ? '' : 'disabled'}>開始錯題練習</button></section></div>`;
  }

  function readCurrentQuestion() {
    const question = currentQuestion();
    if (question) Speech.speak(`${question.prompt}。選項：${currentAnswerOptions().join('、')}`, progress.soundEnabled);
  }

  function render() {
    if (screen === 'units') renderUnits(); else if (screen === 'game') renderGame(); else if (screen === 'unit-milestone') renderUnitMilestone(); else if (screen === 'result') renderResult(); else if (screen === 'progress') renderProgress(); else renderHome();
    app.focus({ preventScroll: true });
  }

  app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    if (action === 'start-adventure') startSession('adventure');
    else if (action === 'start-quick') startSession('quick', { seed: Date.now() });
    else if (action === 'start-wrong') startSession('wrong');
    else if (action === 'show-units') { screen = 'units'; render(); }
    else if (action === 'start-unit') startSession('unit', { unitId: Number(button.dataset.unitId), seed: Date.now() });
    else if (action === 'show-progress') { screen = 'progress'; render(); }
    else if (action === 'go-home') { Speech.stop(); screen = 'home'; session = null; render(); }
    else if (action === 'answer') answer(button.dataset.answer);
    else if (action === 'next-question') nextQuestion();
    else if (action === 'retry-question') { clearTimeout(advanceTimer); session.selected = null; session.locked = false; session.advanceReady = false; renderGame(); }
    else if (action === 'continue-adventure') {
      const destination = session.resumeAfterMilestone;
      session.milestoneUnitId = null;
      if (destination === 'result') { screen = 'result'; render(); }
      else { screen = 'game'; advanceQuestion(); }
    }
    else if (action === 'repeat-session') startSession(session.mode, { unitId: session.unitId, seed: Date.now() });
    else if (action === 'speak-question') readCurrentQuestion();
    else if (action === 'toggle-sound') { progress = { ...progress, soundEnabled: !progress.soundEnabled }; Storage.saveProgress(window.localStorage, progress); Speech.stop(); render(); }
    else if (action === 'clear-progress') clearDialog.showModal();
    else if (action === 'confirm-clear') { Storage.clearProgress(window.localStorage); progress = Core.createDefaultProgress(); clearDialog.close(); screen = 'home'; render(); }
  });

  document.addEventListener('keydown', (event) => {
    if (screen !== 'game') return;
    if (/^[123]$/.test(event.key) && !session.locked) answer(currentAnswerOptions()[Number(event.key) - 1]);
    else if (event.key === 'Enter' && session.locked) nextQuestion();
    else if (event.key === 'Escape') { screen = 'home'; session = null; render(); }
  });

  render();
})();
