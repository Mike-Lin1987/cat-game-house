'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Speech = require('../js/speech.js');

test('英文語音使用適合低年級兒童的慢速播放', () => {
  const spoken = [];
  class Utterance {
    constructor(text) { this.text = text; }
  }
  const synth = {
    addEventListener() {},
    cancel() {},
    getVoices() { return [{ lang: 'en-US' }]; },
    speak(utterance) { spoken.push(utterance); },
  };
  const controller = Speech.createController({
    speechSynthesis: synth,
    SpeechSynthesisUtterance: Utterance,
  });

  assert.equal(controller.speakWord({ wordSpeech: 'Apple' }), true);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, 'en-US');
  assert.equal(spoken[0].rate, 0.65);
});
