import type { AirQualityReading, AlertConfig, FamilyProfile, PollutionAlertItem } from '@/types';

export const DEFAULT_ALERT_CONFIG: AlertConfig = {
  aqiThreshold: 200,
  alertOnDeterioration: true,
  alertOnForecastSpike: true,
  alertOnStaleData: true,
  dailyMorningReport: true,
  quietHoursStart: '22:00',
  quietHoursEnd: '07:00',
  browserNotificationsEnabled: false,
};

export function isInQuietHours(config: AlertConfig, nowDate: Date = new Date()): boolean {
  const [sh, sm] = config.quietHoursStart.split(':').map(Number);
  const [eh, em] = config.quietHoursEnd.split(':').map(Number);
  if (isNaN(sh) || isNaN(eh)) return false;

  const currentMins = nowDate.getHours() * 60 + nowDate.getMinutes();
  const startMins = sh * 60 + (sm || 0);
  const endMins = eh * 60 + (em || 0);

  if (startMins <= endMins) {
    return currentMins >= startMins && currentMins <= endMins;
  }
  // Overnight quiet hours (e.g. 22:00 to 07:00)
  return currentMins >= startMins || currentMins <= endMins;
}

export function evaluatePollutionAlerts(
  reading: AirQualityReading,
  profile: FamilyProfile,
  config: AlertConfig,
  previousAqi?: number
): PollutionAlertItem[] {
  const alerts: PollutionAlertItem[] = [];
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const hasVulnerable =
    profile.composition.hasVulnerableMembers ||
    profile.composition.children > 0 ||
    profile.composition.elderly > 0;

  // 1. Threshold Crossing Alert
  if (reading.aqi >= config.aqiThreshold) {
    alerts.push({
      id: `thresh_${reading.locationName}_${reading.aqi}`,
      title: `AQI Threshold Exceeded (${reading.aqi} • ${reading.band.label})`,
      message: `${reading.locationName} crossed your configured alert threshold of ${config.aqiThreshold}. ${
        hasVulnerable
          ? 'Vulnerable family members should remain indoors with windows sealed.'
          : 'Avoid prolonged outdoor exertion and wear N95 protection in traffic.'
      }`,
      severity: reading.aqi > 300 ? 'critical' : 'warning',
      triggerType: 'threshold',
      locationName: reading.locationName,
      timestamp: nowStr,
      read: false,
    });
  }

  // 2. Deteriorating Trend Alert
  if (config.alertOnDeterioration && previousAqi !== undefined && reading.aqi - previousAqi >= 35) {
    alerts.push({
      id: `det_${reading.locationName}_${reading.aqi}`,
      title: `Rapid Air Quality Deterioration (+${reading.aqi - previousAqi} AQI)`,
      message: `Ambient AQI in ${reading.locationName} rose sharply from ${previousAqi} to ${reading.aqi}. Close exterior windows and pause outdoor workouts.`,
      severity: 'warning',
      triggerType: 'deterioration',
      locationName: reading.locationName,
      timestamp: nowStr,
      read: false,
    });
  }

  // 3. Forecast Spike Alert
  if (config.alertOnForecastSpike && reading.forecastAvailable && reading.hourlyForecast.length > 0) {
    const next6h = reading.hourlyForecast.slice(0, 6);
    const maxNext = next6h.reduce((max, pt) => (pt.aqi > max.aqi ? pt : max), next6h[0]);
    if (maxNext.aqi >= config.aqiThreshold && maxNext.aqi > reading.aqi + 25) {
      alerts.push({
        id: `fc_${reading.locationName}_${maxNext.hour}`,
        title: `Forecasted Smog Spike (${maxNext.aqi} AQI at ${maxNext.time})`,
        message: `Modelled hourly forecast indicates AQI rising to ${maxNext.aqi} around ${maxNext.time}. Complete essential errands or brief ventilation before peak inversion.`,
        severity: 'info',
        triggerType: 'forecast_spike',
        locationName: reading.locationName,
        timestamp: nowStr,
        read: false,
      });
    }
  }

  // 4. Stale / Unavailable Data Alert
  if (config.alertOnStaleData && (reading.freshnessMinutesAgo > 60 || reading.aqiInsufficientData)) {
    alerts.push({
      id: `stale_${reading.locationName}`,
      title: reading.aqiInsufficientData ? 'Partial Pollutant Data Notice' : 'Stale Telemetry Reading',
      message:
        reading.dataSufficiencyNote ||
        `Observation for ${reading.locationName} is ${reading.freshnessMinutesAgo} minutes old. Verify local conditions before outdoor exertion.`,
      severity: 'info',
      triggerType: 'stale_data',
      locationName: reading.locationName,
      timestamp: nowStr,
      read: false,
    });
  }

  return alerts;
}
