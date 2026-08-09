(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathAdventureSpeech = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function speak(text, enabled) {
    if (!enabled || !root.speechSynthesis || typeof root.SpeechSynthesisUtterance !== 'function') return false;
    root.speechSynthesis.cancel();
    const utterance = new root.SpeechSynthesisUtterance(String(text));
    utterance.lang = 'zh-TW';
    utterance.rate = 0.78;
    utterance.pitch = 1.08;
    const voices = root.speechSynthesis.getVoices ? root.speechSynthesis.getVoices() : [];
    utterance.voice = voices.find((voice) => /^zh[-_]TW/i.test(voice.lang)) || voices.find((voice) => /^zh/i.test(voice.lang)) || null;
    root.speechSynthesis.speak(utterance);
    return true;
  }
  function stop() { if (root.speechSynthesis) root.speechSynthesis.cancel(); }
  return { speak, stop };
});

