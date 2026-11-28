// Versioned localStorage persistence & migration utility
// Ensures backward compatibility and prevents accidental data loss during upgrades

export const STORAGE_VERSION = 2;
const VERSION_KEY = 'breathewise_schema_version';

export function runStorageMigrations(): void {
  if (typeof window === 'undefined') return;
  try {
    const rawVersion = window.localStorage.getItem(VERSION_KEY);
    const currentVersion = rawVersion ? parseInt(rawVersion, 10) : 1;

    if (currentVersion < 2) {
      // Migrate v1 profile to v2 (ensure new fields have safe defaults)
      const rawProfile = window.localStorage.getItem('breathewise_profile');
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile);
        if (parsed && typeof parsed === 'object') {
          if (!parsed.preferences) parsed.preferences = {};
          if (!parsed.preferences.preferredLanguage) {
            parsed.preferences.preferredLanguage = 'en';
          }
          if (parsed.preferences.aiExternalSharingConsent === undefined) {
            parsed.preferences.aiExternalSharingConsent = false;
          }
          window.localStorage.setItem('breathewise_profile', JSON.stringify(parsed));
        }
      }
      window.localStorage.setItem(VERSION_KEY, String(STORAGE_VERSION));
    }
  } catch (err) {
    console.warn('Storage migration check skipped:', err);
  }
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Failed to persist ${key}:`, err);
  }
}
