'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  Bell,
  BellRing,
  CheckCheck,
  Clock,
  ShieldAlert,
  Sliders,
  AlertTriangle,
  Info,
  CheckCircle2,
} from 'lucide-react';

export function AlertsModule() {
  const {
    alertConfig,
    updateAlertConfig,
    alerts,
    markAlertRead,
    markAllAlertsRead,
    requestBrowserNotificationPermission,
    reading,
    showToast,
  } = useApp();

  const browserSupported = typeof window !== 'undefined' && 'Notification' in window;
  const permissionState = browserSupported ? Notification.permission : 'unsupported';
  const notificationsTrulyActive =
    browserSupported && permissionState === 'granted' && alertConfig.browserNotificationsEnabled;

  const unreadCount = alerts.filter((a) => !a.read).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
              <BellRing className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Smart Pollution Alert System
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configurable AQI thresholds, forecast spikes, quiet hours & browser notification controls
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                notificationsTrulyActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {notificationsTrulyActive
                ? 'Push Notifications Active'
                : permissionState === 'denied'
                ? 'Browser Permission Blocked'
                : 'In-App Alerts Only'}
            </span>
          </div>
        </div>

        {/* Honest Browser Push Permission Box */}
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
            <div className="font-bold flex items-center gap-1.5">
              <Bell className="h-4 w-4 text-emerald-600" />
              Browser Push Notification Status: <span className="uppercase">{permissionState}</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {notificationsTrulyActive
                ? 'Browser notifications will fire when monitored AQI crosses your threshold outside quiet hours.'
                : 'Enable browser permission to receive desktop/mobile alerts while BreatheWise is open.'}
            </p>
          </div>
          {!notificationsTrulyActive && browserSupported && permissionState !== 'denied' && (
            <button
              onClick={requestBrowserNotificationPermission}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition shrink-0"
            >
              Enable Browser Alerts
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Alert Rules Configuration (5 cols) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sliders className="h-4 w-4 text-emerald-600" />
            Trigger Thresholds & Quiet Hours
          </h3>

          {/* AQI Threshold Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="aqi-threshold-slider" className="text-slate-700 dark:text-slate-300">
                Alert Threshold (CPCB AQI)
              </label>
              <span className="font-black text-rose-600 dark:text-rose-400">
                ≥ {alertConfig.aqiThreshold} AQI
              </span>
            </div>
            <input
              id="aqi-threshold-slider"
              type="range"
              min={50}
              max={450}
              step={25}
              value={alertConfig.aqiThreshold}
              onChange={(e) =>
                updateAlertConfig({ ...alertConfig, aqiThreshold: Number(e.target.value) })
              }
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>50 (Good)</span>
              <span>200 (Moderate Limit)</span>
              <span>400+ (Severe)</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-3 pt-2">
            {[
              {
                key: 'alertOnDeterioration' as const,
                label: 'Rapid Deterioration (+35 AQI jump)',
                desc: 'Warn when pollution spikes suddenly',
              },
              {
                key: 'alertOnForecastSpike' as const,
                label: 'Forecasted Smog Spike (Next 6h)',
                desc: 'Advance warning for evening/morning inversion',
              },
              {
                key: 'alertOnStaleData' as const,
                label: 'Stale or Partial Data Warning',
                desc: 'Notify when station observations are >60m old or incomplete',
              },
              {
                key: 'dailyMorningReport' as const,
                label: 'Daily Morning Air Briefing',
                desc: 'Generate morning protection summary on dashboard load',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500">{item.desc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={alertConfig[item.key]}
                  onChange={(e) =>
                    updateAlertConfig({ ...alertConfig, [item.key]: e.target.checked })
                  }
                  className="mt-1 h-4 w-4 accent-emerald-600 rounded"
                />
              </label>
            ))}
          </div>

          {/* Quiet Hours */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              Quiet Hours (Suppress Push Popups)
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="quiet-start" className="text-[10px] text-slate-500 block mb-1">
                  Start
                </label>
                <input
                  id="quiet-start"
                  type="time"
                  value={alertConfig.quietHoursStart}
                  onChange={(e) =>
                    updateAlertConfig({ ...alertConfig, quietHoursStart: e.target.value })
                  }
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
              <div>
                <label htmlFor="quiet-end" className="text-[10px] text-slate-500 block mb-1">
                  End
                </label>
                <input
                  id="quiet-end"
                  type="time"
                  value={alertConfig.quietHoursEnd}
                  onChange={(e) =>
                    updateAlertConfig({ ...alertConfig, quietHoursEnd: e.target.value })
                  }
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
            </div>
            <button
              onClick={() => showToast(`Alert rules saved for ${reading.locationName}`)}
              className="w-full mt-2 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
            >
              Save Alert Preferences
            </button>
          </div>
        </div>

        {/* Alert History Feed (7 cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-rose-500" />
              Alert History ({unreadCount} unread)
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAlertsRead}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" /> Mark all read
              </button>
            )}
          </div>

          {alerts.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
              <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                No Active Threshold Alerts
              </div>
              <p className="text-xs text-slate-500">
                Current {reading.locationName} AQI ({reading.aqi}) has not triggered new unread alerts for your threshold ({alertConfig.aqiThreshold}).
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => markAlertRead(alert.id)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    alert.read
                      ? 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-75'
                      : alert.severity === 'critical'
                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                      : alert.severity === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800'
                      : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {alert.severity === 'critical' || alert.severity === 'warning' ? (
                        <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                      ) : (
                        <Info className="h-4 w-4 text-blue-600 shrink-0" />
                      )}
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {alert.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0">
                      {alert.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                    <span>Location: {alert.locationName}</span>
                    <span>{alert.read ? 'Read' : 'Click to mark read'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
