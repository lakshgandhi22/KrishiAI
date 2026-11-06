/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Unit tests for Voice Assistant utility functions
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanTextForSpeech, LANGUAGE_LOCALES } from './voiceAssistant.ts';

test('LANGUAGE_LOCALES contains Indian regional locales', () => {
  assert.equal(LANGUAGE_LOCALES.en, 'en-IN');
  assert.equal(LANGUAGE_LOCALES.hi, 'hi-IN');
  assert.equal(LANGUAGE_LOCALES.gu, 'gu-IN');
});

test('cleanTextForSpeech strips markdown formatting for natural TTS', () => {
  const markdownText = `**Integrated Pest Management (IPM) for Cotton:**
1. *Pheromone Traps:* Install 5 traps per acre.
2. **Neem-Based Bio-Spray:** Spray 5% Neem extract.
# Conclusion
Always consult your local [KVK](https://kvk.icar.gov.in) officer.`;

  const cleaned = cleanTextForSpeech(markdownText);
  
  // Asserts asterisks and hashes are stripped
  assert.ok(!cleaned.includes('**'));
  assert.ok(!cleaned.includes('*Pheromone'));
  assert.ok(!cleaned.includes('#'));
  assert.ok(!cleaned.includes('[KVK]'));
  assert.ok(cleaned.includes('Integrated Pest Management (IPM) for Cotton'));
  assert.ok(cleaned.includes('Pheromone Traps: Install 5 traps per acre'));
});

test('cleanTextForSpeech handles empty or null strings gracefully', () => {
  assert.equal(cleanTextForSpeech(''), '');
  // @ts-expect-error test invalid input
  assert.equal(cleanTextForSpeech(null), '');
});
