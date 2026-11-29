import type { IndoorRoomConfig, PurifierFilterTracker } from '@/types';

export interface CadrCalculationResult {
  areaSqFt: number;
  ceilingHeightFt: number;
  volumeCubicFeet: number;
  volumeCubicMeters: number;
  targetAch: number;
  requiredCadrM3h: number;
  requiredCadrCfm: number;
  assumptions: string;
}

/**
 * Calculates required Clean Air Delivery Rate (CADR) for a room.
 * Formula: Required CADR (m³/h) = Room Volume (m³) × Desired Air Changes per Hour (ACH)
 * 1 sq ft * 1 ft = 0.0283168 m³
 */
export function calculateRequiredCadr(
  areaSqFt: number,
  ceilingHeightFt: number = 9,
  targetAch: number = 4.8
): CadrCalculationResult {
  const safeArea = Math.max(40, Math.min(2500, areaSqFt || 150));
  const safeHeight = Math.max(7, Math.min(20, ceilingHeightFt || 9));
  const safeAch = Math.max(2, Math.min(8, targetAch || 4.8));

  const volumeCubicFeet = Math.round(safeArea * safeHeight);
  const volumeCubicMeters = Number((volumeCubicFeet * 0.0283168).toFixed(1));
  const requiredCadrM3h = Math.round(volumeCubicMeters * safeAch);
  const requiredCadrCfm = Math.round(requiredCadrM3h / 1.699);

  return {
    areaSqFt: safeArea,
    ceilingHeightFt: safeHeight,
    volumeCubicFeet,
    volumeCubicMeters,
    targetAch: safeAch,
    requiredCadrM3h,
    requiredCadrCfm,
    assumptions: `Assumes ${safeAch} Air Changes/Hour (AHAM standard for severe smog/allergy relief) with sealed doors/windows. 1 m³/h ≈ 0.588 CFM.`,
  };
}

export interface RoomAssessmentScore {
  score: number;
  positiveFactors: string[];
  deductions: string[];
  missingMeasurements: string[];
  isMeasuredIndoorData: false;
  label: string;
}

export function evaluateRoomAssessment(room: IndoorRoomConfig, outdoorAqi: number): RoomAssessmentScore {
  let score = 100;
  const positiveFactors: string[] = [];
  const deductions: string[] = [];

  if (room.sources.tobaccoSmoke) {
    score -= 35;
    deductions.push('Indoor tobacco smoke (-35 pts): High PM2.5 & carcinogen load.');
  }
  if (room.sources.cookingSmoke && room.ventilationType !== 'exhaust_fan') {
    score -= 22;
    deductions.push('Unvented cooking smoke (-22 pts): Missing active exhaust extraction.');
  } else if (room.type === 'kitchen' && room.ventilationType === 'exhaust_fan') {
    positiveFactors.push('Active kitchen exhaust extraction present.');
  }
  if (room.sources.incenseOrCoils) {
    score -= 20;
    deductions.push('Incense or mosquito coil combustion (-20 pts): Significant indoor PM2.5 source.');
  }
  if (room.sources.chemicalCleaners) {
    score -= 8;
    deductions.push('Fragranced/VOC chemical sprays (-8 pts).');
  }
  if (room.sources.dustResuspension) {
    score -= 8;
    deductions.push('Dry sweeping/dust resuspension (-8 pts).');
  }
  if (room.sources.moistureMould) {
    score -= 12;
    deductions.push('Dampness or visible mould risk (-12 pts).');
  }
  if (room.sources.outdoorInfiltration && outdoorAqi > 200) {
    score -= 15;
    deductions.push('Drafty seals during high outdoor AQI > 200 (-15 pts).');
  }

  if (room.hasAirPurifier) {
    const cadrCheck = calculateRequiredCadr(room.areaSqFt, room.ceilingHeightFt, 4);
    if (room.purifierCadrM3h && room.purifierCadrM3h >= cadrCheck.requiredCadrM3h) {
      score = Math.min(100, score + 10);
      positiveFactors.push(`HEPA purifier CADR (${room.purifierCadrM3h} m³/h) meets 4+ ACH for room size.`);
    } else {
      positiveFactors.push('HEPA air purifier active (verify CADR matches room volume).');
    }
  } else if (outdoorAqi > 250) {
    score -= 10;
    deductions.push('No mechanical HEPA filtration during severe outdoor smog (-10 pts).');
  }

  const bounded = Math.max(5, Math.min(100, score));
  const label =
    bounded >= 80
      ? 'Strong Clean-Air Readiness'
      : bounded >= 55
      ? 'Moderate Protection (Improvements Available)'
      : 'High Indoor Source Burden';

  return {
    score: bounded,
    positiveFactors,
    deductions,
    missingMeasurements: [
      'Direct indoor PM2.5 (µg/m³) laser sensor reading',
      'Indoor CO₂ (ppm) ventilation adequacy sensor reading',
    ],
    isMeasuredIndoorData: false,
    label,
  };
}

export function getFilterStatus(tracker: PurifierFilterTracker): {
  daysElapsed: number;
  daysRemaining: number;
  percentUsed: number;
  status: 'Good' | 'Inspect Soon' | 'Replace Due';
} {
  const installedMs = new Date(tracker.installedDate).getTime();
  const nowMs = Date.now();
  const daysElapsed = Math.max(0, Math.floor((nowMs - installedMs) / (1000 * 60 * 60 * 24)));
  const daysRemaining = tracker.replacementIntervalDays - daysElapsed;
  const percentUsed = Math.min(100, Math.round((daysElapsed / Math.max(1, tracker.replacementIntervalDays)) * 100));

  const status =
    daysRemaining <= 0 ? 'Replace Due' : daysRemaining <= 21 ? 'Inspect Soon' : 'Good';

  return { daysElapsed, daysRemaining, percentUsed, status };
}

export interface DiyCorsiRosenthalResult {
  cadrCfm: number;
  cadrM3h: number;
  achieveAch: number;
  minutesPerAirChange: number;
}

/**
 * Calculate Clean Air Delivery Rate (CADR) for a DIY Corsi-Rosenthal MERV-13 box fan filter.
 */
export function calcCorsiRosenthalCadr(
  roomVolumeM3: number = 40,
  fanCfm: number = 400,
  filterEfficiency: number = 0.95
): DiyCorsiRosenthalResult {
  const safeVol = Math.max(10, roomVolumeM3 || 40);
  const cadrCfm = Math.round(fanCfm * filterEfficiency);
  const cadrM3h = Math.round(cadrCfm * 1.69901);
  const achieveAch = Number((cadrM3h / safeVol).toFixed(1));
  const minutesPerAirChange = Number((60 / Math.max(0.1, achieveAch)).toFixed(1));

  return { cadrCfm, cadrM3h, achieveAch, minutesPerAirChange };
}

export interface VerifiedIaqHack {
  title: string;
  tag: string;
  description: string;
  steps: string[];
  cost: string;
}

export function getVerifiedIaqHacks(roomVolumeM3: number = 40): VerifiedIaqHack[] {
  const cr = calcCorsiRosenthalCadr(roomVolumeM3);
  return [
    {
      title: 'DIY Corsi-Rosenthal MERV-13 Box Filter',
      tag: `Est. CADR: ${cr.cadrCfm} CFM (${cr.cadrM3h} m³/h)`,
      description: `Delivers ~${cr.achieveAch} ACH (~1 air change every ${cr.minutesPerAirChange} min) for a ${roomVolumeM3} m³ room at a fraction of commercial purifier cost.`,
      steps: [
        'Use a standard 20" box fan and four 20×20×2" MERV-13 pleated HVAC filters.',
        'Tape the four filters into a cube with airflow arrows pointing inward.',
        'Seal a cardboard base on the bottom and tape the fan blowing upward on top.',
      ],
      cost: '₹3,000 – ₹4,500',
    },
    {
      title: 'Strategic 4-ACH Inversion-Aligned Ventilation',
      tag: 'Thermal Inversion Protocol',
      description: 'Flush indoor CO₂ without pulling in peak nocturnal/morning smog.',
      steps: [
        'Keep exterior windows shut between 05:00–10:00 and after 19:00.',
        'Cross-ventilate briefly for 15 minutes during 13:30–15:30 thermal mixing.',
        'Run HEPA/DIY filtration on high for 30 minutes immediately after closing windows.',
      ],
      cost: 'Free',
    },
    {
      title: 'Myth Buster: Houseplants vs PM2.5 Smog',
      tag: 'Scientific Fact Check',
      description: 'Potted houseplants do NOT meaningfully filter fine PM2.5 particulates.',
      steps: [
        'NASA clean-air studies tested VOCs in tiny sealed chambers, not urban PM2.5 smog.',
        'Rely on mechanical MERV-13/HEPA filtration during high-AQI episodes.',
      ],
      cost: 'Saves money',
    },
  ];
}

