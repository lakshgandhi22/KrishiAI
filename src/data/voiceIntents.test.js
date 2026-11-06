/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Unit tests for voice intent matching logic.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchVoiceIntent } from './voiceIntents.js';

test('matches greeting in English, Hindi, and Gujarati', () => {
  const enMatch = matchVoiceIntent('hello', 'en');
  assert.ok(enMatch);
  assert.equal(enMatch.intentId, 'greeting');

  const hiMatch = matchVoiceIntent('नमस्ते', 'hi');
  assert.ok(hiMatch);
  assert.equal(hiMatch.intentId, 'greeting');

  const guMatch = matchVoiceIntent('કેમ છો', 'gu');
  assert.ok(guMatch);
  assert.equal(guMatch.intentId, 'greeting');
});

test('matches weather navigation intent', () => {
  const match = matchVoiceIntent('open weather', 'en');
  assert.ok(match);
  assert.equal(match.intentId, 'nav_weather');
  assert.equal(match.navigateTo, '/weather');
});

test('matches crop disease inquiry and directs to disease page', () => {
  const match = matchVoiceIntent('how to check crop disease from leaf photo', 'en');
  assert.ok(match);
  assert.equal(match.intentId, 'crop_disease');
  assert.equal(match.navigateTo, '/disease');
});

test('matches cotton care in Hindi transliteration', () => {
  const match = matchVoiceIntent('kapas me sundi rog', 'hi');
  assert.ok(match);
  assert.equal(match.intentId, 'crop_cotton');
});

test('matches pricing in Gujarati', () => {
  const match = matchVoiceIntent('ketla rupiya kharch thase', 'gu');
  assert.ok(match);
  assert.equal(match.intentId, 'pricing_info');
});

test('returns null for gibberish input so fallback message can be triggered', () => {
  const match = matchVoiceIntent('xyzqwerty12345', 'en');
  assert.equal(match, null);
});
