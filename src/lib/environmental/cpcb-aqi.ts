import type { AqiBandInfo, AqiBandKey, PollutantValues } from '@/types';

export const CPCB_BANDS: Record<AqiBandKey, AqiBandInfo> = {
  good: {
    key: 'good',
    min: 0,
    max: 50,
    label: 'Good',
    hindiLabel: 'अच्छा',
    color: '#16a34a',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-500',
    textColor: 'text-emerald-700 dark:text-emerald-300',
    patternHint: '●',
    description: 'Minimal impact on health. Clean ambient air suitable for all normal activities.',
    healthAdvisory: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
    vulnerableAdvisory: 'Safe for infants, elderly, and those with respiratory sensitivities.',
  },
  satisfactory: {
    key: 'satisfactory',
    min: 51,
    max: 100,
    label: 'Satisfactory',
    hindiLabel: 'संतोषजनक',
    color: '#84cc16',
    bgColor: 'bg-lime-50 dark:bg-lime-950/40',
    borderColor: 'border-lime-500',
    textColor: 'text-lime-700 dark:text-lime-300',
    patternHint: '◐',
    description: 'Minor breathing discomfort to sensitive people.',
    healthAdvisory: 'Acceptable air quality. Unusually sensitive individuals may notice mild irritation.',
    vulnerableAdvisory: 'Children and adults with asthma should monitor symptoms during prolonged outdoor exertion.',
  },
  moderate: {
    key: 'moderate',
    min: 101,
    max: 200,
    label: 'Moderate',
    hindiLabel: 'मध्यम',
    color: '#eab308',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-500',
    textColor: 'text-amber-700 dark:text-amber-300',
    patternHint: '▲',
    description: 'Breathing discomfort to the people with lungs, asthma and heart diseases.',
    healthAdvisory: 'Active children and adults with respiratory diseases should limit prolonged outdoor exertion.',
    vulnerableAdvisory: 'Sensitive groups should reduce heavy outdoor exercise; keep reliever inhalers accessible.',
  },
  poor: {
    key: 'poor',
    min: 201,
    max: 300,
    label: 'Poor',
    hindiLabel: 'खराब',
    color: '#f97316',
    bgColor: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-500',
    textColor: 'text-orange-700 dark:text-orange-300',
    patternHint: '◆',
    description: 'Breathing discomfort to most people on prolonged exposure.',
    healthAdvisory: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
    vulnerableAdvisory: 'Avoid prolonged outdoor physical exertion. Shift morning jogs indoors.',
  },
  very_poor: {
    key: 'very_poor',
    min: 301,
    max: 400,
    label: 'Very Poor',
    hindiLabel: 'बहुत खराब',
    color: '#dc2626',
    bgColor: 'bg-red-50 dark:bg-red-950/40',
    borderColor: 'border-red-500',
    textColor: 'text-red-700 dark:text-red-300',
    patternHint: '■',
    description: 'Respiratory illness on prolonged exposure. Pronounced effect on people with lung and heart diseases.',
    healthAdvisory: 'Health alert: The risk of health effects is increased for everyone. Outdoor activity should be minimized.',
    vulnerableAdvisory: 'Strictly avoid outdoor exercise. Children, pregnant women, and elderly should stay indoors. Wear well-fitted N95 masks if transit is necessary.',
  },
  severe: {
    key: 'severe',
    min: 401,
    max: 500,
    label: 'Severe',
    hindiLabel: 'गंभीर',
    color: '#7f1d1d',
    bgColor: 'bg-rose-100 dark:bg-rose-950/60',
    borderColor: 'border-rose-700',
    textColor: 'text-rose-900 dark:text-rose-200',
    patternHint: '✖',
    description: 'Affects healthy people and seriously impacts those with existing diseases. Emergency conditions.',
    healthAdvisory: 'Health warning of emergency conditions. The entire population is likely to be affected. Keep windows closed.',
    vulnerableAdvisory: 'Remain indoors with clean-air filtration. Do not burn anything indoors. Seek prompt medical care for chest tightness or wheezing.',
  },
};

export interface PollutantMetadata {
  key: keyof PollutantValues;
  name: string;
  unit: string;
  averagingPeriod: string;
  cpcb24hStandard: number;
  who2021Guideline: number;
  healthMeaning: string;
}

export const POLLUTANT_METADATA: Record<keyof PollutantValues, PollutantMetadata> = {
  pm25: {
    key: 'pm25',
    name: 'PM2.5 (Fine Particulate)',
    unit: 'µg/m³',
    averagingPeriod: '24-hour avg',
    cpcb24hStandard: 60,
    who2021Guideline: 15,
    healthMeaning: 'Microscopic particles (≤2.5 µm) that penetrate deep into lung alveoli and enter the bloodstream.',
  },
  pm10: {
    key: 'pm10',
    name: 'PM10 (Coarse Particulate)',
    unit: 'µg/m³',
    averagingPeriod: '24-hour avg',
    cpcb24hStandard: 100,
    who2021Guideline: 45,
    healthMeaning: 'Inhalable dust, road resuspension, and construction particles irritating upper airways.',
  },
  no2: {
    key: 'no2',
    name: 'NO₂ (Nitrogen Dioxide)',
    unit: 'µg/m³',
    averagingPeriod: '24-hour avg',
    cpcb24hStandard: 80,
    who2021Guideline: 25,
    healthMeaning: 'Traffic & combustion gas that inflames airway linings and worsens childhood asthma.',
  },
  o3: {
    key: 'o3',
    name: 'O₃ (Ground-Level Ozone)',
    unit: 'µg/m³',
    averagingPeriod: '8-hour avg',
    cpcb24hStandard: 100,
    who2021Guideline: 100,
    healthMeaning: 'Photochemical smog oxidant formed in afternoon sunlight; triggers chest tightness.',
  },
  so2: {
    key: 'so2',
    name: 'SO₂ (Sulphur Dioxide)',
    unit: 'µg/m³',
    averagingPeriod: '24-hour avg',
    cpcb24hStandard: 80,
    who2021Guideline: 40,
    healthMeaning: 'Industrial and coal combustion gas causing acute bronchoconstriction in asthmatics.',
  },
  co: {
    key: 'co',
    name: 'CO (Carbon Monoxide)',
    unit: 'mg/m³',
    averagingPeriod: '8-hour avg',
    cpcb24hStandard: 2.0,
    who2021Guideline: 4.0,
    healthMeaning: 'Incomplete combustion gas that reduces oxygen delivery to vital organs.',
  },
};

export function getCpcbBand(aqi: number): AqiBandInfo {
  const bounded = Math.max(0, Math.min(500, Math.round(Number.isFinite(aqi) ? aqi : 0)));
  if (bounded <= 50) return CPCB_BANDS.good;
  if (bounded <= 100) return CPCB_BANDS.satisfactory;
  if (bounded <= 200) return CPCB_BANDS.moderate;
  if (bounded <= 300) return CPCB_BANDS.poor;
  if (bounded <= 400) return CPCB_BANDS.very_poor;
  return CPCB_BANDS.severe;
}

interface Breakpoint {
  cLow: number;
  cHigh: number;
  iLow: number;
  iHigh: number;
}

// Continuous upper-bound CPCB NAQI Breakpoints (eliminates fractional gaps like 30.5)
const BREAKPOINTS: Record<keyof PollutantValues, Breakpoint[]> = {
  pm25: [
    { cLow: 0, cHigh: 30, iLow: 0, iHigh: 50 },
    { cLow: 30, cHigh: 60, iLow: 51, iHigh: 100 },
    { cLow: 60, cHigh: 90, iLow: 101, iHigh: 200 },
    { cLow: 90, cHigh: 120, iLow: 201, iHigh: 300 },
    { cLow: 120, cHigh: 250, iLow: 301, iHigh: 400 },
    { cLow: 250, cHigh: 500, iLow: 401, iHigh: 500 },
  ],
  pm10: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 50, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 100, cHigh: 250, iLow: 101, iHigh: 200 },
    { cLow: 250, cHigh: 350, iLow: 201, iHigh: 300 },
    { cLow: 350, cHigh: 430, iLow: 301, iHigh: 400 },
    { cLow: 430, cHigh: 600, iLow: 401, iHigh: 500 },
  ],
  no2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 40, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 80, cHigh: 180, iLow: 101, iHigh: 200 },
    { cLow: 180, cHigh: 280, iLow: 201, iHigh: 300 },
    { cLow: 280, cHigh: 400, iLow: 301, iHigh: 400 },
    { cLow: 400, cHigh: 800, iLow: 401, iHigh: 500 },
  ],
  o3: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 50, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 100, cHigh: 168, iLow: 101, iHigh: 200 },
    { cLow: 168, cHigh: 208, iLow: 201, iHigh: 300 },
    { cLow: 208, cHigh: 748, iLow: 301, iHigh: 400 },
    { cLow: 748, cHigh: 1000, iLow: 401, iHigh: 500 },
  ],
  so2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 40, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 80, cHigh: 380, iLow: 101, iHigh: 200 },
    { cLow: 380, cHigh: 800, iLow: 201, iHigh: 300 },
    { cLow: 800, cHigh: 1600, iLow: 301, iHigh: 400 },
    { cLow: 1600, cHigh: 2500, iLow: 401, iHigh: 500 },
  ],
  co: [
    { cLow: 0, cHigh: 1.0, iLow: 0, iHigh: 50 },
    { cLow: 1.0, cHigh: 2.0, iLow: 51, iHigh: 100 },
    { cLow: 2.0, cHigh: 10.0, iLow: 101, iHigh: 200 },
    { cLow: 10.0, cHigh: 17.0, iLow: 201, iHigh: 300 },
    { cLow: 17.0, cHigh: 34.0, iLow: 301, iHigh: 400 },
    { cLow: 34.0, cHigh: 50.0, iLow: 401, iHigh: 500 },
  ],
};

export function isValidConcentration(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0;
}

export function calculateSubIndex(concentration: number | undefined, pollutantKey: keyof PollutantValues): number {
  if (!isValidConcentration(concentration)) {
    return 0;
  }
  const bps = BREAKPOINTS[pollutantKey];
  for (const bp of bps) {
    if (concentration <= bp.cHigh) {
      const idx = ((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (concentration - bp.cLow) + bp.iLow;
      return Math.round(idx);
    }
  }
  return 500;
}

export function calculateCpcbOverallAqi(pollutants: Partial<PollutantValues>): {
  aqi: number;
  dominantPollutant: keyof PollutantValues;
  subIndices: Record<keyof PollutantValues, number>;
  validPollutantCount: number;
  insufficientData: boolean;
  sufficiencyNote?: string;
} {
  const keys: (keyof PollutantValues)[] = ['pm25', 'pm10', 'no2', 'o3', 'so2', 'co'];
  let validPollutantCount = 0;

  for (const k of keys) {
    if (isValidConcentration(pollutants[k])) {
      validPollutantCount++;
    }
  }

  const hasParticulate = isValidConcentration(pollutants.pm25) || isValidConcentration(pollutants.pm10);
  // Official CPCB rule: minimum 3 pollutants including PM2.5 or PM10
  const insufficientData = validPollutantCount < 3 || !hasParticulate;

  const subIndices: Record<keyof PollutantValues, number> = {
    pm25: calculateSubIndex(pollutants.pm25, 'pm25'),
    pm10: calculateSubIndex(pollutants.pm10, 'pm10'),
    no2: calculateSubIndex(pollutants.no2, 'no2'),
    o3: calculateSubIndex(pollutants.o3, 'o3'),
    so2: calculateSubIndex(pollutants.so2, 'so2'),
    co: calculateSubIndex(pollutants.co, 'co'),
  };

  let maxAqi = 0;
  let dominant: keyof PollutantValues = 'pm25';

  for (const [key, val] of Object.entries(subIndices)) {
    if (val > maxAqi) {
      maxAqi = val;
      dominant = key as keyof PollutantValues;
    }
  }

  let sufficiencyNote: string | undefined;
  if (insufficientData) {
    sufficiencyNote = !hasParticulate
      ? 'Insufficient particulate data (neither PM2.5 nor PM10 available). Indicative reading only.'
      : `Only ${validPollutantCount} valid pollutant(s) available; CPCB requires ≥3 pollutants including PM2.5 or PM10 for official NAQI.`;
  }

  return {
    aqi: maxAqi,
    dominantPollutant: dominant,
    subIndices,
    validPollutantCount,
    insufficientData,
    sufficiencyNote,
  };
}
