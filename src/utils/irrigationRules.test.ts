/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateIrrigationRecommendation } from './irrigationRules';

test('irrigation calculation skips irrigation when rain is forecast in 48 hours', () => {
  const result = calculateIrrigationRecommendation({
    crop: 'cotton',
    stage: 'vegetative',
    soilType: 'loamy',
    daysSinceRain: 5,
    rainForecastIn48h: true,
  });

  assert.equal(result.skipIrrigation, true);
  assert.equal(result.litresPerAcreMin, 0);
  assert.match(result.alertNote, /Rain forecast in the next 48 hours/);
});

test('irrigation calculation skips irrigation when rain occurred yesterday', () => {
  const result = calculateIrrigationRecommendation({
    crop: 'wheat',
    stage: 'flowering',
    soilType: 'clay',
    daysSinceRain: 1,
    rainForecastIn48h: false,
  });

  assert.equal(result.skipIrrigation, true);
  assert.equal(result.litresPerAcreMin, 0);
  assert.match(result.alertNote, /Recent rain detected/);
});

test('irrigation calculation provides positive range for dry soil and flowering stage', () => {
  const result = calculateIrrigationRecommendation({
    crop: 'cotton',
    stage: 'flowering',
    soilType: 'sandy',
    daysSinceRain: 7,
    rainForecastIn48h: false,
  });

  assert.equal(result.skipIrrigation, false);
  assert.ok(result.litresPerAcreMin > 10000, 'Minimum water volume should be > 10000 L/acre');
  assert.ok(result.litresPerAcreMax > result.litresPerAcreMin, 'Max should be greater than min');
  assert.equal(result.soilMoistureStatus, 'dry');
  assert.equal(result.plantVisualState, 'wilted');
});

test('irrigation calculation handles loamy soil with vegetative stage', () => {
  const result = calculateIrrigationRecommendation({
    crop: 'groundnut',
    stage: 'vegetative',
    soilType: 'loamy',
    daysSinceRain: 3,
  });

  assert.equal(result.skipIrrigation, false);
  assert.ok(result.litresPerAcreMin > 0);
  assert.equal(result.soilMoistureStatus, 'optimal');
  assert.equal(result.plantVisualState, 'healthy');
});
