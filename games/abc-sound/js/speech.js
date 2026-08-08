(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcEnglishSpeech = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function createController(options = {}) {
    const host = options.window || (typeof window !== 'undefined' ? window : null);
    const synth = options.speechSynthesis || host?.speechSynthesis || null;
    const Utterance = options.SpeechSynthesisUtterance || host?.SpeechSynthesisUtterance || null;
    const AudioClass = options.Audio || host?.Audio || null;
    const enabled = typeof options.isEnabled === 'function' ? options.isEnabled : () => true;
    let voices = [];
    let audio = null;
    let speaking = false;

    function refreshVoices() {
      voices = synth && typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    }

    if (synth) {
      refreshVoices();
      if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', refreshVoices);
    }

    function stopSpeech() {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio = null;
      }
      if (synth && typeof synth.cancel === 'function') synth.cancel();
      speaking = false;
    }

    function speakWithSynthesis(text) {
      if (!synth || !Utterance || !enabled()) return false;
      synth.cancel();
      const utterance = new Utterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.65;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.voice = voices.find((voice) => voice.lang === 'en-US')
        || voices.find((voice) => /^en(?:-|$)/i.test(voice.lang))
        || null;
      utterance.onstart = () => { speaking = true; };
      utterance.onend = () => { speaking = false; };
      utterance.onerror = () => { speaking = false; };
      synth.speak(utterance);
      return true;
    }

    function speak(text, localAudioPath) {
      if (!enabled()) return false;
      stopSpeech();
      if (localAudioPath && AudioClass) {
        audio = new AudioClass(localAudioPath);
        audio.onplay = () => { speaking = true; };
        audio.onended = () => { speaking = false; audio = null; };
        audio.onerror = () => { audio = null; speakWithSynthesis(text); };
        const result = audio.play();
        if (result && typeof result.catch === 'function') result.catch(() => { audio = null; speakWithSynthesis(text); });
        return true;
      }
      return speakWithSynthesis(text);
    }

    return Object.freeze({
      get isSpeaking() { return speaking || Boolean(synth?.speaking); },
      get isSupported() { return Boolean(synth && Utterance); },
      speakLetter(level) { return speak(level.letterSpeech, level.audio?.letter); },
      speakWord(level) { return speak(level.wordSpeech, level.audio?.word); },
      speakSentence(level) { return speak(level.sentenceSpeech, level.audio?.sentence); },
      speakFeedback(level) { return speak(`${level.letter}. ${level.word}. ${level.sentenceSpeech}`, level.audio?.feedback); },
      stopSpeech,
    });
  }

  return Object.freeze({ createController });
});
