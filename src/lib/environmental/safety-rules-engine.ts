import type { AirQualityReading, DailyRoutineTask, FamilyProfile, StructuredAiRecommendation } from '@/types';
import { getCpcbBand } from './cpcb-aqi';

export interface SafetyConstraints {
  allowOutdoorCardio: boolean;
  allowOutdoorWalking: boolean;
  schoolOutdoorPlaySafe: boolean;
  vulnerableStayIndoors: boolean;
  maskRecommendation: 'None' | 'Optional' | 'N95_Well_Fitted' | 'N95_Essential';
  ventilationWindowTime: string;
  ventilationRecommendation: string;
  indoorPurifierGuidance: string;
  criticalHealthAlert?: string;
}

export function evaluateSafetyConstraints(
  reading: AirQualityReading,
  profile: FamilyProfile
): SafetyConstraints {
  const aqi = reading.aqi;
  const hasVulnerable = profile.composition.hasVulnerableMembers || profile.composition.elderly > 0 || profile.composition.children > 0;

  let allowOutdoorCardio = false;
  let allowOutdoorWalking = false;
  let schoolOutdoorPlaySafe = false;
  let vulnerableStayIndoors = false;
  let maskRecommendation: SafetyConstraints['maskRecommendation'] = 'None';
  let ventilationWindowTime = '1:30 PM - 3:30 PM';
  let ventilationRecommendation = '';
  let indoorPurifierGuidance = '';
  let criticalHealthAlert: string | undefined;

  if (aqi <= 50) {
    // Good
    allowOutdoorCardio = true;
    allowOutdoorWalking = true;
    schoolOutdoorPlaySafe = true;
    maskRecommendation = 'None';
    ventilationRecommendation = 'Fresh air circulation is safe throughout the day. Open windows freely for cross-ventilation.';
    indoorPurifierGuidance = 'Natural ventilation is effective today. Air purifiers can be kept in eco/low mode.';
  } else if (aqi <= 100) {
    // Satisfactory
    allowOutdoorCardio = true;
    allowOutdoorWalking = true;
    schoolOutdoorPlaySafe = true;
    maskRecommendation = 'None';
    ventilationRecommendation = 'Safe to ventilate. Favorable window: mid-morning to late afternoon.';
    indoorPurifierGuidance = 'Standard indoor maintenance. Sensitive individuals may run air cleaner in bedrooms.';
  } else if (aqi <= 200) {
    // Moderate
    allowOutdoorCardio = !hasVulnerable;
    allowOutdoorWalking = true;
    schoolOutdoorPlaySafe = !hasVulnerable;
    maskRecommendation = hasVulnerable ? 'Optional' : 'None';
    ventilationRecommendation = 'Moderate outdoor pollution. Ventilate briefly (20-30 mins) during warmest afternoon hours (1:00 PM - 3:30 PM) when thermal dispersion is highest.';
    indoorPurifierGuidance = 'Run air purifier on auto or medium mode in living and sleeping areas.';
  } else if (aqi <= 300) {
    // Poor
    allowOutdoorCardio = false;
    allowOutdoorWalking = !hasVulnerable;
    schoolOutdoorPlaySafe = false;
    vulnerableStayIndoors = hasVulnerable;
    maskRecommendation = 'N95_Well_Fitted';
    ventilationRecommendation = 'Avoid morning and late evening window opening when smog inversion is severe. Open windows for only 15 minutes around 2:00 PM if indoor air feels stale, then reseal and filter.';
    indoorPurifierGuidance = 'Operate HEPA filtration continuously in occupied rooms. Avoid creating indoor combustion (incense, frying without chimney).';
    if (hasVulnerable) {
      criticalHealthAlert = 'Sensitive family members (asthma, young children, seniors) should suspend outdoor physical activities today.';
    }
  } else if (aqi <= 400) {
    // Very Poor
    allowOutdoorCardio = false;
    allowOutdoorWalking = false;
    schoolOutdoorPlaySafe = false;
    vulnerableStayIndoors = true;
    maskRecommendation = 'N95_Essential';
    ventilationRecommendation = 'Keep exterior doors and windows firmly shut. Winter boundary inversion has trapped high particulate matter. Rely on mechanical filtration.';
    indoorPurifierGuidance = 'Keep HEPA purifiers on high/turbo in bedrooms and family rooms. Ensure door gaps are buffered with damp towels or door draft stoppers.';
    criticalHealthAlert = 'Health warning: High ambient fine particulate exposure. Maintain prescribed inhalers nearby. Wear a sealed N95/N99 respirator if stepping out.';
  } else {
    // Severe (401+)
    allowOutdoorCardio = false;
    allowOutdoorWalking = false;
    schoolOutdoorPlaySafe = false;
    vulnerableStayIndoors = true;
    maskRecommendation = 'N95_Essential';
    ventilationRecommendation = 'Emergency pollution episode. Do NOT open windows. Keep indoor spaces sealed to minimize ambient particulate infiltration.';
    indoorPurifierGuidance = 'Run continuous HEPA filtration. Create a designated "clean air room" in the most sealed bedroom where family spends maximum time.';
    criticalHealthAlert = 'Emergency pollution conditions: Ambient air poses acute respiratory risk to all family members. Seek urgent medical care if experiencing severe wheezing or chest tightness.';
  }

  return {
    allowOutdoorCardio,
    allowOutdoorWalking,
    schoolOutdoorPlaySafe,
    vulnerableStayIndoors,
    maskRecommendation,
    ventilationWindowTime,
    ventilationRecommendation,
    indoorPurifierGuidance,
    criticalHealthAlert,
  };
}

// Generates personalized, exposure-aware daily routine tasks
export function generatePersonalizedRoutine(
  reading: AirQualityReading,
  profile: FamilyProfile
): DailyRoutineTask[] {
  const safety = evaluateSafetyConstraints(reading, profile);
  const tasks: DailyRoutineTask[] = [];

  // Morning Tasks (6:00 AM - 11:00 AM)
  if (profile.lifestyle.exerciseHabit.includes('outdoor')) {
    if (safety.allowOutdoorCardio) {
      tasks.push({
        id: 'morning_exercise_safe',
        timeSlot: 'morning',
        timeLabel: '06:30 AM - 07:30 AM',
        activityTitle: 'Morning Outdoor Exercise',
        category: 'exercise',
        suggestedAction: 'Enjoy your morning jog or walk outdoors. Air quality is currently acceptable.',
        reason: `Current AQI (${reading.aqi} ${reading.band.label}) poses low health risk for physical training.`,
        aqiContext: `Morning AQI: ${reading.aqi}`,
        practicalBenefit: 'Maintains cardiovascular fitness and sunlight exposure.',
        alternative: 'Indoor bodyweight workouts or treadmill.',
        completed: false,
        costTier: 'Free',
      });
    } else {
      tasks.push({
        id: 'morning_exercise_divert_indoor',
        timeSlot: 'morning',
        timeLabel: '06:30 AM - 07:30 AM',
        activityTitle: 'Switch Outdoor Exercise to Indoor Yoga / Mobility',
        category: 'exercise',
        suggestedAction: 'Do NOT jog outdoors this morning. Move your workout indoors into a closed room.',
        reason: `Morning temperature inversion traps dense PM2.5 (${reading.pollutants.pm25} µg/m³). Deep aerobic inhalation outdoors deposits high microgram loads directly into deep lung alveoli.`,
        aqiContext: `Current AQI: ${reading.aqi} (${reading.band.label}) - Hazardous for aerobic breathing`,
        exposureWarning: 'Heavy outdoor breathing in smog increases particulate uptake by up to 10-fold.',
        practicalBenefit: 'Prevents airway bronchospasm and acute inflammation while preserving daily fitness habit.',
        alternative: 'Indoor stationary cycling, restorative yoga, or stretching.',
        completed: false,
        costTier: 'Free',
      });
    }
  }

  if (profile.lifestyle.schoolGoingChildren) {
    tasks.push({
      id: 'morning_school_prep',
      timeSlot: 'morning',
      timeLabel: '07:30 AM - 08:30 AM',
      activityTitle: 'School Commute & Assembly Protection',
      category: 'school',
      suggestedAction: reading.aqi > 200
        ? 'Ensure school children wear snug-fitting child-sized N95 masks for bus wait and bus ride. Request school to conduct morning assembly indoors.'
        : 'Prepare children for regular school commute. Normal outdoor assembly permitted.',
      reason: reading.aqi > 200
        ? 'Children have higher respiratory rates per body weight and narrower peripheral airways.'
        : 'Ambient air is within tolerable range for school activities.',
      aqiContext: `School bus commute window AQI: ~${Math.round(reading.aqi * 1.1)}`,
      exposureWarning: reading.aqi > 200 ? 'Cloth scarves and surgical masks do not filter fine PM2.5 particulates.' : undefined,
      practicalBenefit: 'Prevents school-day coughing spells and absenteeism.',
      alternative: 'Provide child with clean spare mask in backpack.',
      completed: false,
      costTier: 'Low',
    });
  }

  // Commute guidance
  if (profile.lifestyle.workSetup !== 'wfh') {
    tasks.push({
      id: 'morning_commute_advisory',
      timeSlot: 'morning',
      timeLabel: '08:30 AM - 09:30 AM',
      activityTitle: 'Commute Mode & Exposure Management',
      category: 'commute',
      suggestedAction:
        profile.lifestyle.primaryTransport === 'two_wheeler'
          ? 'Wear a dual-strap certified N95 mask and protective visor. Keep safe following distance from diesel exhaust tailpipes.'
          : 'Keep car windows closed and activate AC Recirculation Mode (internal air circulation) to prevent pulling road smog into cabin.',
      reason: 'Rush hour roadside microenvironments often suffer PM2.5 levels 40-70% higher than background ambient stations.',
      aqiContext: `Road corridor particulate spike predicted`,
      practicalBenefit: 'Reduces in-cabin black carbon and fine dust exposure by up to 80%.',
      alternative: 'Carpool with coworkers or take Metro transit if route allows.',
      completed: false,
      costTier: 'Free',
    });
  }

  // Afternoon Tasks (12:00 PM - 04:00 PM)
  tasks.push({
    id: 'afternoon_ventilation_window',
    timeSlot: 'afternoon',
    timeLabel: safety.ventilationWindowTime,
    activityTitle: 'Afternoon Controlled Air Renewal Window',
    category: 'ventilation',
    suggestedAction:
      reading.aqi > 300
        ? 'Keep windows shut. Ambient air is too contaminated. If indoor air feels heavy, run exhaust fan in kitchen briefly with room doors closed.'
        : 'Open opposite windows for 15-20 minutes to flush indoor CO2, dampness, and cooking fumes during the warmest solar mixing hours.',
    reason: `Solar heating breaks surface atmospheric inversion between 1:00 PM and 3:30 PM, making this the cleanest hourly window of the 24-hr cycle.`,
    aqiContext: `Forecasted diurnal dip: AQI ~${Math.round(reading.aqi * 0.75)}`,
    practicalBenefit: 'Prevents high indoor CO2 (>1200 ppm) which causes lethargy and headaches, without letting in peak morning/night smog.',
    alternative: 'Reseal windows by 4:00 PM before evening cooling re-traps pollutants.',
    completed: false,
    costTier: 'Free',
  });

  tasks.push({
    id: 'afternoon_cooking_protocol',
    timeSlot: 'afternoon',
    timeLabel: '01:00 PM - 02:00 PM',
    activityTitle: 'Kitchen Source Control & Meal Preparation',
    category: 'cooking',
    suggestedAction: profile.home.kitchenExhaust
      ? 'Always operate kitchen chimney/exhaust fan before igniting the stove and keep it running 10 minutes post-cooking.'
      : 'Keep the kitchen door closed to other rooms and open kitchen window outward to prevent cooking fumes from infiltrating bedrooms.',
    reason: 'Deep frying and tadka seasoning in Indian cooking release intense ultrafine particles and acrolein, often exceeding 500 µg/m³ indoors.',
    aqiContext: 'Indoor source mitigation',
    practicalBenefit: 'Stops cooking aerosol accumulation in family sleeping quarters.',
    alternative: 'Cover pans with lids during frying to contain aerosolized cooking oil.',
    completed: false,
    costTier: 'Free',
  });

  // Evening Tasks (05:00 PM - 10:00 PM)
  if (profile.composition.elderly > 0) {
    tasks.push({
      id: 'evening_elderly_care',
      timeSlot: 'evening',
      timeLabel: '05:30 PM - 07:00 PM',
      activityTitle: 'Senior Family Member Protection',
      category: 'indoor_care',
      suggestedAction: reading.aqi > 150
        ? 'Divert evening park strolls to indoor corridor walking or light living-room mobility exercises. Avoid outdoor exposure as evening chill sets in.'
        : 'Senior members may take moderate walks in green community parks.',
      reason: 'Cooling evening air causes thermal trapping of vehicle and biomass smoke, triggering bronchospasm in seniors with cardiopulmonary vulnerabilities.',
      aqiContext: `Evening temperature dropping; AQI rising to ${Math.round(reading.aqi * 1.15)}`,
      exposureWarning: reading.aqi > 200 ? 'High risk for chronic obstructive pulmonary disease (COPD) or asthma flare-ups.' : undefined,
      practicalBenefit: 'Reduces nighttime wheezing and prevents sudden hospital emergency visits.',
      alternative: 'Indoor breathing exercises (pranayama in clean filtered room).',
      completed: false,
      costTier: 'Free',
    });
  }

  tasks.push({
    id: 'evening_bedroom_sealing',
    timeSlot: 'evening',
    timeLabel: '08:30 PM - 09:30 PM',
    activityTitle: 'Nighttime Sleep Sanctuary Preparation',
    category: 'indoor_care',
    suggestedAction: profile.home.airPurifiersCount > 0
      ? 'Turn on bedroom air purifier in high mode for 30 minutes before sleep, then switch to quiet night mode. Keep bedroom door and windows closed.'
      : 'Ensure bedroom windows are tightly latched. Place a damp rolled towel at the base of drafty exterior doors to block dust infiltration.',
    reason: 'Humans spend 7-8 consecutive hours sleeping; uninterrupted clean air during sleep facilitates cellular recovery and lung clearance.',
    aqiContext: 'Nighttime ambient inversion peak',
    practicalBenefit: 'Lowers overnight respiratory heart-rate strain and improves sleep quality.',
    alternative: 'Run wet mopping in bedroom in the evening to settle fine floor dust without vacuum dust resuspension.',
    completed: false,
    costTier: 'Free',
  });

  return tasks;
}

// Deterministic Structured Recommendation Generator (Offline / Fallback AI Engine)
export function generateDeterministicRecommendation(
  reading: AirQualityReading,
  profile: FamilyProfile,
  userQuery?: string
): StructuredAiRecommendation {
  const safety = evaluateSafetyConstraints(reading, profile);
  const aqi = reading.aqi;

  const queryLower = (userQuery || '').toLowerCase();

  // If user asks about exercise
  if (queryLower.includes('jog') || queryLower.includes('run') || queryLower.includes('exercise') || queryLower.includes('walk')) {
    if (safety.allowOutdoorCardio) {
      return {
        summary: `Outdoor workout is safe today under ${reading.band.label} air quality (AQI ${aqi}).`,
        pollutionContext: `Current ambient PM2.5 is ${reading.pollutants.pm25} µg/m³. Wind and dispersion are favorable.`,
        riskCategory: 'Low',
        recommendedAction: 'Proceed with outdoor running, cycling, or brisk walking.',
        recommendedTime: 'Morning or late afternoon',
        reason: 'Ambient particulate concentration is below the threshold that triggers airway irritation in healthy individuals.',
        familyMembersAffected: ['Exercising adults and children'],
        practicalBenefit: 'Cardiovascular conditioning and natural mood enhancement.',
        estimatedCost: 'Free',
        alternativeAction: 'Choose tree-lined parks away from main arterial roadways.',
        confidenceLevel: 'High',
        sourceReferences: ['CPCB National Air Quality Index Guidelines', 'WHO Global Air Quality Guidelines 2021'],
      };
    } else {
      return {
        summary: `Outdoor jogging is NOT advised today. High particulate pollution (AQI ${aqi}, ${reading.band.label}) poses pulmonary risk.`,
        pollutionContext: `PM2.5 is currently ${reading.pollutants.pm25} µg/m³ (${Math.round(reading.pollutants.pm25 / 15)}x the WHO 24-hr safety guideline). Morning thermal inversion concentrates particulates near ground level.`,
        riskCategory: aqi > 300 ? 'Severe' : 'High',
        recommendedAction: 'Move your physical workout indoors into a closed room. Choose stationary cardio, yoga, or resistance training.',
        recommendedTime: 'Anytime in a sealed, filtered room',
        reason: 'During vigorous outdoor cardio, breathing shifts from nasal to oral, bypassing the nose filtration hairs and delivering microscopic fine soot deep into bronchioles.',
        familyMembersAffected: profile.composition.hasVulnerableMembers ? ['Exercising adults', 'Vulnerable members'] : ['All exercising family members'],
        practicalBenefit: 'Maintains daily workout consistency without pulmonary oxidative stress or airway inflammation.',
        estimatedCost: 'Free',
        alternativeAction: 'If you must walk outside, wear a well-fitted certified N95 respirator and keep the pace conversational.',
        confidenceLevel: 'High',
        sourceReferences: ['Ministry of Health & Family Welfare (MoHFW) Health Advisory for Smog', 'Indian Chest Society Clinical Guidelines on Air Pollution'],
      };
    }
  }

  // If user asks about ventilation / windows
  if (queryLower.includes('ventilate') || queryLower.includes('window') || queryLower.includes('fresh air') || queryLower.includes('door')) {
    return {
      summary: `Ventilate strategically: Best window is ${safety.ventilationWindowTime}. Never keep home permanently sealed without planned renewal.`,
      pollutionContext: `Outdoor AQI is ${aqi} (${reading.band.label}). While outdoor air has high PM2.5 (${reading.pollutants.pm25} µg/m³), indoor spaces accumulate CO2, VOCs, and moisture if sealed indefinitely.`,
      riskCategory: aqi > 300 ? 'High' : 'Moderate',
      recommendedAction:
        aqi > 300
          ? 'Limit ventilation to 10-15 minutes maximum between 1:30 PM - 3:00 PM when solar heating disperses smog. Immediately reseal and run filtration.'
          : 'Open cross-windows for 20-30 minutes around 2:00 PM during the daily atmospheric boundary layer expansion.',
      recommendedTime: safety.ventilationWindowTime,
      reason: 'Diurnal meteorological mixing reaches maximum height in mid-afternoon, causing particulate density to drop by up to 40% compared to night and morning inversion.',
      familyMembersAffected: ['All household occupants'],
      practicalBenefit: 'Flushes indoor carbon dioxide below 1000 ppm, preventing brain fog, lethargy, and stale air stagnation.',
      estimatedCost: 'Free',
      alternativeAction: 'Use mechanical exhaust in bathrooms/kitchens while maintaining closed street-facing windows.',
      confidenceLevel: 'High',
      sourceReferences: ['CPCB Diurnal Air Quality Analysis', 'ASHRAE Standard 62.2 Ventilation for Acceptable Indoor Air Quality'],
    };
  }

  // If user asks about children
  if (queryLower.includes('child') || queryLower.includes('kid') || queryLower.includes('baby') || queryLower.includes('school')) {
    return {
      summary: `Children require protective measures today due to elevated particulate levels (AQI ${aqi}).`,
      pollutionContext: `Children breathe 50% more air per pound of body weight than adults, and their lung tissue is still actively developing.`,
      riskCategory: aqi > 200 ? 'High' : 'Moderate',
      recommendedAction: aqi > 200
        ? 'Restrain outdoor recess and sports activities. Ensure child wears a comfortable, fitted N95 mask during school bus waiting periods.'
        : 'Regular school outdoor routines are acceptable. Encourage hydration.',
      recommendedTime: 'Morning commute & outdoor school hours',
      reason: 'Fine particulate matter (PM2.5) penetrates alveolar membranes and enters the bloodstream, contributing to pediatric bronchitis and asthma triggers.',
      familyMembersAffected: ['Children', 'School-going kids'],
      practicalBenefit: 'Reduces frequency of dry cough, wheezing, and seasonal school absenteeism.',
      estimatedCost: 'Low',
      alternativeAction: 'Engage children in creative indoor activities and board games rather than outdoor park play.',
      confidenceLevel: 'High',
      sourceReferences: ['World Health Organization (WHO) Guidelines on Children and Air Pollution', 'Indian Academy of Pediatrics Environmental Health Guidance'],
    };
  }

  // Default comprehensive personalized recommendation
  return {
    summary: `Daily Clean-Air Protocol for ${profile.name} under ${reading.band.label} AQI (${aqi}).`,
    pollutionContext: `Dominant pollutant is ${reading.dominantPollutant.toUpperCase()} at ${reading.pollutants[reading.dominantPollutant]} µg/m³ recorded for ${reading.locationName}.`,
    riskCategory: aqi > 300 ? 'Severe' : aqi > 200 ? 'High' : aqi > 100 ? 'Moderate' : 'Low',
    recommendedAction: safety.criticalHealthAlert
      ? `${safety.criticalHealthAlert} Prioritize indoor room sealing and run kitchen exhaust during cooking.`
      : 'Maintain scheduled indoor routines. Plan errands for the afternoon when particulate concentration dips.',
    recommendedTime: 'Today',
    reason: `Targeting exposure reduction for ${profile.composition.adults} adults, ${profile.composition.children} children, and ${profile.composition.elderly} elderly members living in a ${profile.home.residenceType}.`,
    familyMembersAffected: profile.composition.hasVulnerableMembers ? ['Vulnerable members (asthma/elderly/kids)', 'General household'] : ['All family members'],
    practicalBenefit: 'Minimizes cumulative toxic particulate dosage while keeping daily life functional and productive.',
    estimatedCost: profile.preferences.budgetTier === 'free_only' ? 'Free' : 'Low',
    alternativeAction: 'Review your personalized Daily Air Plan in the planner tab for hour-by-hour scheduling.',
    confidenceLevel: 'High',
    sourceReferences: ['CPCB National AQI Framework', 'MoHFW Comprehensive Smog Action Plan', 'WHO Air Quality Factsheets'],
  };
}
