'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import type {
  AirQualityReading,
  AlertConfig,
  CommunityChallenge,
  DailyRoutineTask,
  FamilyProfile,
  ImpactActivityLog,
  IndoorRoomConfig,
  PollutionAlertItem,
  PurifierFilterTracker,
  SavedLocation,
  SupportedLanguage,
  TaskHistoryDay,
} from '@/types';
import { DEFAULT_PROFILE, PRESET_PROFILES } from '@/lib/constants/profiles-preset';
import { getSimulatedReading, MONITORED_CITIES } from '@/services/providers/air-quality-service';
import { generatePersonalizedRoutine } from '@/lib/environmental/safety-rules-engine';
import { DEFAULT_ALERT_CONFIG, evaluatePollutionAlerts, isInQuietHours } from '@/lib/environmental/alerts-engine';
import { getTranslations, TranslationDictionary } from '@/lib/constants/i18n';
import { loadFromStorage, runStorageMigrations, saveToStorage } from '@/services/storage/local-storage';

interface AppContextType {
  profile: FamilyProfile;
  setProfile: (profile: FamilyProfile) => void;
  reading: AirQualityReading;
  setReading: (reading: AirQualityReading) => void;
  activeCity: string;
  setActiveCity: (city: string) => void;
  savedLocations: SavedLocation[];
  addSavedLocation: (loc: SavedLocation) => void;
  removeSavedLocation: (id: string) => void;
  selectLocation: (loc: SavedLocation) => void;
  requestBrowserGeolocation: () => void;
  tasks: DailyRoutineTask[];
  toggleTask: (id: string) => void;
  markTaskMissed: (id: string) => void;
  addCustomTask: (title: string, timeSlot: 'morning' | 'afternoon' | 'evening', action: string) => void;
  regenerateTasks: () => void;
  taskHistory: TaskHistoryDay[];
  indoorRooms: IndoorRoomConfig[];
  addIndoorRoom: (room: IndoorRoomConfig) => void;
  updateIndoorRoom: (room: IndoorRoomConfig) => void;
  removeIndoorRoom: (id: string) => void;
  filterTrackers: PurifierFilterTracker[];
  addFilterTracker: (tracker: PurifierFilterTracker) => void;
  resetFilterTracker: (id: string) => void;
  removeFilterTracker: (id: string) => void;
  alertConfig: AlertConfig;
  updateAlertConfig: (cfg: AlertConfig) => void;
  alerts: PollutionAlertItem[];
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  requestBrowserNotificationPermission: () => Promise<void>;
  impactLogs: ImpactActivityLog[];
  addImpactLog: (log: ImpactActivityLog) => void;
  removeImpactLog: (id: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;
  loadPresetProfile: (key: string) => void;
  isLoading: boolean;
  refreshAirQuality: () => Promise<void>;
  communityChallenges: CommunityChallenge[];
  toggleChallengeJoin: (id: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const INITIAL_CHALLENGES: CommunityChallenge[] = [
  {
    id: 'anti_idling_5day',
    title: '5-Day No-Idling School & Transit Challenge',
    category: 'idling',
    description: 'Turn off vehicle engines during school pickups, red signals exceeding 20 seconds, and curbside stops.',
    durationDays: 5,
    participantsCount: 342,
    totalKgCo2Saved: 855,
    isUserJoined: true,
    startDate: '2026-11-20',
    daysCompleted: 3,
    actionChecklist: [
      'Turn off engine at railway crossings and signals > 20s',
      'Avoid running AC while parked waiting for school exit',
      'Share anti-idling tip with 1 neighbour or school parent group',
    ],
  },
  {
    id: 'metro_carpool_week',
    title: 'Shared Transit & Carpool Week',
    category: 'transit',
    description: 'Replace at least 3 solo private car trips with Metro, electric bus, or verified coworker carpools.',
    durationDays: 7,
    participantsCount: 518,
    totalKgCo2Saved: 3420,
    isUserJoined: false,
    startDate: '2026-11-22',
    daysCompleted: 0,
    actionChecklist: [
      'Take Metro or bus for mid-week commute',
      'Coordinate shared ride with colleague living along commute route',
      'Combine grocery errands into a single weekend route',
    ],
  },
  {
    id: 'zero_waste_burning',
    title: 'Community Waste-Burning Vigilance',
    category: 'waste_burning',
    description: 'Identify and report dry leaf or municipal waste burning in the neighbourhood via official municipal helplines.',
    durationDays: 14,
    participantsCount: 189,
    totalKgCo2Saved: 1200,
    isUserJoined: true,
    startDate: '2026-11-18',
    daysCompleted: 5,
    actionChecklist: [
      'Compost fallen leaves instead of burning',
      'Educate society watchmen on smoke health hazards',
      'Keep local municipal grievance number on phone speed-dial',
    ],
  },
  {
    id: 'indoor_air_audit',
    title: 'Clean Home Sanctuary Audit',
    category: 'indoor',
    description: 'Complete the BreatheWise room-by-room indoor audit and eliminate indoor incense and unvented frying smoke.',
    durationDays: 3,
    participantsCount: 720,
    totalKgCo2Saved: 460,
    isUserJoined: true,
    startDate: '2026-11-21',
    daysCompleted: 2,
    actionChecklist: [
      'Turn on kitchen exhaust during all meal cooking',
      'Replace chemical mosquito coils with physical window mesh nets',
      'Seal door and window gaps with weather-stripping or damp rolls',
    ],
  },
];

const DEFAULT_SAVED_LOCATIONS: SavedLocation[] = [
  {
    id: 'delhi',
    name: 'Delhi NCR (Anand Vihar)',
    city: 'Delhi NCR',
    state: 'Delhi',
    country: 'India',
    neighbourhood: 'Anand Vihar CAAQMS',
    lat: 28.6469,
    lon: 77.3164,
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru (BTM Layout)',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    neighbourhood: 'BTM Layout / Silk Board',
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: 'mumbai',
    name: 'Mumbai (BKC)',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    neighbourhood: 'Bandra Kurla Complex',
    lat: 19.0607,
    lon: 72.8662,
  },
];

const DEFAULT_INDOOR_ROOMS: IndoorRoomConfig[] = [
  {
    id: 'room_kitchen',
    name: 'Kitchen',
    type: 'kitchen',
    areaSqFt: 110,
    ceilingHeightFt: 9.5,
    occupancy: 2,
    ventilationType: 'exhaust_fan',
    windowsCount: 1,
    hasAirPurifier: false,
    sources: {
      cookingSmoke: true,
      tobaccoSmoke: false,
      dustResuspension: false,
      chemicalCleaners: false,
      incenseOrCoils: false,
      moistureMould: false,
      outdoorInfiltration: false,
    },
  },
  {
    id: 'room_bedroom',
    name: 'Master Bedroom',
    type: 'bedroom',
    areaSqFt: 180,
    ceilingHeightFt: 9.5,
    occupancy: 2,
    ventilationType: 'ac_recirculate',
    windowsCount: 2,
    hasAirPurifier: false,
    purifierCadrM3h: 260,
    sources: {
      cookingSmoke: false,
      tobaccoSmoke: false,
      dustResuspension: true,
      chemicalCleaners: false,
      incenseOrCoils: false,
      moistureMould: false,
      outdoorInfiltration: true,
    },
  },
  {
    id: 'room_living',
    name: 'Living Room',
    type: 'living',
    areaSqFt: 260,
    ceilingHeightFt: 10,
    occupancy: 4,
    ventilationType: 'natural_window',
    windowsCount: 3,
    hasAirPurifier: false,
    sources: {
      cookingSmoke: false,
      tobaccoSmoke: false,
      dustResuspension: true,
      chemicalCleaners: false,
      incenseOrCoils: true,
      moistureMould: false,
      outdoorInfiltration: true,
    },
  },
];

const DEFAULT_FILTER_TRACKERS: PurifierFilterTracker[] = [
  {
    id: 'flt_default_1',
    roomName: 'Master Bedroom',
    purifierModel: 'True HEPA H13 Unit',
    installedDate: '2026-08-15',
    replacementIntervalDays: 180,
  },
];

const DEFAULT_IMPACT_LOGS: ImpactActivityLog[] = [
  {
    id: 'imp_seed_1',
    date: new Date().toISOString().slice(0, 10),
    type: 'transport',
    category: 'metro_rail',
    label: 'Metro commute replacing petrol car (14 km round trip)',
    quantity: 14,
    unit: 'km',
    estimatedCo2SavedKg: 4.34,
    formulaUsed: '(0.170 - 0.015) kg CO2e/km × 14 km × 2',
    emissionFactorSource: 'ARAI 2023 & CEA India Grid Database',
    assumptions: 'Assumes single-occupancy petrol car baseline replaced by electric metro.',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<FamilyProfile>(DEFAULT_PROFILE);
  const [activeCity, setActiveCity] = useState<string>('delhi');
  const [activeCustomLoc, setActiveCustomLoc] = useState<SavedLocation | null>(null);
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>(DEFAULT_SAVED_LOCATIONS);
  const [reading, setReading] = useState<AirQualityReading>(getSimulatedReading('delhi'));
  const [tasks, setTasks] = useState<DailyRoutineTask[]>([]);
  const [taskHistory, setTaskHistory] = useState<TaskHistoryDay[]>([]);
  const [indoorRooms, setIndoorRooms] = useState<IndoorRoomConfig[]>(DEFAULT_INDOOR_ROOMS);
  const [filterTrackers, setFilterTrackers] = useState<PurifierFilterTracker[]>(DEFAULT_FILTER_TRACKERS);
  const [alertConfig, setAlertConfig] = useState<AlertConfig>(DEFAULT_ALERT_CONFIG);
  const [alerts, setAlerts] = useState<PollutionAlertItem[]>([]);
  const [impactLogs, setImpactLogs] = useState<ImpactActivityLog[]>(DEFAULT_IMPACT_LOGS);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguageState] = useState<SupportedLanguage>('en');
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communityChallenges, setCommunityChallenges] = useState<CommunityChallenge[]>(INITIAL_CHALLENGES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  }, []);

  // Initialize from LocalStorage with Schema Migration
  useEffect(() => {
    runStorageMigrations();
    const savedProfile = loadFromStorage<FamilyProfile>('breathewise_profile', DEFAULT_PROFILE);
    setProfileState(savedProfile);
    if (savedProfile.preferences?.preferredLanguage) {
      setLanguageState(savedProfile.preferences.preferredLanguage);
    }

    const savedTheme = loadFromStorage<'light' | 'dark'>('breathewise_theme', 'light');
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    setSavedLocations(loadFromStorage<SavedLocation[]>('breathewise_saved_locations', DEFAULT_SAVED_LOCATIONS));
    setCommunityChallenges(loadFromStorage<CommunityChallenge[]>('breathewise_challenges', INITIAL_CHALLENGES));
    setIndoorRooms(loadFromStorage<IndoorRoomConfig[]>('breathewise_indoor_rooms', DEFAULT_INDOOR_ROOMS));
    setFilterTrackers(loadFromStorage<PurifierFilterTracker[]>('breathewise_filter_trackers', DEFAULT_FILTER_TRACKERS));
    setAlertConfig(loadFromStorage<AlertConfig>('breathewise_alert_config', DEFAULT_ALERT_CONFIG));
    setAlerts(loadFromStorage<PollutionAlertItem[]>('breathewise_alerts', []));
    setImpactLogs(loadFromStorage<ImpactActivityLog[]>('breathewise_impact_logs', DEFAULT_IMPACT_LOGS));
    setTaskHistory(loadFromStorage<TaskHistoryDay[]>('breathewise_task_history', []));
    setTasks(loadFromStorage<DailyRoutineTask[]>('breathewise_daily_tasks', []));
  }, []);

  const setProfile = useCallback((newProfile: FamilyProfile) => {
    setProfileState(newProfile);
    saveToStorage('breathewise_profile', newProfile);
    if (newProfile.preferences?.preferredLanguage) {
      setLanguageState(newProfile.preferences.preferredLanguage);
    }
  }, []);

  const setLanguage = useCallback(
    (lang: SupportedLanguage) => {
      setLanguageState(lang);
      setProfileState((prev) => {
        const next = { ...prev, preferences: { ...prev.preferences, preferredLanguage: lang } };
        saveToStorage('breathewise_profile', next);
        return next;
      });
    },
    []
  );

  const t = useMemo(() => getTranslations(language), [language]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      saveToStorage('breathewise_theme', next);
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  }, []);

  // Fetch / update air quality data
  const refreshAirQuality = useCallback(async () => {
    setIsLoading(true);
    try {
      let queryUrl = '';
      const modeParam = demoMode ? 'demo' : 'auto';
      if (activeCustomLoc) {
        queryUrl = `/api/air-quality?city=${encodeURIComponent(activeCustomLoc.city)}&mode=${modeParam}&lat=${activeCustomLoc.lat}&lon=${activeCustomLoc.lon}&name=${encodeURIComponent(activeCustomLoc.name)}&state=${encodeURIComponent(activeCustomLoc.state)}&country=${encodeURIComponent(activeCustomLoc.country)}`;
      } else {
        const cityConfig = MONITORED_CITIES[activeCity.toLowerCase()] || MONITORED_CITIES.delhi;
        queryUrl = `/api/air-quality?city=${activeCity}&mode=${modeParam}&lat=${cityConfig.lat}&lon=${cityConfig.lon}`;
      }

      const res = await fetch(queryUrl);
      if (res.ok) {
        const data: AirQualityReading = await res.json();
        setReading((prev) => {
          // Evaluate alert rules on reading change
          const newAlerts = evaluatePollutionAlerts(data, profile, alertConfig, prev?.aqi);
          if (newAlerts.length > 0) {
            setAlerts((old) => {
              const existingIds = new Set(old.map((a) => a.id));
              const fresh = newAlerts.filter((a) => !existingIds.has(a.id));
              if (fresh.length === 0) return old;
              const merged = [...fresh, ...old].slice(0, 30);
              saveToStorage('breathewise_alerts', merged);

              // Trigger Browser Notification if permitted and outside quiet hours
              if (
                alertConfig.browserNotificationsEnabled &&
                typeof window !== 'undefined' &&
                'Notification' in window &&
                Notification.permission === 'granted' &&
                !isInQuietHours(alertConfig)
              ) {
                new Notification(fresh[0].title, { body: fresh[0].message });
              }
              return merged;
            });
          }
          return data;
        });
      } else {
        setReading(getSimulatedReading(activeCity));
      }
    } catch (err) {
      console.warn('Air quality refresh error, using fallback simulated reading', err);
      setReading(getSimulatedReading(activeCity));
    } finally {
      setIsLoading(false);
    }
  }, [activeCity, activeCustomLoc, demoMode, profile, alertConfig]);

  useEffect(() => {
    refreshAirQuality();
  }, [refreshAirQuality]);

  // Preserve completed & custom tasks when reading or profile updates!
  useEffect(() => {
    setTasks((prevTasks) => {
      const generated = generatePersonalizedRoutine(reading, profile);
      const prevStatusMap = new Map(prevTasks.map((pt) => [pt.id, { completed: pt.completed, missed: pt.missed }]));
      const customTasks = prevTasks.filter((pt) => pt.isCustom);

      const merged = generated.map((g) => {
        const prevState = prevStatusMap.get(g.id);
        return prevState ? { ...g, completed: prevState.completed, missed: prevState.missed } : g;
      });

      const finalTasks = [...merged, ...customTasks];
      saveToStorage('breathewise_daily_tasks', finalTasks);
      return finalTasks;
    });
  }, [reading, profile]);

  const updateHistoryForToday = useCallback((updatedTasks: DailyRoutineTask[]) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const completedCount = updatedTasks.filter((tk) => tk.completed).length;
    setTaskHistory((prev) => {
      const filtered = prev.filter((d) => d.date !== todayStr);
      const next = [{ date: todayStr, completedCount, totalCount: updatedTasks.length }, ...filtered].slice(0, 14);
      saveToStorage('breathewise_task_history', next);
      return next;
    });
  }, []);

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const updated = prev.map((tk) =>
          tk.id === id ? { ...tk, completed: !tk.completed, missed: false } : tk
        );
        saveToStorage('breathewise_daily_tasks', updated);
        updateHistoryForToday(updated);
        return updated;
      });
    },
    [updateHistoryForToday]
  );

  const markTaskMissed = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const updated = prev.map((tk) =>
          tk.id === id ? { ...tk, missed: !tk.missed, completed: false } : tk
        );
        saveToStorage('breathewise_daily_tasks', updated);
        updateHistoryForToday(updated);
        return updated;
      });
    },
    [updateHistoryForToday]
  );

  const addCustomTask = useCallback(
    (title: string, timeSlot: 'morning' | 'afternoon' | 'evening', action: string) => {
      const newTask: DailyRoutineTask = {
        id: `custom_${Date.now()}`,
        timeSlot,
        timeLabel: timeSlot === 'morning' ? '08:30 AM' : timeSlot === 'afternoon' ? '02:00 PM' : '07:00 PM',
        activityTitle: title,
        category: 'custom',
        suggestedAction: action,
        reason: 'User-created family air protection reminder.',
        aqiContext: `Current AQI ${reading.aqi} (${reading.band.label})`,
        triggerCondition: 'Manual Household Schedule',
        affectedMembers: ['Household'],
        urgency: 'Recommended',
        practicalBenefit: 'Custom protection routine aligned with daily family schedule.',
        alternative: 'Reschedule to mid-afternoon dispersion window if needed.',
        completed: false,
        isCustom: true,
        costTier: 'Free',
      };
      setTasks((prev) => {
        const next = [...prev, newTask];
        saveToStorage('breathewise_daily_tasks', next);
        return next;
      });
      showToast('Added custom routine task');
    },
    [reading, showToast]
  );

  const regenerateTasks = useCallback(() => {
    setTasks((prev) => {
      const generated = generatePersonalizedRoutine(reading, profile);
      const prevStatusMap = new Map(prev.map((pt) => [pt.id, { completed: pt.completed, missed: pt.missed }]));
      const customTasks = prev.filter((pt) => pt.isCustom);
      const merged = generated.map((g) => {
        const s = prevStatusMap.get(g.id);
        return s ? { ...g, completed: s.completed, missed: s.missed } : g;
      });
      const next = [...merged, ...customTasks];
      saveToStorage('breathewise_daily_tasks', next);
      return next;
    });
    showToast('Daily routine refreshed (completed tasks preserved)');
  }, [reading, profile, showToast]);

  // Saved Locations & Geolocation
  const addSavedLocation = useCallback(
    (loc: SavedLocation) => {
      setSavedLocations((prev) => {
        if (prev.some((p) => p.id === loc.id || p.name.toLowerCase() === loc.name.toLowerCase())) {
          return prev;
        }
        const next = [loc, ...prev].slice(0, 10);
        saveToStorage('breathewise_saved_locations', next);
        return next;
      });
      showToast(`Saved location: ${loc.name}`);
    },
    [showToast]
  );

  const removeSavedLocation = useCallback((id: string) => {
    setSavedLocations((prev) => {
      const next = prev.filter((l) => l.id !== id);
      saveToStorage('breathewise_saved_locations', next);
      return next;
    });
  }, []);

  const selectLocation = useCallback((loc: SavedLocation) => {
    if (MONITORED_CITIES[loc.id]) {
      setActiveCustomLoc(null);
      setActiveCity(loc.id);
    } else {
      setActiveCustomLoc(loc);
      setActiveCity(loc.city.toLowerCase());
    }
  }, []);

  const requestBrowserGeolocation = useCallback(() => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      showToast('Browser geolocation is not supported on this device.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const geoLoc: SavedLocation = {
          id: `geo_${Date.now()}`,
          name: 'My Current Location',
          city: 'Current GPS Coordinates',
          state: 'Local Area',
          country: 'Detected',
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
          isCurrentGeolocation: true,
        };
        setDemoMode(false);
        setActiveCustomLoc(geoLoc);
        showToast('Located your GPS coordinates. Fetching nearest grid telemetry...');
      },
      () => {
        showToast(t.errors.geolocationDenied);
      },
      { timeout: 8000 }
    );
  }, [showToast, t.errors.geolocationDenied]);

  // Indoor Rooms & Filters
  const addIndoorRoom = useCallback((room: IndoorRoomConfig) => {
    setIndoorRooms((prev) => {
      const next = [...prev, room];
      saveToStorage('breathewise_indoor_rooms', next);
      return next;
    });
  }, []);

  const updateIndoorRoom = useCallback((room: IndoorRoomConfig) => {
    setIndoorRooms((prev) => {
      const next = prev.map((r) => (r.id === room.id ? room : r));
      saveToStorage('breathewise_indoor_rooms', next);
      return next;
    });
  }, []);

  const removeIndoorRoom = useCallback((id: string) => {
    setIndoorRooms((prev) => {
      const next = prev.filter((r) => r.id !== id);
      saveToStorage('breathewise_indoor_rooms', next);
      return next;
    });
  }, []);

  const addFilterTracker = useCallback((tracker: PurifierFilterTracker) => {
    setFilterTrackers((prev) => {
      const next = [...prev, tracker];
      saveToStorage('breathewise_filter_trackers', next);
      return next;
    });
  }, []);

  const resetFilterTracker = useCallback((id: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setFilterTrackers((prev) => {
      const next = prev.map((f) => (f.id === id ? { ...f, installedDate: today } : f));
      saveToStorage('breathewise_filter_trackers', next);
      return next;
    });
  }, []);

  const removeFilterTracker = useCallback((id: string) => {
    setFilterTrackers((prev) => {
      const next = prev.filter((f) => f.id !== id);
      saveToStorage('breathewise_filter_trackers', next);
      return next;
    });
  }, []);

  // Alerts
  const updateAlertConfig = useCallback((cfg: AlertConfig) => {
    setAlertConfig(cfg);
    saveToStorage('breathewise_alert_config', cfg);
  }, []);

  const markAlertRead = useCallback((id: string) => {
    setAlerts((prev) => {
      const next = prev.map((a) => (a.id === id ? { ...a, read: true } : a));
      saveToStorage('breathewise_alerts', next);
      return next;
    });
  }, []);

  const markAllAlertsRead = useCallback(() => {
    setAlerts((prev) => {
      const next = prev.map((a) => ({ ...a, read: true }));
      saveToStorage('breathewise_alerts', next);
      return next;
    });
  }, []);

  const requestBrowserNotificationPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Browser notifications are not supported in this browser.');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      updateAlertConfig({ ...alertConfig, browserNotificationsEnabled: true });
      showToast('Browser pollution alerts enabled.');
    } else {
      updateAlertConfig({ ...alertConfig, browserNotificationsEnabled: false });
      showToast('Notification permission was not granted.');
    }
  }, [alertConfig, showToast, updateAlertConfig]);

  // Impact Activity Logger
  const addImpactLog = useCallback((log: ImpactActivityLog) => {
    setImpactLogs((prev) => {
      const next = [log, ...prev];
      saveToStorage('breathewise_impact_logs', next);
      return next;
    });
  }, []);

  const removeImpactLog = useCallback((id: string) => {
    setImpactLogs((prev) => {
      const next = prev.filter((l) => l.id !== id);
      saveToStorage('breathewise_impact_logs', next);
      return next;
    });
  }, []);

  const loadPresetProfile = useCallback(
    (presetKey: string) => {
      const preset = PRESET_PROFILES[presetKey];
      if (preset) {
        setProfile(preset);
        setActiveCustomLoc(null);
        const cityKey = preset.location.city.toLowerCase().includes('delhi')
          ? 'delhi'
          : preset.location.city.toLowerCase().includes('guru')
          ? 'gurugram'
          : preset.location.city.toLowerCase().includes('kolkata')
          ? 'kolkata'
          : preset.location.city.toLowerCase().includes('kanpur')
          ? 'kanpur'
          : preset.location.city.toLowerCase().includes('mumbai')
          ? 'mumbai'
          : 'delhi';
        setActiveCity(cityKey);
        showToast(`Loaded ${preset.name} profile successfully`);
      }
    },
    [setProfile, showToast]
  );

  const toggleChallengeJoin = useCallback((id: string) => {
    setCommunityChallenges((prev) => {
      const updated = prev.map((c) =>
        c.id === id
          ? {
              ...c,
              isUserJoined: !c.isUserJoined,
              participantsCount: c.isUserJoined ? c.participantsCount - 1 : c.participantsCount + 1,
            }
          : c
      );
      saveToStorage('breathewise_challenges', updated);
      return updated;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        reading,
        setReading,
        activeCity,
        setActiveCity,
        savedLocations,
        addSavedLocation,
        removeSavedLocation,
        selectLocation,
        requestBrowserGeolocation,
        tasks,
        toggleTask,
        markTaskMissed,
        addCustomTask,
        regenerateTasks,
        taskHistory,
        indoorRooms,
        addIndoorRoom,
        updateIndoorRoom,
        removeIndoorRoom,
        filterTrackers,
        addFilterTracker,
        resetFilterTracker,
        removeFilterTracker,
        alertConfig,
        updateAlertConfig,
        alerts,
        markAlertRead,
        markAllAlertsRead,
        requestBrowserNotificationPermission,
        impactLogs,
        addImpactLog,
        removeImpactLog,
        activeTab,
        setActiveTab,
        theme,
        toggleTheme,
        language,
        setLanguage,
        t,
        demoMode,
        setDemoMode,
        loadPresetProfile,
        isLoading,
        refreshAirQuality,
        communityChallenges,
        toggleChallengeJoin,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
