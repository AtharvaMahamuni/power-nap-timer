import type { FaqItem } from './pages';

export interface GuidePageData {
  slug: string; // e.g. 'power-nap-vs-nsdr'
  title: string;
  metaDescription: string;
  h1: string;
  summary: string;
  readTime: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  ctaLabel: string;
  ctaHref: string;
  faqs: FaqItem[];
}

export const GUIDES: GuidePageData[] = [
  {
    slug: 'power-nap-vs-nsdr',
    title: 'Power Nap vs. NSDR: Which One Should You Choose? | PowerNapTimer',
    metaDescription:
      'Compare a 20-minute power nap against 20-minute Non-Sleep Deep Rest (NSDR). Learn when to sleep, when to stay awake in deep rest, and how to avoid grogginess.',
    h1: 'Power Nap vs. NSDR: Which Rest Protocol Fits Today?',
    summary:
      'Both a 20-minute power nap and 20-minute Non-Sleep Deep Rest restore midday focus—but they work best in different situations.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'When a Power Nap Wins',
        paragraphs: [
          'Choose a 10–26 minute power nap when you feel genuinely sleepy (heavy eyelids, yawning, recent short night) and have a quiet space before ~3:30 PM. Light Stage 1–2 sleep directly clears accumulated adenosine and boosts vigilance.',
          'If you wake easily and want maximum alertness, pair caffeine immediately beforehand with our 20-minute Coffee Nap mode.',
        ],
      },
      {
        heading: 'When Guided NSDR Wins',
        paragraphs: [
          'Choose Guided NSDR (10m, 20m, or 30m) when your brain feels wired, stressed, or overstimulated—or when it is already late afternoon (after 4:00 PM) and falling asleep might steal nighttime sleep pressure.',
          'Because NSDR keeps you consciously guided through physiological sighs and a progressive body scan, you never lose half your break staring at the ceiling frustrated that you cannot fall asleep.',
        ],
      },
    ],
    ctaLabel: 'Try Guided NSDR Timer',
    ctaHref: '/nsdr',
    faqs: [
      {
        question: 'Can NSDR replace a missed night of sleep?',
        answer:
          'No daytime protocol fully replaces 7–9 hours of overnight sleep, but 20 minutes of NSDR meaningfully restores calm, patience, and daytime attention when sleeping is impossible.',
      },
      {
        question: 'What if I fall asleep during NSDR?',
        answer:
          'That simply means your body needed sleep. The gentle return chime at 20 minutes still wakes you before deep Stage N3 slow-wave sleep.',
      },
    ],
  },
  {
    slug: 'how-to-avoid-sleep-inertia',
    title: 'How to Avoid Sleep Inertia After a Nap | PowerNapTimer',
    metaDescription:
      'Understand why 30–60 minute naps leave you groggy (Stage N3 slow-wave sleep) and how fall-asleep buffers, 26-minute NASA timing, and gentle wake ramps prevent it.',
    h1: 'How to Avoid Sleep Inertia After a Nap',
    summary:
      'Post-nap grogginess is caused by waking up in the middle of deep slow-wave sleep. Three timing rules eliminate it.',
    readTime: '4 min read',
    sections: [
      {
        heading: '1. Stay Out of the 32–70 Minute Danger Zone',
        paragraphs: [
          'Human naps generally enter slow-wave delta sleep (Stage N3) around 30 minutes after sleep onset. Being pulled out of N3 triggers sleep inertia—temporary cognitive slowing, heavy limbs, and disorientation lasting 20 to 60 minutes.',
          'To stay crisp, keep actual sleep between 10 and 26 minutes—or commit to a full 90-minute ultradian sleep cycle so you wake at the light-sleep boundary.',
        ],
      },
      {
        heading: '2. Account for Fall-Asleep Latency',
        paragraphs: [
          'If it takes you 8 minutes to fall asleep and you set a flat 20-minute timer, you only get 12 minutes of rest. Worse, if you set 35 minutes hoping to compensate and happen to fall asleep in 2 minutes, you hit N3. Our Fall-Asleep Buffer (+5m / +10m) makes that transition explicit.',
        ],
      },
      {
        heading: '3. Replace Harsh Buzzers with a 30-Second Wake Ramp',
        paragraphs: [
          'Abrupt phone alarms jolt your sympathetic nervous system. PowerNapTimer fades ambient masking out first, then raises a warm Singing Bowl or Dawn Bell smoothly from low volume over 30 seconds.',
        ],
      },
    ],
    ctaLabel: 'Open 26-Min NASA Nap Timer',
    ctaHref: '/26-minute-nasa-nap-timer',
    faqs: [
      {
        question: 'How long does sleep inertia last if I oversleep a nap?',
        answer:
          'Mild sleep inertia clears in 15–30 minutes, especially with bright daylight, cool water on your face, and light movement.',
      },
    ],
  },
  {
    slug: 'coffee-nap-science',
    title: 'Coffee Nap Science: Why 20 Minutes + Caffeine Works | PowerNapTimer',
    metaDescription:
      'Learn the neuroscience behind coffee naps: how sleep clears adenosine while caffeine crosses the blood-brain barrier in ~20 minutes for peak alertness.',
    h1: 'Coffee Nap Science: Adenosine Clearance + Caffeine Peak',
    summary:
      'A coffee nap works because two independent biological timers align right around minute twenty.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Two Clocks Moving at Once',
        paragraphs: [
          'Adenosine accumulates during waking hours and binds to brain receptors to signal tiredness. Light sleep actively clears adenosine from those receptors—even in a brief 15 to 20 minute nap.',
          'Meanwhile, orally consumed caffeine requires roughly 20 to 25 minutes to pass through your digestive tract, enter circulation, and reach the brain. Sleeping during that absorption window lets caffeine bind to newly cleared receptors when your gentle alarm chimes.',
        ],
      },
      {
        heading: 'Practical Rules for a Clean Coffee Nap',
        paragraphs: [
          'Drink quickly (espresso, cold brew, or black coffee works faster than sipping a large hot latte over 15 minutes), lie down immediately, cap the nap at 20 minutes, and keep coffee naps early enough that caffeine will not disturb nighttime sleep.',
        ],
      },
    ],
    ctaLabel: 'Start 20-Min Coffee Nap',
    ctaHref: '/coffee-nap-timer',
    faqs: [
      {
        question: 'Can I use green tea or matcha for a coffee nap?',
        answer:
          'Yes, though tea contains lower caffeine (~30–70 mg) and L-theanine, producing a gentler lift than espresso or filter coffee (~100–180 mg).',
      },
    ],
  },
  {
    slug: 'nasa-nap-study',
    title: 'The 26-Minute NASA Nap Study Explained | PowerNapTimer',
    metaDescription:
      'Summary of Dr. Mark Rosekind’s 1995 NASA Ames cockpit fatigue study: why 25.8 minutes of sleep boosted pilot performance 34% and alertness 54%.',
    h1: 'The 26-Minute NASA Nap Study Explained',
    summary:
      'How a landmark NASA Ames Research Center experiment turned a 26-minute rest period into the benchmark workplace power nap.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'What NASA Tested',
        paragraphs: [
          'In the mid-1990s, Dr. Mark Rosekind and the NASA Ames Fatigue Countermeasures Program studied commercial long-haul flight crews experiencing circadian fatigue. One group received a planned 40-minute cockpit rest opportunity in rotation, while the control group stayed awake.',
          'EEG recordings showed that resting pilots fell asleep quickly and averaged 25.8 minutes of actual sleep (primarily Stage 1 and Stage 2).',
        ],
      },
      {
        heading: 'Measured Performance Gains',
        paragraphs: [
          'During subsequent critical approach and landing phases, the 26-minute nap group demonstrated a 34% improvement in psychomotor vigilance / task performance and a 54% increase in physiological alertness compared with non-napping crews—without impairing landing safety with sleep inertia.',
        ],
      },
    ],
    ctaLabel: 'Launch 26-Min NASA Nap Timer',
    ctaHref: '/26-minute-nasa-nap-timer',
    faqs: [
      {
        question: 'Should I set 26 minutes or 40 minutes?',
        answer:
          'Set 26 minutes if you fall asleep quickly, or select 26m + a 10m Fall-Asleep Buffer if you want to match the full 36–40 minute rest opportunity from the NASA protocol.',
      },
    ],
  },
];

export const CONSOLIDATED_FAQS: FaqItem[] = [
  {
    question: 'What is the single best power nap length for daily focus?',
    answer:
      '20 minutes (or 26 minutes following the NASA protocol) is the most reliable daily duration—long enough for Stage 2 restoration, short enough to avoid deep slow-wave sleep inertia.',
  },
  {
    question: 'Why does PowerNapTimer include Guided NSDR?',
    answer:
      'Many people lie down for a 20-minute nap and feel frustrated when they cannot fall asleep. Guided NSDR (Non-Sleep Deep Rest) gives you a structured breath and body-scan protocol that restores calm and clarity even while fully awake.',
  },
  {
    question: 'Do the ambient soundscapes download large audio files?',
    answer:
      'No. Brown Noise, Pink Noise, Warm Rain, Ocean Surf, Forest Air, and the Harmonic Pad are synthesized in real time via the browser Web Audio API—zero downloads, zero ads, and zero loop clicks.',
  },
  {
    question: 'How does the Sleep Inertia Guardrail work?',
    answer:
      'If you choose a custom duration between 32 and 70 minutes, PowerNapTimer shows a gentle inline warning explaining the slow-wave sleep risk and offers one-tap switches to 26m NASA or a full 90m cycle.',
  },
  {
    question: 'Will my mobile browser stop the alarm when the screen turns off?',
    answer:
      'Mobile OS power management can suspend background browser tabs. PowerNapTimer requests Screen Wake Lock, registers lock-screen Media Session controls, and includes an OLED Dim Screen mode so you can leave the display safely dimmed. For high-stakes deadlines, always keep a native phone alarm as backup.',
  },
  {
    question: 'Are my preferences or nap settings sent to any server?',
    answer:
      'No. PowerNapTimer runs 100% locally in your browser. Preferences like your default sound mix and wake tone are saved only in your browser localStorage.',
  },
];

export function getGuide(slug: string): GuidePageData {
  const match = GUIDES.find((g) => g.slug === slug);
  if (!match) throw new Error(`Unknown guide slug: ${slug}`);
  return match;
}
