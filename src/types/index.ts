export type AqiBandKey = 'good' | 'satisfactory' | 'moderate' | 'poor' | 'very_poor' | 'severe';

export interface AqiBandInfo {
  key: AqiBandKey;
  min: number;
  max: number;
  label: string;
  hindiLabel: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  description: string;
  healthAdvisory: string;
  vulnerableAdvisory: string;
}

export interface PollutantValues {
  pm25: number;      // ug/m3
  pm10: number;      // ug/m3
  no2: number;       // ug/m3
  o3: number;        // ug/m3
  so2: number;       // ug/m3
  co?: number;       // mg/m3
}

export interface HourlyForecastPoint {
  time: string;      // ISO or "10:00 AM"
  hour: number;      // 0-23
  aqi: number;
  pm25: number;
  temperatureC?: number;
  humidity?: number;
  windSpeedKmh?: number;
}

export interface AirQualityReading {
  locationName: string;
  state: string;
  country: string;
  coordinates: { lat: number; lon: number };
  aqi: number;
  band: AqiBandInfo;
  dominantPollutant: keyof PollutantValues;
  pollutants: PollutantValues;
  observationTime: string;
  forecastAvailable: boolean;
  isModelledOrForecast: boolean;
  stationName: string;
  provider: 'CPCB' | 'OpenAQ' | 'Open-Meteo' | 'Simulated Demonstration';
  confidence: 'High' | 'Medium' | 'Low';
  freshnessMinutesAgo: number;
  hourlyForecast: HourlyForecastPoint[];
}

export interface FamilyProfile {
  id: string;
  name: string;
  location: {
    country: string;
    state: string;
    city: string;
    neighbourhood?: string;
    coordinates?: { lat: number; lon: number };
  };
  composition: {
    adults: number;
    children: number;
    elderly: number;
    hasVulnerableMembers: boolean;
    vulnerableConditions: ('asthma' | 'copd' | 'cardiovascular' | 'elderly_care' | 'infant' | 'allergy')[];
    notes?: string;
  };
  lifestyle: {
    workSetup: 'wfh' | 'office' | 'hybrid' | 'outdoor';
    schoolGoingChildren: boolean;
    dailyCommuteFrequency: number; // trips per day
    averageCommuteKm: number;
    primaryTransport: 'car_petrol' | 'car_diesel' | 'car_cng' | 'ev_car' | 'two_wheeler' | 'bus' | 'metro' | 'walk_cycle';
    exerciseHabit: 'early_morning_outdoor' | 'evening_outdoor' | 'indoor' | 'rarely';
    cookingFrequency: 'heavy_traditional' | 'moderate' | 'light_quick';
  };
  home: {
    residenceType: 'apartment' | 'independent_house' | 'dense_urban';
    approxSqFt: number;
    numberOfRooms: number;
    cookingFuel: 'lpg' | 'png' | 'induction' | 'biomass_wood';
    kitchenExhaust: boolean;
    ventilationSeal: 'tightly_sealed' | 'standard' | 'drafty';
    airPurifiersCount: number;
    usesIncenseOrMosquitoCoil: boolean;
    indoorSmoking: boolean;
    nearMainRoad: boolean;
    nearConstruction: boolean;
  };
  preferences: {
    budgetTier: 'free_only' | 'low_cost' | 'balanced' | 'premium';
    sustainabilityPriority: 'high' | 'balanced' | 'practical';
    preferredLanguage: 'en' | 'hi';
    notificationsEnabled?: boolean;
    demoModeActive: boolean;
  };
  updatedAt: string;
}

export interface StructuredAiRecommendation {
  summary: string;
  pollutionContext: string;
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Severe';
  recommendedAction: string;
  recommendedTime: string;
  reason: string;
  familyMembersAffected: string[];
  practicalBenefit: string;
  estimatedCost: 'Free' | 'Low' | 'Moderate' | 'Investment';
  alternativeAction: string;
  confidenceLevel: 'High' | 'Medium' | 'Guarded';
  sourceReferences: string[];
}

export interface DailyRoutineTask {
  id: string;
  timeSlot: 'morning' | 'afternoon' | 'evening';
  timeLabel: string;
  activityTitle: string;
  category: 'exercise' | 'school' | 'commute' | 'ventilation' | 'indoor_care' | 'cooking' | 'errand';
  suggestedAction: string;
  reason: string;
  aqiContext: string;
  exposureWarning?: string;
  practicalBenefit: string;
  alternative: string;
  completed: boolean;
  costTier: 'Free' | 'Low' | 'Moderate';
}

export interface RoomAuditDetail {
  id: 'kitchen' | 'bedroom' | 'livingRoom' | 'childrenRoom';
  name: string;
  iconName: string;
  hazards: {
    id: string;
    label: string;
    present: boolean;
    severity: 'low' | 'medium' | 'high';
    remedy: string;
    cost: 'Free' | 'Low' | 'Moderate';
  }[];
  ventilationStatus: 'keep_closed_now' | 'safe_to_ventilate' | 'cross_ventilate_briefly';
  score: number; // 0 - 100
  notes?: string;
}

export interface SustainableChoiceItem {
  id: string;
  category: 'transport' | 'household' | 'habits';
  currentActivity: string;
  suggestedAlternative: string;
  practicalAdvantages: string;
  tradeOffOrExposureNotice: string;
  estimatedCost: string;
  environmentalBenefit: string;
  convenienceLevel: 'High' | 'Medium' | 'Low';
  weeklyAvoidedCo2Kg?: number;
  suitabilityScore: number;
}

export interface CommunityChallenge {
  id: string;
  title: string;
  category: 'idling' | 'transit' | 'indoor' | 'waste_burning' | 'school';
  description: string;
  durationDays: number;
  participantsCount: number;
  totalKgCo2Saved: number;
  isUserJoined: boolean;
  startDate: string;
  daysCompleted: number;
  actionChecklist: string[];
}

export interface LearningArticle {
  id: string;
  title: string;
  summary: string;
  category: 'basics' | 'health' | 'indoor' | 'action';
  readTimeMinutes: number;
  content: string[];
  officialSources: { name: string; url?: string }[];
  lastUpdated: string;
}
