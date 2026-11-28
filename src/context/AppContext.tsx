'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { AirQualityReading, DailyRoutineTask, FamilyProfile, CommunityChallenge } from '@/types';
import { DEFAULT_PROFILE, PRESET_PROFILES } from '@/lib/profiles-preset';
import { getSimulatedReading, MONITORED_CITIES } from '@/lib/air-quality-service';
import { generatePersonalizedRoutine } from '@/lib/safety-rules-engine';

interface AppContextType {
  profile: FamilyProfile;
  setProfile: (profile: FamilyProfile) => void;
  reading: AirQualityReading;
  setReading: (reading: AirQualityReading) => void;
  activeCity: string;
  setActiveCity: (city: string) => void;
  tasks: DailyRoutineTask[];
  toggleTask: (id: string) => void;
  regenerateTasks: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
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
    description: 'Complete the BreatheWise 4-room indoor audit and eliminate indoor incense and unvented frying smoke.',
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

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<FamilyProfile>(DEFAULT_PROFILE);
  const [activeCity, setActiveCity] = useState<string>('delhi');
  const [reading, setReading] = useState<AirQualityReading>(getSimulatedReading('delhi'));
  const [tasks, setTasks] = useState<DailyRoutineTask[]>([]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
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

  // Initialize from LocalStorage
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('breathewise_profile');
      if (savedProfile) {
        setProfileState(JSON.parse(savedProfile));
      }

      const savedTheme = localStorage.getItem('breathewise_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setTheme(savedTheme);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }

      const savedChallenges = localStorage.getItem('breathewise_challenges');
      if (savedChallenges) {
        setCommunityChallenges(JSON.parse(savedChallenges));
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  // Update profile and persist
  const setProfile = useCallback((newProfile: FamilyProfile) => {
    setProfileState(newProfile);
    try {
      localStorage.setItem('breathewise_profile', JSON.stringify(newProfile));
    } catch (e) {
      console.warn('Failed saving profile', e);
    }
  }, []);

  // Toggle Theme
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('breathewise_theme', next);
      } catch (e) {
        console.warn(e);
      }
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
      const cityConfig = MONITORED_CITIES[activeCity.toLowerCase()] || MONITORED_CITIES.delhi;
      const modeParam = demoMode ? 'demo' : 'auto';
      const res = await fetch(`/api/air-quality?city=${activeCity}&mode=${modeParam}&lat=${cityConfig.lat}&lon=${cityConfig.lon}`);

      if (res.ok) {
        const data: AirQualityReading = await res.json();
        setReading(data);
      } else {
        setReading(getSimulatedReading(activeCity));
      }
    } catch (err) {
      console.warn('Air quality refresh error, using fallback simulated reading', err);
      setReading(getSimulatedReading(activeCity));
    } finally {
      setIsLoading(false);
    }
  }, [activeCity, demoMode]);

  // Update air quality when city or demoMode changes
  useEffect(() => {
    refreshAirQuality();
  }, [refreshAirQuality]);

  // Regenerate routine tasks when reading or profile changes
  useEffect(() => {
    const newTasks = generatePersonalizedRoutine(reading, profile);
    setTasks(newTasks);
  }, [reading, profile]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const regenerateTasks = useCallback(() => {
    const newTasks = generatePersonalizedRoutine(reading, profile);
    setTasks(newTasks);
    showToast('Daily routine recalculated based on current air quality');
  }, [reading, profile, showToast]);

  const loadPresetProfile = useCallback((presetKey: string) => {
    const preset = PRESET_PROFILES[presetKey];
    if (preset) {
      setProfile(preset);
      // Also match the city if in preset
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
  }, [setProfile, showToast]);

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
      try {
        localStorage.setItem('breathewise_challenges', JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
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
        tasks,
        toggleTask,
        regenerateTasks,
        activeTab,
        setActiveTab,
        theme,
        toggleTheme,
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
