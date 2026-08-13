(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundRenderer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MASCOT_ROOT = '../cat-zhuyin-treasure/assets/mascot';

  function soundButton(progress) {
    return `<button class="icon-button" type="button" data-action="sound" aria-label="${progress.soundEnabled ? '關閉音效' : '開啟音效'}"><span aria-hidden="true">${progress.soundEnabled ? '🔊' : '🔇'}</span></button>`;
  }

  function mascotMarkup(state = 'idle', small = false) {
    return `<div class="mascot-wrap${small ? ' mascot-wrap--small' : ''}"><img src="${MASCOT_ROOT}/cat-${state}.webp" alt="三花探險貓"></div>`;
  }

  function headerMarkup(progress, level, portalHref, homeAction = true) {
    if (!level) {
      return `<div class="toolbar"><a class="back-link" href="${portalHref}" data-portal-home>← 回遊戲小屋</a>${soundButton(progress)}</div>`;
    }
    return `<div class="game-status">
      ${homeAction ? '<button class="icon-button" type="button" data-action="home" aria-label="回到遊戲首頁">⌂</button>' : ''}
      <div class="status-chip">本輪字母</div>
      <div class="status-chip progress-chip"><strong>${progress.completedGame ? 26 : progress.deckIndex + 1} / 26</strong><span class="progress-track"><span style="width:${((progress.completedGame ? 26 : progress.deckIndex + 1) / 26) * 100}%"></span></span></div>
      <div class="status-chip" aria-label="已獲得 ${progress.totalStars} 顆星">⭐ ${progress.totalStars}</div>
      ${soundButton(progress)}
    </div>`;
  }

  function pictureMarkup(level, buttonAction) {
    const content = `<img src="${level.image.value}" alt="${level.image.alt}">`;
    return buttonAction
      ? `<button class="picture-card" type="button" data-action="${buttonAction}" aria-label="播放英文單字">${content}</button>`
      : `<div class="picture-card">${content}</div>`;
  }

  function homeMarkup(progress, portalHref) {
    const learned = progress.completedLetters.length;
    const actionLabel = progress.completedGame
      ? '查看完成成果'
      : progress.deckIndex > 0
        ? `繼續本輪 ${progress.deckIndex + 1} / 26`
        : '開始學習';
    return `<section class="paper home-paper">
      ${headerMarkup(progress, null, portalHref)}
      <header class="title">
        <p class="eyebrow">ABC Sound Adventure</p>
        <h1>ABC 發音小冒險</h1>
        <p>看圖片、聽單字，找出正確的英文字母！</p>
        <p class="round-status">本輪 <strong>${progress.completedGame ? 26 : progress.deckIndex + 1} / 26</strong></p>
      </header>
      <div class="home-layout">
        ${mascotMarkup('idle')}
        <button class="button button--large" type="button" data-action="start">${actionLabel}</button>
        <button class="button button--blue button--large" type="button" data-action="collection">字母圖鑑</button>
        ${learned ? '<button class="text-button" type="button" data-action="clear">清除所有進度</button>' : ''}
        <div class="stats" aria-label="學習進度">
          <div><strong>${learned}</strong><span>已學會 / 26</span></div>
          <div><strong>${progress.totalStars}</strong><span>獲得星星</span></div>
          <div><strong>${progress.totalWrongAnswers}</strong><span>再試次數</span></div>
        </div>
      </div>
    </section>`;
  }

  function learningMarkup(level, progress) {
    return `<section class="paper game-paper">
      ${headerMarkup(progress, level)}
      <div class="learning-layout">
        <div class="letter-display" aria-label="${level.letter} 大寫與 ${level.lowercase} 小寫"><span>${level.letter}</span><span>${level.lowercase}</span></div>
        ${pictureMarkup(level, 'speak-word')}
        <div class="word-copy"><strong lang="en">${level.word}</strong><span>${level.meaningZh}</span></div>
        ${level.hint ? `<p class="letter-hint">💡 ${level.hint}</p>` : ''}
        <div class="speech-buttons" aria-label="英文語音">
          <button class="listen-button" type="button" data-action="speak-letter">🔊 聽字母</button>
          <button class="listen-button" type="button" data-action="speak-word">🔊 聽單字</button>
          <button class="listen-button listen-button--wide" type="button" data-action="speak-sentence">🔊 ${level.sentenceSpeech}</button>
        </div>
        <button class="button button--large" type="button" data-action="challenge">開始挑戰</button>
        ${mascotMarkup('encourage', true)}
      </div>
    </section>`;
  }

  function quizMarkup(level, options, progress, state = {}) {
    const feedbackMessage = state.message || (state.relisten ? '再聽一次，試試看！' : '');
    return `<section class="paper game-paper">
      ${headerMarkup(progress, level)}
      <div class="quiz-layout">
        ${pictureMarkup(level)}
        <button class="listen-button${state.relisten ? ' is-glowing' : ''}" type="button" data-action="speak-word">🔊 聽一聽</button>
        <h2>找出正確的字母</h2>
        <div class="answer-options" role="group" aria-label="選擇正確英文字母">
          ${options.map((letter, index) => `<button class="answer-card${state.wrongIndex === index ? ' is-wrong' : ''}" type="button" data-option="${index}" aria-label="選擇 ${letter} ${letter.toLowerCase()}"><span>${letter}</span><small>${letter.toLowerCase()}</small></button>`).join('')}
        </div>
        <p class="feedback" role="status" aria-live="polite">${feedbackMessage}</p>
        ${mascotMarkup('encourage', true)}
      </div>
    </section>`;
  }

  function correctMarkup(level, progress) {
    return `<section class="paper game-paper">
      ${headerMarkup(progress, level)}
      <div class="success-layout">
        <div class="success-stars" aria-hidden="true">★ ★ ★</div>
        ${mascotMarkup('happy')}
        <h2>答對了！</h2>
        <p class="success-answer"><strong>${level.letter} ${level.lowercase}</strong> — <span lang="en">${level.word}</span></p>
        <p class="meaning">${level.meaningZh}</p>
        <button class="listen-button" type="button" data-action="speak-feedback">🔊 再聽一次</button>
        <button class="button button--large" type="button" data-action="next" disabled>下一個字母</button>
      </div>
    </section>`;
  }

  function collectionMarkup(levels, progress) {
    return `<section class="paper collection-paper">
      <div class="toolbar"><button class="back-link back-button" type="button" data-action="home">← 回到首頁</button>${soundButton(progress)}</div>
      <header class="title"><p class="eyebrow">My ABC Collection</p><h1>字母圖鑑</h1><p>點擊已完成的字母，可以重複聽發音。</p></header>
      <div class="alphabet-grid">
        ${levels.map((level) => {
          const unlocked = progress.completedLetters.includes(level.letter);
          if (!unlocked) {
            return `<button class="alphabet-card" type="button" data-review-letter="${level.letter}" aria-label="${level.letter} 尚未解鎖"><span class="lock" aria-hidden="true">🔒</span><span>尚未解鎖</span></button>`;
          }
          return `<div class="alphabet-card is-unlocked" aria-label="複習 ${level.letter} ${level.word}">
            <span class="alphabet-letter">${level.letter} ${level.lowercase}</span>
            <span class="collection-illustration" aria-hidden="true"><img src="${level.image.value}" alt=""></span>
            <strong lang="en">${level.word}</strong>
            <span class="review-controls" aria-label="${level.letter} 三種朗讀">
              <button type="button" data-review-letter="${level.letter}" data-review-kind="letter" aria-label="朗讀字母 ${level.letter}">字母</button>
              <button type="button" data-review-letter="${level.letter}" data-review-kind="word" aria-label="朗讀單字 ${level.word}">單字</button>
              <button type="button" data-review-letter="${level.letter}" data-review-kind="sentence" aria-label="朗讀例句">句子</button>
            </span>
          </div>`;
        }).join('')}
      </div>
      <p class="collection-tip">尚未解鎖時：先在隨機挑戰中完成這個字母吧！</p>
    </section>`;
  }

  function milestoneMarkup(progress) {
    const milestone = progress.pendingMilestone;
    return `<section class="paper celebration-paper">
      <div class="celebration-card" role="dialog" aria-modal="true" aria-labelledby="milestone-title">
        <div class="celebration-icon" aria-hidden="true">🌟</div>
        ${mascotMarkup('happy')}
        <h1 id="milestone-title">做得很好！</h1>
        <p class="group-label">本組字母：${milestone.letters.join('、')}</p>
        <p>你已經學會 ${milestone.learnedCount} 個字母！</p>
        <button class="button button--large" type="button" data-action="accept-milestone">${progress.completedGame ? '查看完成成果' : '繼續下一組字母吧！'}</button>
      </div>
    </section>`;
  }

  function completeMarkup(progress, mostMissedLetter) {
    return `<section class="paper celebration-paper">
      <div class="complete-card">
        <div class="celebration-icon" aria-hidden="true">🏆</div>
        ${mascotMarkup('happy')}
        <p class="eyebrow">A～Z COMPLETE</p>
        <h1>恭喜完成 ABC 發音小冒險！</h1>
        <div class="stats complete-stats">
          <div><strong>26</strong><span>完成字母</span></div>
          <div><strong>${progress.totalStars}</strong><span>總星星數</span></div>
          <div><strong>${progress.totalWrongAnswers}</strong><span>總答錯次數</span></div>
        </div>
        <p class="most-missed">最常答錯的字母：<strong>${mostMissedLetter || '沒有，全部一次答對！'}</strong></p>
        <div class="alphabet-badge" aria-label="A 到 Z 完成徽章">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => `<span>${letter}</span>`).join('')}</div>
        <div class="complete-actions">
          <button class="button button--blue" type="button" data-action="collection">自由複習</button>
          <button class="button" type="button" data-action="replay">再玩一次</button>
          <button class="button button--ghost" type="button" data-action="home">回到首頁</button>
        </div>
      </div>
    </section>`;
  }

  return Object.freeze({
    collectionMarkup,
    completeMarkup,
    correctMarkup,
    homeMarkup,
    learningMarkup,
    mascotMarkup,
    milestoneMarkup,
    quizMarkup,
  });
});
