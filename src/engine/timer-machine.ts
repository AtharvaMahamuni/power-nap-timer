import type { SessionMode } from '../data/presets';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';
export type SessionPhase = 'prep' | 'buffer' | 'rest' | 'wake' | 'done';
export type InertiaRiskLevel = 'none' | 'low' | 'moderate' | 'high';

export interface SessionConfig {
  mode: SessionMode;
  restMinutes: number;
  bufferMinutes: number;
  includeCoffeePrep?: boolean;
  wakeRampSeconds?: number;
}

export interface SessionPlan {
  mode: SessionMode;
  prepSeconds: number;
  bufferSeconds: number;
  restSeconds: number;
  wakeRampSeconds: number;
  totalSeconds: number;
  inertiaRisk: InertiaRiskLevel;
  inertiaWarning: string | null;
}

export interface PhaseSnapshot {
  phase: SessionPhase;
  phaseLabel: string;
  elapsedSeconds: number;
  remainingSeconds: number;
  progress: number; // 0..1
}

export const COFFEE_PREP_SECONDS = 120;
export const DEFAULT_WAKE_RAMP_SECONDS = 30;

export function assessInertiaRisk(mode: SessionMode, restMinutes: number): {
  level: InertiaRiskLevel;
  warning: string | null;
} {
  if (mode === 'nsdr') {
    return { level: 'none', warning: null };
  }
  if (restMinutes >= 32 && restMinutes <= 70) {
    return {
      level: 'high',
      warning:
        '32–70 minute naps often pull you into deep slow-wave sleep (Stage N3), causing heavy sleep inertia. Consider 26m NASA or a full 90m cycle.',
    };
  }
  if (restMinutes > 26 && restMinutes < 32) {
    return {
      level: 'moderate',
      warning:
        'Approaching 30 minutes of actual sleep borders slow-wave sleep. Add a +5m buffer with 25m rest or pick 26m NASA for a crisper wakeup.',
    };
  }
  return { level: 'low', warning: null };
}

export function calculateSessionPlan(config: SessionConfig): SessionPlan {
  const clampedRest = Math.max(1, Math.min(180, Math.round(config.restMinutes)));
  const clampedBuffer =
    config.mode === 'nsdr' ? 0 : Math.max(0, Math.min(30, Math.round(config.bufferMinutes)));
  const prepSeconds =
    config.mode === 'coffee' && config.includeCoffeePrep ? COFFEE_PREP_SECONDS : 0;
  const bufferSeconds = clampedBuffer * 60;
  const restSeconds = clampedRest * 60;
  const wakeRampSeconds = Math.min(
    restSeconds,
    Math.max(10, config.wakeRampSeconds ?? DEFAULT_WAKE_RAMP_SECONDS)
  );
  const totalSeconds = prepSeconds + bufferSeconds + restSeconds;
  const inertia = assessInertiaRisk(config.mode, clampedRest);

  return {
    mode: config.mode,
    prepSeconds,
    bufferSeconds,
    restSeconds,
    wakeRampSeconds,
    totalSeconds,
    inertiaRisk: inertia.level,
    inertiaWarning: inertia.warning,
  };
}

export function getPhaseSnapshot(plan: SessionPlan, elapsedSeconds: number): PhaseSnapshot {
  const safeElapsed = Math.max(0, Math.min(plan.totalSeconds, elapsedSeconds));
  const remainingSeconds = Math.max(0, Math.ceil(plan.totalSeconds - safeElapsed));
  const progress = plan.totalSeconds > 0 ? Math.min(1, safeElapsed / plan.totalSeconds) : 1;

  if (safeElapsed >= plan.totalSeconds) {
    return {
      phase: 'done',
      phaseLabel: 'Complete',
      elapsedSeconds: plan.totalSeconds,
      remainingSeconds: 0,
      progress: 1,
    };
  }

  if (plan.prepSeconds > 0 && safeElapsed < plan.prepSeconds) {
    return {
      phase: 'prep',
      phaseLabel: 'Caffeine Prep',
      elapsedSeconds: safeElapsed,
      remainingSeconds,
      progress,
    };
  }

  const afterPrep = safeElapsed - plan.prepSeconds;
  if (plan.bufferSeconds > 0 && afterPrep < plan.bufferSeconds) {
    return {
      phase: 'buffer',
      phaseLabel: 'Settling In',
      elapsedSeconds: safeElapsed,
      remainingSeconds,
      progress,
    };
  }

  const wakeThreshold = plan.totalSeconds - plan.wakeRampSeconds;
  if (safeElapsed >= wakeThreshold) {
    return {
      phase: 'wake',
      phaseLabel: plan.mode === 'nsdr' ? 'Gentle Return' : 'Gentle Wake Ramp',
      elapsedSeconds: safeElapsed,
      remainingSeconds,
      progress,
    };
  }

  return {
    phase: 'rest',
    phaseLabel: plan.mode === 'nsdr' ? 'Guided NSDR' : 'Active Rest',
    elapsedSeconds: safeElapsed,
    remainingSeconds,
    progress,
  };
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatClockTime(timestampMs: number): string {
  const date = new Date(timestampMs);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function isLateAfternoon(nowMs: number = Date.now()): boolean {
  const hour = new Date(nowMs).getHours();
  return hour >= 16 && hour < 22;
}

export interface NapWindowOption {
  label: string;
  minutes: number;
  bufferMinutes: number;
  wakeTimestampMs: number;
  wakeFormatted: string;
  note: string;
  href: string;
}

export function computeNapWindows(nowMs: number, latencyMinutes: number): NapWindowOption[] {
  const safeLatency = Math.max(0, Math.min(45, Math.round(latencyMinutes)));
  const specs = [
    {
      label: '10-Min Micro Reset',
      minutes: 10,
      note: 'Stage 1 alertness lift, zero grogginess',
      href: '/10-minute-power-nap-timer',
    },
    {
      label: '20-Min Power Nap',
      minutes: 20,
      note: 'Classic Stage 2 recharge',
      href: '/20-minute-power-nap-timer',
    },
    {
      label: '26-Min NASA Nap',
      minutes: 26,
      note: 'Rosekind 1995 cognitive performance window',
      href: '/26-minute-nasa-nap-timer',
    },
    {
      label: '90-Min Full Sleep Cycle',
      minutes: 90,
      note: 'Complete deep + REM cycle recovery',
      href: '/90-minute-sleep-cycle-nap-timer',
    },
  ];

  return specs.map((item) => {
    const wakeTimestampMs = nowMs + (safeLatency + item.minutes) * 60_000;
    return {
      label: item.label,
      minutes: item.minutes,
      bufferMinutes: safeLatency,
      wakeTimestampMs,
      wakeFormatted: formatClockTime(wakeTimestampMs),
      note: item.note,
      href: item.href,
    };
  });
}
