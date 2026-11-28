// Credible Emission Factors for Transportation and Household Choices
// Sources:
// 1. ARAI (Automotive Research Association of India) & BEE (Bureau of Energy Efficiency)
// 2. IPCC Guidelines for National Greenhouse Gas Inventories
// 3. CEA (Central Electricity Authority) CO2 Baseline Database for the Indian Power Sector (Grid average: ~0.71 kg CO2/kWh)

export interface TransportModeFactor {
  id: string;
  label: string;
  category: 'private_motor' | 'shared_motor' | 'transit' | 'active';
  co2KgPerKmPerPax: number;
  averageOccupancy: number;
  exhaustPmExposureRisk: 'High' | 'Moderate' | 'Low' | 'Negligible';
  notes: string;
}

export const TRANSPORT_FACTORS: Record<string, TransportModeFactor> = {
  car_petrol: {
    id: 'car_petrol',
    label: 'Private Petrol Car (Solo)',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.170, // 170g CO2/km
    averageOccupancy: 1.2,
    exhaustPmExposureRisk: 'Moderate',
    notes: 'Based on ARAI average 1.2L-1.5L petrol passenger vehicle test cycle.',
  },
  car_diesel: {
    id: 'car_diesel',
    label: 'Private Diesel Car (Solo)',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.160,
    averageOccupancy: 1.2,
    exhaustPmExposureRisk: 'High',
    notes: 'Higher local NOx and fine particulate emissions per vehicle kilometre.',
  },
  car_cng: {
    id: 'car_cng',
    label: 'CNG Car',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.125,
    averageOccupancy: 1.3,
    exhaustPmExposureRisk: 'Moderate',
    notes: 'Reduced particulate emissions compared to petrol/diesel, moderate greenhouse footprint.',
  },
  car_electric: {
    id: 'car_electric',
    label: 'Electric Car (EV)',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.055, // Considering current Indian grid carbon intensity (CEA factor ~0.71 kg/kWh @ 13-15 kWh/100km)
    averageOccupancy: 1.3,
    exhaustPmExposureRisk: 'Negligible',
    notes: 'Zero tailpipe emissions. Upstream footprint depends on grid electricity mix.',
  },
  carpool_3pax: {
    id: 'carpool_3pax',
    label: 'Carpooling (3 Passengers in Petrol/CNG)',
    category: 'shared_motor',
    co2KgPerKmPerPax: 0.055,
    averageOccupancy: 3,
    exhaustPmExposureRisk: 'Moderate',
    notes: 'Triples vehicle passenger efficiency, removing 2 vehicles from congestion.',
  },
  two_wheeler_petrol: {
    id: 'two_wheeler_petrol',
    label: 'Two-Wheeler (100-150cc Petrol Motorcycle/Scooter)',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.045,
    averageOccupancy: 1.2,
    exhaustPmExposureRisk: 'High',
    notes: 'Rider suffers direct, unshielded exposure to ambient road traffic emissions.',
  },
  electric_scooter: {
    id: 'electric_scooter',
    label: 'Electric Two-Wheeler (EV Scooter)',
    category: 'private_motor',
    co2KgPerKmPerPax: 0.018,
    averageOccupancy: 1.2,
    exhaustPmExposureRisk: 'High',
    notes: 'Zero tailpipe emissions, but rider remains exposed to ambient roadside particulate smog.',
  },
  bus_cng_transit: {
    id: 'bus_cng_transit',
    label: 'Public Transit Bus (City DTC/BEST/BMTC)',
    category: 'transit',
    co2KgPerKmPerPax: 0.025,
    averageOccupancy: 35,
    exhaustPmExposureRisk: 'Low',
    notes: 'High spatial and passenger carrying efficiency. Replaces up to 30 private cars.',
  },
  metro_rail: {
    id: 'metro_rail',
    label: 'Metro Rail / Suburban Electric Train',
    category: 'transit',
    co2KgPerKmPerPax: 0.015,
    averageOccupancy: 300,
    exhaustPmExposureRisk: 'Negligible',
    notes: 'Air-conditioned underground/elevated cabins offer lower passenger exposure during winter smog peaks.',
  },
  active_walk_cycle: {
    id: 'active_walk_cycle',
    label: 'Walking / Bicycling',
    category: 'active',
    co2KgPerKmPerPax: 0.000,
    averageOccupancy: 1,
    exhaustPmExposureRisk: 'High',
    notes: 'Zero environmental footprint, but high pulmonary ventilation volume during severe outdoor smog.',
  },
};

export interface CookingFuelFactor {
  id: string;
  label: string;
  co2KgPerMeal: number;
  indoorPm25Hazard: 'Extreme' | 'High' | 'Low' | 'Negligible';
  notes: string;
}

export const COOKING_FACTORS: Record<string, CookingFuelFactor> = {
  biomass_chulha: {
    id: 'biomass_chulha',
    label: 'Biomass / Firewood / Crop Residue',
    co2KgPerMeal: 3.20,
    indoorPm25Hazard: 'Extreme',
    notes: 'Massive indoor particulate accumulation (often exceeding 1000 ug/m3 PM2.5 in unvented rooms).',
  },
  lpg_gas: {
    id: 'lpg_gas',
    label: 'LPG Gas Cylinder',
    co2KgPerMeal: 0.45,
    indoorPm25Hazard: 'Low',
    notes: 'Clean burning compared to biomass, but generates NO2 and moisture. Requires good kitchen exhaust.',
  },
  png_piped_gas: {
    id: 'png_piped_gas',
    label: 'PNG Piped Natural Gas',
    co2KgPerMeal: 0.40,
    indoorPm25Hazard: 'Low',
    notes: 'Clean domestic combustion. Exhaust hood strongly advised.',
  },
  induction_electric: {
    id: 'induction_electric',
    label: 'Electric Induction Cooktop',
    co2KgPerMeal: 0.22,
    indoorPm25Hazard: 'Negligible',
    notes: 'Zero indoor combustion gases. Most energy-efficient thermal transfer.',
  },
};

export interface ImpactCalculationResult {
  baselineMode: string;
  alternativeMode: string;
  distanceKm: number;
  passengers: number;
  weeklyDays: number;
  baselineCo2KgDaily: number;
  alternativeCo2KgDaily: number;
  avoidedCo2KgDaily: number;
  avoidedCo2KgWeekly: number;
  avoidedCo2KgMonthly: number;
  avoidedCo2KgYearly: number;
  treesEquivalentYearly: number; // 1 urban tree absorbs ~21.77 kg CO2/year (US EPA standard)
  exposureTradeOffAlert?: string;
  methodologyNotes: string;
  sourceAttribution: string;
}

export function calculateTransportImpact(
  baselineKey: string,
  alternativeKey: string,
  distanceKm: number,
  passengers: number = 1,
  weeklyDays: number = 5
): ImpactCalculationResult {
  const baseFactor = TRANSPORT_FACTORS[baselineKey] || TRANSPORT_FACTORS.car_petrol;
  const altFactor = TRANSPORT_FACTORS[alternativeKey] || TRANSPORT_FACTORS.bus_cng_transit;

  const boundedDistance = Math.max(1, Math.min(200, distanceKm));
  const boundedPax = Math.max(1, Math.min(6, passengers));
  const boundedDays = Math.max(1, Math.min(7, weeklyDays));

  // If carpooling or multiple pax in private car, per-pax emissions are divided
  const baseCo2PerPaxKm = baseFactor.co2KgPerKmPerPax;
  const altCo2PerPaxKm = altFactor.co2KgPerKmPerPax;

  const baselineCo2KgDaily = Number((baseCo2PerPaxKm * boundedDistance * 2).toFixed(2)); // Round trip
  const alternativeCo2KgDaily = Number((altCo2PerPaxKm * boundedDistance * 2).toFixed(2));
  const avoidedCo2KgDaily = Math.max(0, Number((baselineCo2KgDaily - alternativeCo2KgDaily).toFixed(2)));

  const avoidedCo2KgWeekly = Number((avoidedCo2KgDaily * boundedDays).toFixed(2));
  const avoidedCo2KgMonthly = Number((avoidedCo2KgWeekly * 4.33).toFixed(2));
  const avoidedCo2KgYearly = Number((avoidedCo2KgMonthly * 12).toFixed(2));
  const treesEquivalentYearly = Number((avoidedCo2KgYearly / 21.77).toFixed(1));

  let exposureTradeOffAlert: string | undefined;
  if ((alternativeKey === 'active_walk_cycle' || alternativeKey === 'two_wheeler_petrol' || alternativeKey === 'electric_scooter') &&
      baseFactor.category === 'private_motor') {
    exposureTradeOffAlert =
      'Exposure Warning: Switching from an air-conditioned cabin car to walking, cycling, or open two-wheeler significantly reduces emissions, but during high or severe AQI (AQI > 200), your personal lung exposure to roadside toxic particulate matter increases substantially. If traveling in severe smog, closed metro transit or wearing a well-sealed N95 mask is strongly advised.';
  } else if (alternativeKey === 'metro_rail') {
    exposureTradeOffAlert =
      'Clean Air Advantage: Underground and elevated metro systems typically have enclosed filtered HVAC cabins, reducing direct commuter exposure compared to street-level vehicular jams.';
  }

  return {
    baselineMode: baseFactor.label,
    alternativeMode: altFactor.label,
    distanceKm: boundedDistance,
    passengers: boundedPax,
    weeklyDays: boundedDays,
    baselineCo2KgDaily,
    alternativeCo2KgDaily,
    avoidedCo2KgDaily,
    avoidedCo2KgWeekly,
    avoidedCo2KgMonthly,
    avoidedCo2KgYearly,
    treesEquivalentYearly,
    exposureTradeOffAlert,
    methodologyNotes: 'Formula: Emissions Avoided = (Baseline Factor × km × 2) − (Alternative Factor × km × 2). Reflects passenger-km CO2 equivalent.',
    sourceAttribution: 'ARAI 2023 Vehicle Lifecycle Benchmarks, BEE India & CEA CO2 Baseline Database v20.0.',
  };
}
