/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiAI - Pure Rule-Based Irrigation Calculation Engine
 * Designed for clear academic explanation during viva presentation.
 * Evaluates crop water requirements based on crop coefficient (Kc),
 * growth stage, soil water retention capacity, and days since last precipitation.
 */

export interface IrrigationInput {
  crop: 'cotton' | 'groundnut' | 'wheat' | 'tomato' | 'paddy';
  stage: 'seedling' | 'vegetative' | 'flowering' | 'harvest';
  soilType: 'sandy' | 'loamy' | 'clay';
  daysSinceRain: number;
  rainForecastIn48h?: boolean;
}

export interface IrrigationRecommendation {
  litresPerAcreMin: number;
  litresPerAcreMax: number;
  litresPerAcreFormatted: string;
  bestTimeOfDay: string;
  skipIrrigation: boolean;
  alertNote: string;
  soilMoistureStatus: 'dry' | 'optimal' | 'saturated';
  plantVisualState: 'wilted' | 'healthy' | 'stressed';
  targetWaterLevel: number; // 0.0 (bone dry) to 1.0 (submerged)
  explanation: string;
}

// Baseline daily water requirement in litres/acre by crop
const BASE_CROP_WATER_NEEDS: Record<IrrigationInput['crop'], number> = {
  cotton: 16000,
  groundnut: 14000,
  wheat: 15000,
  tomato: 18000,
  paddy: 28000, // Flooded crop
};

// Stage multiplication factors (evapotranspiration demand)
const STAGE_MULTIPLIERS: Record<IrrigationInput['stage'], number> = {
  seedling: 0.65,    // Shallow roots, low leaf area
  vegetative: 1.0,   // Rapid foliage growth
  flowering: 1.35,   // Critical peak water demand period
  harvest: 0.5,      // Maturity stage, reduce watering to prevent rot
};

// Soil texture retention adjustments
// Sandy soils drain quickly -> need frequent smaller doses (+15% required volume)
// Clay soils retain moisture longer -> lower dose needed (-15% volume)
const SOIL_MULTIPLIERS: Record<IrrigationInput['soilType'], number> = {
  sandy: 1.15,
  loamy: 1.0,
  clay: 0.85,
};

export function calculateIrrigationRecommendation(input: IrrigationInput): IrrigationRecommendation {
  const { crop, stage, soilType, daysSinceRain, rainForecastIn48h = false } = input;

  // Viva Rule 1: Immediate rain forecast or recent heavy rain (< 2 days)
  if (rainForecastIn48h) {
    return {
      litresPerAcreMin: 0,
      litresPerAcreMax: 0,
      litresPerAcreFormatted: '0 L / acre (Skip)',
      bestTimeOfDay: 'Hold irrigation until rain passes',
      skipIrrigation: true,
      alertNote: 'Rain forecast in the next 48 hours. Postpone irrigation to save water and prevent root asphyxiation.',
      soilMoistureStatus: 'optimal',
      plantVisualState: 'healthy',
      targetWaterLevel: 0.6,
      explanation: 'Viva Rule 1: Pre-monsoon / forecast conservation override active.'
    };
  }

  if (daysSinceRain <= 1) {
    return {
      litresPerAcreMin: 0,
      litresPerAcreMax: 0,
      litresPerAcreFormatted: '0 L / acre (Hold)',
      bestTimeOfDay: 'Not required today',
      skipIrrigation: true,
      alertNote: 'Recent rain detected within the last 24 hours. Soil profile retains adequate moisture.',
      soilMoistureStatus: 'saturated',
      plantVisualState: 'healthy',
      targetWaterLevel: 0.85,
      explanation: 'Viva Rule 2: Soil saturation limit observed from recent rain event.'
    };
  }

  // Viva Rule 2: Calculate base volumetric requirement
  const baseLiters = BASE_CROP_WATER_NEEDS[crop] || 15000;
  const stageFactor = STAGE_MULTIPLIERS[stage] || 1.0;
  const soilFactor = SOIL_MULTIPLIERS[soilType] || 1.0;

  // Days factor: accumulation of moisture depletion
  // Dry threshold increases if rain has been absent for more than 4 days
  let depletionFactor = 1.0;
  if (daysSinceRain >= 6) {
    depletionFactor = 1.35; // Severe depletion
  } else if (daysSinceRain >= 4) {
    depletionFactor = 1.15; // Moderate depletion
  } else {
    depletionFactor = 0.9;  // Light depletion
  }

  const calculatedDemand = Math.round(baseLiters * stageFactor * soilFactor * depletionFactor);
  const minLiters = Math.round(calculatedDemand * 0.9 / 500) * 500;
  const maxLiters = Math.round(calculatedDemand * 1.1 / 500) * 500;

  // Viva Rule 3: Soil moisture status determination
  let soilMoistureStatus: 'dry' | 'optimal' | 'saturated' = 'optimal';
  let plantVisualState: 'wilted' | 'healthy' | 'stressed' = 'healthy';
  let targetWaterLevel = 0.5;

  if (daysSinceRain >= 5) {
    soilMoistureStatus = 'dry';
    plantVisualState = stage === 'flowering' ? 'wilted' : 'stressed';
    targetWaterLevel = 0.2;
  } else if (daysSinceRain <= 2) {
    soilMoistureStatus = 'optimal';
    plantVisualState = 'healthy';
    targetWaterLevel = 0.7;
  } else {
    soilMoistureStatus = 'optimal';
    plantVisualState = 'healthy';
    targetWaterLevel = 0.5;
  }

  // Best time recommendation based on evapotranspiration
  const bestTimeOfDay = 'Early Morning (6:00 AM – 8:30 AM) or Late Evening (5:30 PM – 7:00 PM)';

  // Contextual alert note
  let alertNote = '';
  if (stage === 'flowering') {
    alertNote = 'Critical flowering stage: Moisture stress now directly damages pollination and pod yield.';
  } else if (soilType === 'sandy') {
    alertNote = 'Sandy soil has high drainage: Apply in 2 split doses to prevent nutrient leaching.';
  } else if (soilType === 'clay') {
    alertNote = 'Clay soil holds water longer: Avoid over-irrigation to avert standing water and root rot.';
  } else {
    alertNote = 'Standard drip / furrow schedule recommended based on current soil parameters.';
  }

  return {
    litresPerAcreMin: minLiters,
    litresPerAcreMax: maxLiters,
    litresPerAcreFormatted: `${minLiters.toLocaleString('en-IN')} – ${maxLiters.toLocaleString('en-IN')} L / acre`,
    bestTimeOfDay,
    skipIrrigation: false,
    alertNote,
    soilMoistureStatus,
    plantVisualState,
    targetWaterLevel,
    explanation: `Calculated from crop demand (${crop}), stage multiplier (${stageFactor}x), soil factor (${soilFactor}x), and depletion for ${daysSinceRain} days.`
  };
}
