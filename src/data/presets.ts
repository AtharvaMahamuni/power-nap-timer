export type SessionMode = 'nap' | 'coffee' | 'nsdr';

export type SoundChannelId =
  | 'brown-noise'
  | 'pink-noise'
  | 'rain'
  | 'ocean'
  | 'wind'
  | 'drone';

export type WakeToneId =
  | 'singing-bowl'
  | 'dawn-bells'
  | 'birdsong'
  | 'soft-pulse';

export interface SoundChannelSpec {
  id: SoundChannelId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface WakeToneSpec {
  id: WakeToneId;
  label: string;
  description: string;
}

export interface NapPresetSpec {
  id: string;
  label: string;
  shortLabel: string;
  minutes: number;
  mode: SessionMode;
  stageTarget: string;
  inertiaRisk: 'Minimal' | 'Very Low' | 'Low' | 'Moderate';
  defaultSound: SoundChannelId | 'off';
  defaultWakeTone: WakeToneId;
  href: string;
}

export interface NsdrStage {
  id: string;
  label: string;
  startRatio: number; // 0..1
  colorVar: string;
  cue: string;
  guidance: string;
}

export interface NsdrProtocolSpec {
  id: 'nsdr-10' | 'nsdr-20' | 'nsdr-30';
  minutes: 10 | 20 | 30;
  label: string;
  shortLabel: string;
  subtitle: string;
  defaultSound: SoundChannelId;
  href: string;
  stages: NsdrStage[];
}

export const SOUND_CHANNELS: SoundChannelSpec[] = [
  {
    id: 'brown-noise',
    label: 'Brown Noise',
    shortLabel: 'Brown',
    description: 'Deep, warm -6 dB/octave rumble ideal for masking speech and office noise.',
  },
  {
    id: 'pink-noise',
    label: 'Pink Noise',
    shortLabel: 'Pink',
    description: 'Balanced natural -3 dB/octave spectrum that softens sudden room sounds.',
  },
  {
    id: 'rain',
    label: 'Warm Rain',
    shortLabel: 'Rain',
    description: 'Steady window rainfall bed with soft droplet texture.',
  },
  {
    id: 'ocean',
    label: 'Ocean Surf',
    shortLabel: 'Ocean',
    description: 'Slow rhythmic tide swells that encourage slower breathing.',
  },
  {
    id: 'wind',
    label: 'Forest Air',
    shortLabel: 'Wind',
    description: 'Gentle filtered canopy breeze with soft harmonic movement.',
  },
  {
    id: 'drone',
    label: 'Harmonic Pad',
    shortLabel: 'Drone',
    description: 'Low, warm fifths drone tuned for guided NSDR and stillness.',
  },
];

export const WAKE_TONES: WakeToneSpec[] = [
  {
    id: 'singing-bowl',
    label: 'Singing Bowl',
    description: 'Resonant warm bowl harmonic rising slowly over 30 seconds.',
  },
  {
    id: 'dawn-bells',
    label: 'Dawn Bells',
    description: 'Soft ascending two-note chime designed to avoid startle.',
  },
  {
    id: 'birdsong',
    label: 'Morning Birdsong',
    description: 'Gentle acoustic morning motif for natural awakening.',
  },
  {
    id: 'soft-pulse',
    label: 'Soft Pulse',
    description: 'Clear warm tone pulse for deeper sleepers or noisy rooms.',
  },
];

export const NAP_PRESETS: NapPresetSpec[] = [
  {
    id: 'micro-10',
    label: '10-Min Micro Reset',
    shortLabel: '10m',
    minutes: 10,
    mode: 'nap',
    stageTarget: 'Stage 1 (Light)',
    inertiaRisk: 'Minimal',
    defaultSound: 'brown-noise',
    defaultWakeTone: 'dawn-bells',
    href: '/10-minute-power-nap-timer',
  },
  {
    id: 'quick-15',
    label: '15-Min Quick Reset',
    shortLabel: '15m',
    minutes: 15,
    mode: 'nap',
    stageTarget: 'Stage 1 -> Early Stage 2',
    inertiaRisk: 'Minimal',
    defaultSound: 'rain',
    defaultWakeTone: 'singing-bowl',
    href: '/15-minute-power-nap-timer',
  },
  {
    id: 'power-20',
    label: '20-Min Power Nap',
    shortLabel: '20m',
    minutes: 20,
    mode: 'nap',
    stageTarget: 'Stage 1 -> Stage 2',
    inertiaRisk: 'Very Low',
    defaultSound: 'rain',
    defaultWakeTone: 'singing-bowl',
    href: '/20-minute-power-nap-timer',
  },
  {
    id: 'nasa-26',
    label: '26-Min NASA Nap',
    shortLabel: '26m NASA',
    minutes: 26,
    mode: 'nap',
    stageTarget: 'Stage 2 (Pre-N3)',
    inertiaRisk: 'Low',
    defaultSound: 'wind',
    defaultWakeTone: 'dawn-bells',
    href: '/26-minute-nasa-nap-timer',
  },
  {
    id: 'cycle-90',
    label: '90-Min Full Cycle',
    shortLabel: '90m',
    minutes: 90,
    mode: 'nap',
    stageTarget: 'Full Ultradian (Light -> Deep -> REM)',
    inertiaRisk: 'Low',
    defaultSound: 'ocean',
    defaultWakeTone: 'birdsong',
    href: '/90-minute-sleep-cycle-nap-timer',
  },
];

export const COFFEE_NAP_PRESET: NapPresetSpec = {
  id: 'coffee-20',
  label: '20-Min Coffee Nap',
  shortLabel: 'Coffee 20m',
  minutes: 20,
  mode: 'coffee',
  stageTarget: 'Stage 2 + Caffeine Peak',
  inertiaRisk: 'Very Low',
  defaultSound: 'brown-noise',
  defaultWakeTone: 'dawn-bells',
  href: '/coffee-nap-timer',
};

export const NSDR_PROTOCOLS: NsdrProtocolSpec[] = [
  {
    id: 'nsdr-10',
    minutes: 10,
    label: '10-Min Rapid NSDR Reset',
    shortLabel: '10m NSDR',
    subtitle: 'Fast nervous-system downshift between meetings using physiological sighs and a rapid body scan.',
    defaultSound: 'pink-noise',
    href: '/nsdr/10-minute-nsdr',
    stages: [
      {
        id: 'settle',
        label: 'Settle',
        startRatio: 0,
        colorVar: 'var(--timeline-thinking)',
        cue: 'Lie flat or recline comfortably. Let your shoulders drop away from your ears and soften your jaw.',
        guidance: 'Close your eyes softly. Notice the weight of your body supported beneath you. You do not need to fall asleep.',
      },
      {
        id: 'breath',
        label: 'Sighs',
        startRatio: 0.12,
        colorVar: 'var(--timeline-read)',
        cue: 'Take 3 physiological sighs: double inhale through the nose, followed by one long, slow exhale through the mouth.',
        guidance: 'Inhale deeply through your nose, pause, take a second top-off sip of air, then exhale long and slow. Let your heart rate settle.',
      },
      {
        id: 'scan',
        label: 'Body Scan',
        startRatio: 0.32,
        colorVar: 'var(--timeline-edit)',
        cue: 'Move awareness gently from forehead and jaw -> shoulders -> hands -> chest -> hips -> legs -> soles of your feet.',
        guidance: 'Bring attention to your forehead and eyes, letting tension melt. Scan down through your arms and palms, torso, hips, and down to your toes.',
      },
      {
        id: 'stillness',
        label: 'Stillness',
        startRatio: 0.72,
        colorVar: 'var(--timeline-grep)',
        cue: 'Rest attention on the effortless rise and fall of your belly. Count backwards silently from 10 to 1 on each exhale.',
        guidance: 'Let thoughts drift past like background sound. Simply notice each natural exhale, heavy and unhurried.',
      },
      {
        id: 'return',
        label: 'Return',
        startRatio: 0.88,
        colorVar: 'var(--timeline-done)',
        cue: 'Wiggle fingers and toes, take one energizing inhale, and open your eyes slowly as the chime rises.',
        guidance: 'Deepen your breath. Gently move your fingers and toes, stretch your wrists, and return to the room feeling clear and steady.',
      },
    ],
  },
  {
    id: 'nsdr-20',
    minutes: 20,
    label: '20-Min Classic Power NSDR',
    shortLabel: '20m NSDR',
    subtitle: 'Complete midday restoration protocol with paced breathing, bilateral body rotation, and quiet integration.',
    defaultSound: 'drone',
    href: '/nsdr/20-minute-nsdr',
    stages: [
      {
        id: 'settle',
        label: 'Settle',
        startRatio: 0,
        colorVar: 'var(--timeline-thinking)',
        cue: 'Find a quiet surface. Unclench your teeth, relax your tongue from the roof of your mouth, and exhale completely.',
        guidance: 'Settle into stillness. Let the floor or chair hold every ounce of weight. Release any effort to solve or plan.',
      },
      {
        id: 'breath',
        label: 'Downshift',
        startRatio: 0.12,
        colorVar: 'var(--timeline-read)',
        cue: '4 physiological sighs, then transition into slow nasal breathing with exhales twice as long as inhales.',
        guidance: 'Double inhale through the nose, long unhurried exhale. Now allow a smooth 4-second inhale and an 8-second exhale.',
      },
      {
        id: 'scan',
        label: 'Body Rotation',
        startRatio: 0.30,
        colorVar: 'var(--timeline-edit)',
        cue: 'Progressive rotation: Right hand & arm -> Left hand & arm -> Face & throat -> Chest & spine -> Right leg -> Left leg.',
        guidance: 'Notice your right thumb, index finger, palm, forearm, and shoulder. Now mirror that warmth across your left arm, then soften the chest and legs.',
      },
      {
        id: 'stillness',
        label: 'Deep Rest',
        startRatio: 0.72,
        colorVar: 'var(--timeline-grep)',
        cue: 'Feel the entire body as one warm, heavy field of stillness. Notice the quiet pause at the bottom of each exhale.',
        guidance: 'Rest in effortless awareness. Nothing to do and nowhere to go. Simply observe the quiet stillness at the end of every breath.',
      },
      {
        id: 'return',
        label: 'Return',
        startRatio: 0.88,
        colorVar: 'var(--timeline-done)',
        cue: 'Re-orient to sounds in your room, roll wrists and ankles, and open your eyes gradually.',
        guidance: 'Take a fuller breath in. Notice the temperature of the air, gently move your hands and feet, and open your eyes refreshed.',
      },
    ],
  },
  {
    id: 'nsdr-30',
    minutes: 30,
    label: '30-Min Deep Recovery NSDR',
    shortLabel: '30m NSDR',
    subtitle: 'Extended non-sleep Yoga Nidra style recovery for high mental load, travel fatigue, or late-day stress.',
    defaultSound: 'rain',
    href: '/nsdr/30-minute-nsdr',
    stages: [
      {
        id: 'settle',
        label: 'Settle',
        startRatio: 0,
        colorVar: 'var(--timeline-thinking)',
        cue: 'Set an intention to rest without forcing sleep. Dim lights or engage Dim Screen mode.',
        guidance: 'Give yourself permission for thirty minutes of uninterrupted rest. Feel every point of contact between your body and the surface below.',
      },
      {
        id: 'breath',
        label: 'Breath & Release',
        startRatio: 0.14,
        colorVar: 'var(--timeline-read)',
        cue: '5 physiological sighs followed by slow 4-second inhale / 7-second exhale cadence.',
        guidance: 'Release tension on every long exhale. Imagine each exhale carrying residual mental noise outward.',
      },
      {
        id: 'scan',
        label: 'Full Body Scan',
        startRatio: 0.30,
        colorVar: 'var(--timeline-edit)',
        cue: 'Slow point-by-point scan: Crown -> Eyes -> Jaw -> Neck -> Shoulders -> Arms -> Belly -> Hips -> Knees -> Ankles -> Feet.',
        guidance: 'Move patiently through each region of the body, spending several breaths softening the jaw, shoulders, lower back, and legs.',
      },
      {
        id: 'stillness',
        label: 'Non-Sleep Rest',
        startRatio: 0.72,
        colorVar: 'var(--timeline-grep)',
        cue: 'Rest between waking and sleep—alert to sensation, completely relaxed in muscle tone.',
        guidance: 'Hover comfortably in calm, weightless awareness. If your mind wanders, gently return to the sensation of your hands resting.',
      },
      {
        id: 'return',
        label: 'Return',
        startRatio: 0.88,
        colorVar: 'var(--timeline-done)',
        cue: 'Gradual awakening with morning chimes: stretch gently, sit up slowly, and hydrate.',
        guidance: 'Bring gentle movement back to fingers and toes, take a clean deep breath, and sit up unhurriedly when ready.',
      },
    ],
  },
];
