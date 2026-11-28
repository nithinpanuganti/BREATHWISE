export type AqiBandKey = 'good' | 'satisfactory' | 'moderate' | 'poor' | 'very_poor' | 'severe';

export type SupportedLanguage = 'en' | 'hi' | 'te' | 'kn';

export type AqiProvenanceType =
  | 'Official Station'
  | 'Calculated CPCB'
  | 'Indicative Model'
  | 'Simulated Demonstration';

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
  patternHint: string; // Non-color-only accessibility badge symbol
  description: string;
  healthAdvisory: string;
  vulnerableAdvisory: string;
}

export interface PollutantValues {
  pm25: number;      // ug/m3 (24-hr avg for CPCB)
  pm10: number;      // ug/m3 (24-hr avg for CPCB)
  no2: number;       // ug/m3 (24-hr avg for CPCB)
  o3: number;        // ug/m3 (8-hr avg for CPCB)
  so2: number;       // ug/m3 (24-hr avg for CPCB)
  co?: number;       // mg/m3 (8-hr avg for CPCB)
}

export interface HourlyForecastPoint {
  time: string;      // "10:00 AM"
  isoTime?: string;
  hour: number;      // 0-23
  aqi: number;
  pm25: number;
  pm10?: number;
  temperatureC?: number;
  humidity?: number;
  windSpeedKmh?: number;
  windDirectionDeg?: number;
  weatherLabel?: string;
  isForecast: boolean;
}

export interface HistoricalDataPoint {
  dateLabel: string;
  isoDate: string;
  avgAqi: number;
  maxAqi: number;
  minAqi: number;
  avgPm25: number;
  avgPm10?: number;
  dataAvailable: boolean;
}

export interface NearbyStation {
  id: string;
  name: string;
  distanceKm: number;
  aqi: number | null;
  pm25: number | null;
  provider: string;
  provenance: AqiProvenanceType;
  lastUpdated: string;
  lat: number;
  lon: number;
  status: 'active' | 'stale' | 'unavailable';
}

export interface SavedLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  neighbourhood?: string;
  lat: number;
  lon: number;
  isCurrentGeolocation?: boolean;
}

export interface AirQualityReading {
  locationName: string;
  state: string;
  country: string;
  coordinates: { lat: number; lon: number };
  aqi: number;
  aqiInsufficientData?: boolean;
  dataSufficiencyNote?: string;
  band: AqiBandInfo;
  dominantPollutant: keyof PollutantValues;
  pollutants: PollutantValues;
  subIndices?: Record<keyof PollutantValues, number>;
  observationTime: string;
  forecastAvailable: boolean;
  isModelledOrForecast: boolean;
  provenance: AqiProvenanceType;
  stationName: string;
  stationDistanceKm?: number;
  provider: 'CPCB' | 'OpenAQ' | 'Open-Meteo' | 'Simulated Demonstration';
  confidence: 'High' | 'Medium' | 'Low';
  freshnessMinutesAgo: number;
  weather?: {
    temperatureC: number;
    humidity: number;
    windSpeedKmh: number;
    windDirectionDeg: number;
    precipitationMm: number;
    condition: string;
  };
  hourlyForecast: HourlyForecastPoint[];
  historical24h?: HistoricalDataPoint[];
  historical7d?: HistoricalDataPoint[];
  historical30d?: HistoricalDataPoint[];
  nearbyStations?: NearbyStation[];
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
    consentGiven?: boolean;
  };
  lifestyle: {
    workSetup: 'wfh' | 'office' | 'hybrid' | 'outdoor';
    schoolGoingChildren: boolean;
    dailyCommuteFrequency: number;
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
    preferredLanguage: SupportedLanguage;
    notificationsEnabled?: boolean;
    demoModeActive: boolean;
    aiExternalSharingConsent?: boolean;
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
  category: 'exercise' | 'school' | 'commute' | 'ventilation' | 'indoor_care' | 'cooking' | 'errand' | 'custom';
  suggestedAction: string;
  reason: string;
  aqiContext: string;
  triggerCondition?: string;
  affectedMembers?: string[];
  urgency?: 'Urgent' | 'Recommended' | 'Optional';
  exposureWarning?: string;
  practicalBenefit: string;
  alternative: string;
  completed: boolean;
  missed?: boolean;
  isCustom?: boolean;
  costTier: 'Free' | 'Low' | 'Moderate';
}

export interface TaskHistoryDay {
  date: string; // YYYY-MM-DD
  completedCount: number;
  totalCount: number;
}

export interface IndoorRoomConfig {
  id: string;
  name: string;
  type: 'living' | 'bedroom' | 'kitchen' | 'study' | 'kids' | 'custom';
  areaSqFt: number;
  ceilingHeightFt: number;
  occupancy: number;
  ventilationType: 'natural_window' | 'exhaust_fan' | 'ac_recirculate' | 'hepa_filtered';
  windowsCount: number;
  hasAirPurifier: boolean;
  purifierCadrM3h?: number;
  sources: {
    cookingSmoke: boolean;
    tobaccoSmoke: boolean;
    dustResuspension: boolean;
    chemicalCleaners: boolean;
    incenseOrCoils: boolean;
    moistureMould: boolean;
    outdoorInfiltration: boolean;
  };
}

export interface PurifierFilterTracker {
  id: string;
  roomName: string;
  purifierModel: string;
  installedDate: string; // YYYY-MM-DD
  replacementIntervalDays: number;
  lastCleanedDate?: string;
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
  score: number;
  notes?: string;
}

export interface AlertConfig {
  aqiThreshold: number;
  alertOnDeterioration: boolean;
  alertOnForecastSpike: boolean;
  alertOnStaleData: boolean;
  dailyMorningReport: boolean;
  quietHoursStart: string; // "22:00"
  quietHoursEnd: string;   // "07:00"
  browserNotificationsEnabled: boolean;
}

export interface PollutionAlertItem {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  triggerType: 'threshold' | 'forecast_spike' | 'stale_data' | 'deterioration' | 'family';
  locationName: string;
  timestamp: string;
  read: boolean;
}

export interface RouteComparisonOption {
  mode: 'walk' | 'cycle' | 'public_transit' | 'private_car';
  label: string;
  distanceKm: number;
  durationMinutes: number;
  estimatedAvgAqi: number;
  estimatedRelativeExposureScore: number; // Relative lung dose factor
  estimatedCo2Kg: number;
  elevatedZonesCount: number;
  recommendation: string;
  isEstimated: true;
  routingProvider: string;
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

export interface CommunityGroup {
  id: string;
  name: string;
  city: string;
  description: string;
  memberCount: number;
  joined: boolean;
  createdAt: string;
  challengesCount: number;
}

export type PollutionReportStatus =
  | 'Submitted'
  | 'Under review'
  | 'Verified'
  | 'Resolved'
  | 'Rejected';

export type PollutionReportCategory =
  | 'garbage_burning'
  | 'construction_dust'
  | 'road_dust'
  | 'industrial_pollution'
  | 'traffic_congestion'
  | 'smoke_emissions'
  | 'other';

export interface PollutionReport {
  id: string;
  category: PollutionReportCategory;
  description: string;
  locality: string;
  city: string;
  photoDataUrl?: string;
  createdAt: string;
  status: PollutionReportStatus;
  verifiedByCommunityCount: number;
  isUnverifiedUserReport: true;
}

export interface ImpactActivityLog {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'transport' | 'household';
  category: string;
  label: string;
  quantity: number; // km or units/hours
  unit: string;
  estimatedCo2SavedKg: number;
  formulaUsed: string;
  emissionFactorSource: string;
  assumptions: string;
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
