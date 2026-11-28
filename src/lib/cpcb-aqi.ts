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
    description: 'Affects healthy people and seriously impacts those with existing diseases. Emergency conditions.',
    healthAdvisory: 'Health warning of emergency conditions. The entire population is likely to be affected. Keep windows closed.',
    vulnerableAdvisory: 'Remain indoors with clean-air filtration. Do not burn anything indoors. Seek prompt medical care for chest tightness or wheezing.',
  },
};

export function getCpcbBand(aqi: number): AqiBandInfo {
  const bounded = Math.max(0, Math.min(500, Math.round(aqi)));
  if (bounded <= 50) return CPCB_BANDS.good;
  if (bounded <= 100) return CPCB_BANDS.satisfactory;
  if (bounded <= 200) return CPCB_BANDS.moderate;
  if (bounded <= 300) return CPCB_BANDS.poor;
  if (bounded <= 400) return CPCB_BANDS.very_poor;
  return CPCB_BANDS.severe;
}

// CPCB Sub-index calculation helper
interface Breakpoint {
  cLow: number;
  cHigh: number;
  iLow: number;
  iHigh: number;
}

const BREAKPOINTS: Record<keyof PollutantValues, Breakpoint[]> = {
  pm25: [
    { cLow: 0, cHigh: 30, iLow: 0, iHigh: 50 },
    { cLow: 31, cHigh: 60, iLow: 51, iHigh: 100 },
    { cLow: 61, cHigh: 90, iLow: 101, iHigh: 200 },
    { cLow: 91, cHigh: 120, iLow: 201, iHigh: 300 },
    { cLow: 121, cHigh: 250, iLow: 301, iHigh: 400 },
    { cLow: 251, cHigh: 500, iLow: 401, iHigh: 500 },
  ],
  pm10: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 51, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 101, cHigh: 250, iLow: 101, iHigh: 200 },
    { cLow: 251, cHigh: 350, iLow: 201, iHigh: 300 },
    { cLow: 351, cHigh: 430, iLow: 301, iHigh: 400 },
    { cLow: 431, cHigh: 600, iLow: 401, iHigh: 500 },
  ],
  no2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 41, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 81, cHigh: 180, iLow: 101, iHigh: 200 },
    { cLow: 181, cHigh: 280, iLow: 201, iHigh: 300 },
    { cLow: 281, cHigh: 400, iLow: 301, iHigh: 400 },
    { cLow: 401, cHigh: 800, iLow: 401, iHigh: 500 },
  ],
  o3: [
    { cLow: 0, cHigh: 50, iLow: 0, iHigh: 50 },
    { cLow: 51, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 101, cHigh: 168, iLow: 101, iHigh: 200 },
    { cLow: 169, cHigh: 208, iLow: 201, iHigh: 300 },
    { cLow: 209, cHigh: 748, iLow: 301, iHigh: 400 },
    { cLow: 749, cHigh: 1000, iLow: 401, iHigh: 500 },
  ],
  so2: [
    { cLow: 0, cHigh: 40, iLow: 0, iHigh: 50 },
    { cLow: 41, cHigh: 80, iLow: 51, iHigh: 100 },
    { cLow: 81, cHigh: 380, iLow: 101, iHigh: 200 },
    { cLow: 381, cHigh: 800, iLow: 201, iHigh: 300 },
    { cLow: 801, cHigh: 1600, iLow: 301, iHigh: 400 },
    { cLow: 1601, cHigh: 2500, iLow: 401, iHigh: 500 },
  ],
  co: [
    { cLow: 0, cHigh: 1.0, iLow: 0, iHigh: 50 },
    { cLow: 1.1, cHigh: 2.0, iLow: 51, iHigh: 100 },
    { cLow: 2.1, cHigh: 10.0, iLow: 101, iHigh: 200 },
    { cLow: 10.1, cHigh: 17.0, iLow: 201, iHigh: 300 },
    { cLow: 17.1, cHigh: 34.0, iLow: 301, iHigh: 400 },
    { cLow: 34.1, cHigh: 50.0, iLow: 401, iHigh: 500 },
  ],
};

function calculateSubIndex(concentration: number, pollutantKey: keyof PollutantValues): number {
  if (concentration === undefined || concentration === null || isNaN(concentration) || concentration < 0) {
    return 0;
  }
  const bps = BREAKPOINTS[pollutantKey];
  for (const bp of bps) {
    if (concentration <= bp.cHigh) {
      const idx = ((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (concentration - bp.cLow) + bp.iLow;
      return Math.round(idx);
    }
  }
  // Above max breakpoint
  return 500;
}

export function calculateCpcbOverallAqi(pollutants: PollutantValues): {
  aqi: number;
  dominantPollutant: keyof PollutantValues;
  subIndices: Record<keyof PollutantValues, number>;
} {
  const subIndices: Record<keyof PollutantValues, number> = {
    pm25: calculateSubIndex(pollutants.pm25, 'pm25'),
    pm10: calculateSubIndex(pollutants.pm10, 'pm10'),
    no2: calculateSubIndex(pollutants.no2, 'no2'),
    o3: calculateSubIndex(pollutants.o3, 'o3'),
    so2: calculateSubIndex(pollutants.so2, 'so2'),
    co: pollutants.co !== undefined ? calculateSubIndex(pollutants.co, 'co') : 0,
  };

  let maxAqi = 0;
  let dominant: keyof PollutantValues = 'pm25';

  // Per CPCB standard, AQI is the maximum of the sub-indices, provided at least PM2.5 or PM10 is monitored
  for (const [key, val] of Object.entries(subIndices)) {
    if (val > maxAqi) {
      maxAqi = val;
      dominant = key as keyof PollutantValues;
    }
  }

  return {
    aqi: maxAqi,
    dominantPollutant: dominant,
    subIndices,
  };
}
