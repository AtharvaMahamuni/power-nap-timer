import type { SoundChannelId, WakeToneId } from '../data/presets';

export interface UserPreferences {
  volumes: Record<SoundChannelId, number>;
  wakeTone: WakeToneId;
  wakeVolume: number;
  voiceGuidance: boolean;
  wakeLockEnabled: boolean;
}

const STORAGE_KEY = 'powernaptimer_prefs_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  volumes: {
    'brown-noise': 0,
    'pink-noise': 0,
    rain: 0.45,
    ocean: 0,
    wind: 0,
    drone: 0,
  },
  wakeTone: 'singing-bowl',
  wakeVolume: 0.65,
  voiceGuidance: true,
  wakeLockEnabled: true,
};

export function loadPreferences(): UserPreferences {
  if (typeof window === 'undefined' || !window.localStorage) {
    return structuredClone(DEFAULT_PREFERENCES);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PREFERENCES);
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      volumes: { ...DEFAULT_PREFERENCES.volumes, ...(parsed.volumes ?? {}) },
      wakeTone: parsed.wakeTone ?? DEFAULT_PREFERENCES.wakeTone,
      wakeVolume:
        typeof parsed.wakeVolume === 'number'
          ? Math.max(0.1, Math.min(1, parsed.wakeVolume))
          : DEFAULT_PREFERENCES.wakeVolume,
      voiceGuidance:
        typeof parsed.voiceGuidance === 'boolean'
          ? parsed.voiceGuidance
          : DEFAULT_PREFERENCES.voiceGuidance,
      wakeLockEnabled:
        typeof parsed.wakeLockEnabled === 'boolean'
          ? parsed.wakeLockEnabled
          : DEFAULT_PREFERENCES.wakeLockEnabled,
    };
  } catch {
    return structuredClone(DEFAULT_PREFERENCES);
  }
}

export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore quota / private browsing storage restrictions
  }
}
