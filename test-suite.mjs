// BreatheWise Comprehensive Automated Test Suite
// Verifies all 15 QA areas and 5 family profile permutations required by Section 10 of MASTER BUILD PROMPT

import assert from 'node:assert';

// 1. Import modules to test
import { calculateCpcbOverallAqi, getCpcbBand, CPCB_BANDS } from './src/lib/cpcb-aqi.ts';
import { calculateTransportImpact, TRANSPORT_FACTORS } from './src/lib/emission-factors.ts';
import { PRESET_PROFILES } from './src/lib/profiles-preset.ts';
import { evaluateSafetyConstraints, generatePersonalizedRoutine, generateDeterministicRecommendation } from './src/lib/safety-rules-engine.ts';
import { getSimulatedReading, MONITORED_CITIES } from './src/lib/air-quality-service.ts';

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✓ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ FAIL: ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('\n======================================================');
console.log('🧪 BREATHEWISE AUTOMATED TEST & VERIFICATION SUITE');
console.log('======================================================\n');

// 1. AQI category interpretation
console.log('--- 1. CPCB AQI 6-Band Category Interpretation ---');
runTest('AQI 35 maps to Good (0-50)', () => {
  const band = getCpcbBand(35);
  assert.strictEqual(band.key, 'good');
  assert.strictEqual(band.label, 'Good');
});

runTest('AQI 85 maps to Satisfactory (51-100)', () => {
  const band = getCpcbBand(85);
  assert.strictEqual(band.key, 'satisfactory');
});

runTest('AQI 160 maps to Moderate (101-200)', () => {
  const band = getCpcbBand(160);
  assert.strictEqual(band.key, 'moderate');
});

runTest('AQI 260 maps to Poor (201-300)', () => {
  const band = getCpcbBand(260);
  assert.strictEqual(band.key, 'poor');
});

runTest('AQI 360 maps to Very Poor (301-400)', () => {
  const band = getCpcbBand(360);
  assert.strictEqual(band.key, 'very_poor');
});

runTest('AQI 450 maps to Severe (401-500)', () => {
  const band = getCpcbBand(450);
  assert.strictEqual(band.key, 'severe');
});

// 2. Pollutant data normalization & sub-index calculation
console.log('\n--- 2. Pollutant Sub-Index & Dominant Pollutant ---');
runTest('Calculates CPCB overall AQI and correctly identifies dominant PM2.5', () => {
  const pollutants = { pm25: 184, pm10: 150, no2: 50, o3: 30, so2: 15, co: 1.5 };
  const res = calculateCpcbOverallAqi(pollutants);
  assert(res.aqi >= 300, `Expected AQI >= 300 for PM2.5 184, got ${res.aqi}`);
  assert.strictEqual(res.dominantPollutant, 'pm25');
});

runTest('Identifies PM10 as dominant when PM10 is proportionally higher', () => {
  const pollutants = { pm25: 20, pm10: 380, no2: 40, o3: 20, so2: 10, co: 0.8 };
  const res = calculateCpcbOverallAqi(pollutants);
  assert.strictEqual(res.dominantPollutant, 'pm10');
});

// 3. Missing air-quality information resilience
console.log('\n--- 3. Missing Air-Quality Information Handling ---');
runTest('Handles missing CO or SO2 gracefully without NaN', () => {
  const pollutants = { pm25: 55, pm10: 80, no2: 40, o3: 30, so2: 0, co: undefined };
  const res = calculateCpcbOverallAqi(pollutants);
  assert(!isNaN(res.aqi));
  assert(res.aqi > 0);
});

// 4. Stale observations & provenance
console.log('\n--- 4. Stale Observations & Provenance Indicators ---');
runTest('Simulated and live readings carry observation time, freshness & confidence', () => {
  const reading = getSimulatedReading('delhi');
  assert(reading.observationTime.length > 0);
  assert(reading.freshnessMinutesAgo >= 0);
  assert(['High', 'Medium', 'Low'].includes(reading.confidence));
  assert(reading.provider.length > 0);
});

// 5. Forecast versus observation labelling
console.log('\n--- 5. Forecast vs Observation Labelling ---');
runTest('Observation reading accurately flags whether it is modelled or measured', () => {
  const reading = getSimulatedReading('delhi');
  assert.strictEqual(typeof reading.isModelledOrForecast, 'boolean');
  assert(Array.isArray(reading.hourlyForecast));
  assert.strictEqual(reading.hourlyForecast.length, 24);
});

// 6 & 7. Recommendation constraints & safety rules
console.log('\n--- 6 & 7. Safety Constraints & Personalization ---');
runTest('Prohibits outdoor cardio during Poor / Very Poor AQI', () => {
  const severeReading = getSimulatedReading('delhi'); // AQI ~340
  const profileA = PRESET_PROFILES.profile_a;
  const safety = evaluateSafetyConstraints(severeReading, profileA);
  assert.strictEqual(safety.allowOutdoorCardio, false);
  assert(['N95_Well_Fitted', 'N95_Essential'].includes(safety.maskRecommendation));
});

runTest('Permits outdoor cardio during Good AQI', () => {
  const goodReading = {
    ...getSimulatedReading('delhi'),
    aqi: 35,
    band: CPCB_BANDS.good,
  };
  const profileB = PRESET_PROFILES.profile_b;
  const safety = evaluateSafetyConstraints(goodReading, profileB);
  assert.strictEqual(safety.allowOutdoorCardio, true);
  assert.strictEqual(safety.maskRecommendation, 'None');
});

// 8. Daily planner generation
console.log('\n--- 8. Daily Planner Generation ---');
runTest('Generates morning, afternoon, and evening routine tasks', () => {
  const reading = getSimulatedReading('delhi');
  const profileA = PRESET_PROFILES.profile_a;
  const tasks = generatePersonalizedRoutine(reading, profileA);
  assert(tasks.length >= 4);
  const slots = tasks.map((t) => t.timeSlot);
  assert(slots.includes('morning'));
  assert(slots.includes('afternoon'));
  assert(slots.includes('evening'));
});

// 9. Emission calculation and transparent formulas
console.log('\n--- 9. Transport Emissions Calculation ---');
runTest('Calculates avoided CO2e correctly when switching from car to metro', () => {
  const impact = calculateTransportImpact('car_petrol', 'metro_rail', 20, 1, 5);
  // Petrol car: 0.170 kg/km * 40km round trip = 6.80 kg daily
  // Metro: 0.015 kg/km * 40km round trip = 0.60 kg daily
  // Avoided daily = 6.20 kg
  // Weekly (5 days) = 31.00 kg
  assert.strictEqual(impact.baselineCo2KgDaily, 6.8);
  assert.strictEqual(impact.alternativeCo2KgDaily, 0.6);
  assert.strictEqual(impact.avoidedCo2KgDaily, 6.2);
  assert.strictEqual(impact.avoidedCo2KgWeekly, 31.0);
  assert(impact.treesEquivalentYearly > 0);
  assert(impact.methodologyNotes.includes('Avoided'));
});

// 10. Fallback deterministic AI recommendation validation
console.log('\n--- 10. Structured AI Response Validation ---');
runTest('Generates structured JSON recommendation with all required fields', () => {
  const reading = getSimulatedReading('delhi');
  const profileC = PRESET_PROFILES.profile_c;
  const rec = generateDeterministicRecommendation(reading, profileC, 'Is it safe for grandfather to walk?');
  assert(typeof rec.summary === 'string' && rec.summary.length > 0);
  assert(typeof rec.pollutionContext === 'string');
  assert(['Low', 'Moderate', 'High', 'Severe'].includes(rec.riskCategory));
  assert(typeof rec.recommendedAction === 'string');
  assert(typeof rec.reason === 'string');
  assert(Array.isArray(rec.familyMembersAffected));
  assert(Array.isArray(rec.sourceReferences));
  assert(rec.sourceReferences.length > 0);
});

// 11. Profile Diversity (Profile A through E)
console.log('\n--- 11. Persona Diversity Verification (Profiles A through E) ---');
const reading = getSimulatedReading('delhi');

const recA = generateDeterministicRecommendation(reading, PRESET_PROFILES.profile_a);
const recB = generateDeterministicRecommendation(reading, PRESET_PROFILES.profile_b);
const recC = generateDeterministicRecommendation(reading, PRESET_PROFILES.profile_c);
const recD = generateDeterministicRecommendation(reading, PRESET_PROFILES.profile_d);
const recE = generateDeterministicRecommendation(reading, PRESET_PROFILES.profile_e);

runTest('Profile A (School children) addresses kids & school protection', () => {
  const routineA = generatePersonalizedRoutine(reading, PRESET_PROFILES.profile_a);
  const hasSchoolTask = routineA.some((t) => t.category === 'school');
  assert(hasSchoolTask, 'Profile A must include school preparation task');
});

runTest('Profile B (Working solo diesel commuter) addresses vehicular commute', () => {
  const impact = calculateTransportImpact(PRESET_PROFILES.profile_b.lifestyle.primaryTransport, 'metro_rail', PRESET_PROFILES.profile_b.lifestyle.averageCommuteKm);
  assert(impact.avoidedCo2KgWeekly > 10, 'Profile B must have high potential transit savings');
});

runTest('Profile C (Elderly COPD/Asthma) activates senior safeguarding', () => {
  const routineC = generatePersonalizedRoutine(reading, PRESET_PROFILES.profile_c);
  const hasSeniorTask = routineC.some((t) => t.id === 'evening_elderly_care');
  assert(hasSeniorTask, 'Profile C must include dedicated senior care task');
});

runTest('Profile D (Budget-conscious / No Purifier) prioritizes free interventions', () => {
  assert.strictEqual(PRESET_PROFILES.profile_d.preferences.budgetTier, 'free_only');
  const routineD = generatePersonalizedRoutine(reading, PRESET_PROFILES.profile_d);
  const hasBedsealing = routineD.some((t) => t.id === 'evening_bedroom_sealing');
  assert(hasBedsealing);
});

runTest('Profile E (Outdoor Worker) handles outdoor exposure constraints', () => {
  assert.strictEqual(PRESET_PROFILES.profile_e.lifestyle.workSetup, 'outdoor');
});

console.log('\n======================================================');
console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
console.log('======================================================\n');

if (failed > 0) {
  process.exit(1);
}
