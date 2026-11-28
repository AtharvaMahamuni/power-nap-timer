import type { FaqItem } from './pages';

export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuidePageData {
  slug: string;
  funnelLabel: 'Fundamentals' | 'Comparison' | 'Troubleshooting' | 'Science';
  title: string;
  metaDescription: string;
  h1: string;
  summary: string;
  quickAnswer: string;
  readTime: string;
  sections: GuideSection[];
  references: string[];
  ctaLabel: string;
  ctaHref: string;
  faqs: FaqItem[];
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export const GUIDES: GuidePageData[] = [
  {
    slug: 'what-is-nsdr-non-sleep-deep-rest',
    funnelLabel: 'Fundamentals',
    title: 'What Is Non-Sleep Deep Rest (NSDR)? Complete Guide | PowerNapTimer',
    metaDescription:
      'Learn what Non-Sleep Deep Rest (NSDR) is, how it differs from meditation and naps, why physiological sighs calm your nervous system, and how to run a 10–20 minute session.',
    h1: 'What Is Non-Sleep Deep Rest (NSDR)?',
    summary:
      'A practical beginner guide to Non-Sleep Deep Rest: how structured breathing and body-scan rotation restore focus without requiring sleep.',
    quickAnswer:
      'Non-Sleep Deep Rest (NSDR) is a secular, guided relaxation protocol—adapted from Yoga Nidra and respiratory physiology—that combines slow exhales (physiological sighs) with systematic body-scan attention. In 10 to 30 minutes, it shifts the nervous system out of stress without risking sleep inertia.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'How does NSDR actually work in the body?',
        paragraphs: [
          'When you are mentally overloaded, trying to force yourself to sleep during a 20-minute break often backfires—your mind keeps rehearsing tasks while you watch the clock.',
          'NSDR solves this by giving your conscious attention two simple, non-verbal anchors: lengthened exhalations and a structured progression through physical sensations from head to toe. Slow, exhale-biased breathing—especially cyclic physiological sighing—activates vagal pathways that slow heart rate and reduce physiological arousal.',
        ],
        bullets: [
          'Stage 1 — Settle: Release jaw tension, drop shoulders, and let the floor support your weight.',
          'Stage 2 — Physiological Sighs: Double-inhale through the nose followed by one long slow exhale.',
          'Stage 3 — Body-Scan Rotation: Move attention methodically across fingers, arms, torso, and legs.',
          'Stage 4 — Stillness & Return: Hover in calm waking rest before gently re-orienting.',
        ],
      },
      {
        heading: 'How is NSDR different from meditation or a power nap?',
        paragraphs: [
          'Traditional mindfulness meditation often asks you to sit upright and observe thoughts with minimal cues. NSDR is normally done lying down or reclined with explicit physical instructions, making it far easier when you are exhausted or overstimulated.',
        ],
        table: {
          headers: ['Method', 'Posture', 'Goal', 'Grogginess Risk'],
          rows: [
            ['Power Nap (10–26m)', 'Reclined / flat', 'Light Stage 1–2 sleep', 'Very low under 26m'],
            ['Guided NSDR (10–30m)', 'Flat / reclined', 'Waking parasympathetic rest', 'None (zero inertia)'],
            ['Seated Meditation', 'Upright', 'Attention & awareness training', 'None'],
          ],
        },
      },
      {
        heading: 'When should you use 10m, 20m, or 30m NSDR?',
        paragraphs: [
          'Choose 10-minute NSDR between back-to-back calls when you only need a rapid nervous-system reset. Choose 20-minute NSDR as a direct midday replacement for a power nap when you cannot fall asleep or when it is already late afternoon.',
          'Choose 30-minute NSDR after travel, intense study blocks, or high emotional load—gaining deep physical unwinding without stepping into the 30-minute sleep inertia trap.',
        ],
      },
    ],
    references: [
      'Balban MY, Neri E, Kogon MM, et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine.',
      'Huberman Lab / Stanford Neurobiology protocols popularizing secular NSDR & Yoga Nidra body-scan pacing.',
    ],
    ctaLabel: 'Open Guided NSDR Player',
    ctaHref: '/nsdr',
    faqs: [
      {
        question: 'Do I need headphones for Guided NSDR?',
        answer:
          'Headphones help block room distractions, but you can also run PowerNapTimer on a speaker or in Silent Bell Cues mode with on-screen prompts.',
      },
      {
        question: 'Is it bad if I accidentally fall asleep during NSDR?',
        answer:
          'Not at all. Falling asleep means your body had sleep pressure; our 10–20 minute return chime wakes you before deep slow-wave sleep sets in.',
      },
      {
        question: 'Can I do NSDR at 5:00 PM without hurting tonight’s sleep?',
        answer:
          'Yes. Because NSDR does not rely on slow-wave sleep, late-day sessions calm stress without stealing your nighttime sleep drive.',
      },
    ],
  },
  {
    slug: 'power-nap-vs-nsdr',
    funnelLabel: 'Comparison',
    title: 'Power Nap vs. NSDR: Which One Should You Choose? | PowerNapTimer',
    metaDescription:
      'Compare a 20-minute power nap against 20-minute Non-Sleep Deep Rest (NSDR). Learn when to sleep, when to stay awake in deep rest, and how to avoid grogginess.',
    h1: 'Power Nap vs. NSDR: Which Rest Protocol Fits Today?',
    summary:
      'Both a 20-minute power nap and 20-minute Non-Sleep Deep Rest restore midday focus—but each wins under different conditions.',
    quickAnswer:
      'Take a 10–26 minute power nap when your eyes feel heavy before 3:30 PM and you fall asleep easily. Choose Guided NSDR when your mind is racing, you cannot fall asleep within 10 minutes, or it is already late afternoon.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'When does a Power Nap work better than NSDR?',
        paragraphs: [
          'When you had a short night or feel unmistakable physical sleepiness (heavy eyelids, yawning, slowed reading speed), light Stage 1 and Stage 2 sleep directly clears accumulated adenosine and sharpens reaction speed.',
          'If you wake up cleanly from 20 minutes and want maximum afternoon vigilance, pairing caffeine immediately beforehand in Coffee Nap mode multiplies alertness.',
        ],
        bullets: [
          'Best window: 1:00 PM to 3:30 PM (during the natural post-lunch circadian dip).',
          'Best durations: 10m Micro Reset, 20m Power Nap, or 26m NASA Nap.',
          'Use a +5m or +10m Fall-Asleep Buffer if it takes you a few minutes to drift off.',
        ],
      },
      {
        heading: 'When does Guided NSDR beat a Power Nap?',
        paragraphs: [
          'If you lie down feeling wired, anxious, or caffeinated, forcing a nap turns a 20-minute break into 20 minutes of clock-watching frustration. Guided NSDR meets a busy brain halfway by occupying attention with breath ratios and body-scan cues.',
          'NSDR is also the clear winner after 4:00 PM when sleeping even 20 minutes might push back your bedtime.',
        ],
        table: {
          headers: ['Situation', 'Recommended Option', 'Why'],
          rows: [
            ['Sleepy at 2:00 PM', '20m Power Nap or 26m NASA', 'Clears adenosine via Stage 1–2 sleep'],
            ['Wired / stressed at 2:00 PM', '20m Guided NSDR', 'Downshifts heart rate without needing sleep'],
            ['Tired after 4:00 PM', '10m or 20m NSDR', 'Zero impact on nighttime sleep pressure'],
            ['Need peak alertness fast', '20m Coffee Nap', 'Sleep + caffeine peak together at minute 20'],
          ],
        },
      },
    ],
    references: [
      'Brooks A, Lack L. (2006). A brief afternoon nap following nocturnal sleep restriction: which nap duration is most recuperative? Sleep.',
      'Balban MY et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine.',
    ],
    ctaLabel: 'Try Guided NSDR Timer',
    ctaHref: '/nsdr',
    faqs: [
      {
        question: 'Can NSDR replace a missed night of sleep?',
        answer:
          'No daytime protocol replaces 7–9 hours of full overnight sleep architecture, but 20 minutes of NSDR meaningfully restores composure and attention during the day.',
      },
      {
        question: 'Should I switch from a nap timer to NSDR if I cannot fall asleep?',
        answer:
          'Yes. If 10 minutes pass and your mind is still racing, switching to 10-minute NSDR rescues the break immediately.',
      },
    ],
  },
  {
    slug: '10-vs-20-vs-30-vs-90-minute-nap',
    funnelLabel: 'Comparison',
    title: '10 vs. 20 vs. 30 vs. 90-Minute Nap: Which Duration Is Best? | PowerNapTimer',
    metaDescription:
      'Compare 10, 20, 26, 30, and 90-minute nap durations by sleep stages, alertness gains, and sleep inertia risk so you never wake up groggy.',
    h1: '10 vs. 20 vs. 30 vs. 90-Minute Naps: Exact Sleep Stage Breakdown',
    summary:
      'Every extra 10 minutes changes which sleep stage you wake up from. Here is how to pick the exact duration your schedule supports.',
    quickAnswer:
      'Choose 10 minutes for instant alertness with zero grogginess, 20–26 minutes for deeper cognitive recharge before slow-wave sleep begins, or 90 minutes for a full deep + REM cycle. Avoid waking at 30–60 minutes, when deep Stage N3 sleep makes you feel heaviest.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'How sleep stages shift across a daytime nap',
        paragraphs: [
          'A daytime nap does not stay uniform from minute 1 to minute 90. In the first 10 minutes, you enter Stage 1 (N1) light sleep. Between minutes 10 and 26, you spend time in Stage 2 (N2), where sleep spindles support motor learning and sustained attention.',
          'Around minute 30, most sleepers descend into Stage 3 (N3) slow-wave deep sleep. Waking abruptly from Stage N3 triggers sleep inertia—heavy limbs and slowed thinking—until roughly minute 75–90, when one full cycle ends back near light sleep.',
        ],
        table: {
          headers: ['Duration', 'Primary Sleep Stage', 'Waking Feel', 'Best When'],
          rows: [
            ['10 minutes', 'Stage 1 (N1)', 'Crisp, immediate lift', 'Between tight meetings'],
            ['20 minutes', 'Stage 1 -> Stage 2', 'Refreshed, very low inertia', 'Daily afternoon slump'],
            ['26 minutes', 'Stage 2 (pre-N3)', 'Sustained focus (+NASA data)', 'High-focus afternoon work'],
            ['30–60 minutes', 'Stage N3 (Slow-Wave)', 'Heavy, groggy (inertia)', 'Avoid unless +buffer is included'],
            ['90 minutes', 'Full N1 -> N3 -> REM cycle', 'Deeply restored', 'Severe sleep debt / shift work'],
          ],
        },
      },
      {
        heading: 'Why does the 10-minute nap outperform 30 minutes in lab tests?',
        paragraphs: [
          'In classic laboratory comparisons of 5, 10, 20, and 30-minute afternoon naps, Brooks & Lack found that the 10-minute nap produced immediate improvements in sleep latency, alertness, vigor, and cognitive performance with no initial sleep inertia.',
          'The 20-minute nap matched or exceeded those gains after a brief ~35-minute warm-up window, whereas the 30-minute nap caused measurable impairment right after waking before benefits eventually appeared.',
        ],
      },
    ],
    references: [
      'Brooks A, Lack L. (2006). A brief afternoon nap following nocturnal sleep restriction: which nap duration is most recuperative? Sleep, 29(6), 831–840.',
      'Rosekind MR et al. (1995). Crew Factors in Flight Operations IX: Effects of Planned Cockpit Rest on Crew Performance and Alertness. NASA Ames Technical Memorandum.',
    ],
    ctaLabel: 'Compare in Nap Calculator',
    ctaHref: '/nap-calculator',
    faqs: [
      {
        question: 'If I only have a 30-minute lunch break, what timer should I set?',
        answer:
          'Set a 20-minute or 25-minute timer with a +5m Fall-Asleep Buffer (total 25–30 minutes). That keeps actual sleep under 26 minutes while leaving a few minutes to wake up calmly.',
      },
      {
        question: 'Is a 45-minute nap ever a good idea?',
        answer:
          'Generally no for daytime work—45 minutes almost always lands squarely inside Stage N3 slow-wave sleep. Drop down to 26 minutes or extend to 90 minutes.',
      },
    ],
  },
  {
    slug: 'brown-vs-pink-vs-white-noise-for-naps',
    funnelLabel: 'Comparison',
    title: 'Brown Noise vs. Pink Noise vs. White Noise for Naps | PowerNapTimer',
    metaDescription:
      'Compare brown noise, pink noise, and white noise for daytime power naps. Learn which color masks office voices, calms racing thoughts, and pairs best with headphones.',
    h1: 'Brown Noise vs. Pink Noise vs. White Noise for Power Naps',
    summary:
      'Not all background noise feels the same on tired ears. Here is how spectral slope changes comfort and sound masking.',
    quickAnswer:
      'Use Brown Noise (-6 dB/octave) to mask low voices, traffic, and HVAC hum with a warm waterfall feel. Use Pink Noise (-3 dB/octave) for natural, airy sound masking similar to steady rainfall. Avoid harsh high-treble White Noise over headphones for rest.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'How noise colors actually differ',
        paragraphs: [
          'Sound colors describe how energy is distributed from low bass frequencies up to high treble frequencies. Raising the steady acoustic floor keeps sudden room sounds—like a door latch or keyboard clatter—from startling your auditory cortex out of light sleep.',
        ],
        table: {
          headers: ['Color', 'Acoustic Profile', 'Feels Like', 'Best Nap Use Case'],
          rows: [
            ['Brown Noise', '-6 dB/octave (bass-warm)', 'Distant waterfall / cabin hum', 'Busy offices, street noise, racing thoughts'],
            ['Pink Noise', '-3 dB/octave (balanced)', 'Steady soft rain / wind', 'Headphone naps & Guided NSDR'],
            ['White Noise', 'Flat across all frequencies', 'Bright hiss / static', 'Masking sharp high-frequency chimes'],
          ],
        },
      },
      {
        heading: 'Why PowerNapTimer synthesizes noise procedurally',
        paragraphs: [
          'Pre-recorded MP3 loops often have subtle volume jumps or seam clicks every 30 to 60 seconds—which your brain notices right as you enter Stage 1 sleep. Generating filtered brown and pink noise directly in the browser Web Audio API produces continuous, zero-click masking at 0 KB network cost.',
        ],
      },
    ],
    references: [
      'Zhou J et al. (2012). Pink noise: effect on complexity synchronization of brain activity and sleep consolidation. Journal of Theoretical Biology.',
    ],
    ctaLabel: 'Try Brown Noise Nap Timer',
    ctaHref: '/ambient/brown-noise-nap-timer',
    faqs: [
      {
        question: 'Can I blend Brown Noise and Rain together?',
        answer:
          'Yes. Tap Mix inside the PowerNapTimer instrument card to layer Brown Noise, Pink Noise, Warm Rain, Ocean Surf, Forest Air, and Harmonic Drone at independent volumes.',
      },
      {
        question: 'How loud should ambient sound be during a nap?',
        answer:
          'Keep it comfortably below conversational speech volume—just loud enough to soften external peaks without fatiguing your ears.',
      },
    ],
  },
  {
    slug: 'best-time-to-take-a-power-nap',
    funnelLabel: 'Comparison',
    title: 'Best Time of Day to Take a Power Nap (Circadian Guide) | PowerNapTimer',
    metaDescription:
      'Find the ideal afternoon window to take a power nap based on when you wake up—maximizing energy recovery without hurting nighttime sleep.',
    h1: 'When Is the Best Time of Day to Take a Power Nap?',
    summary:
      'Timing matters as much as duration. Aligning your nap with the mid-afternoon circadian dip prevents nighttime insomnia.',
    quickAnswer:
      'For most people waking between 6:30 AM and 8:00 AM, the best power nap window is 1:00 PM to 3:00 PM—roughly 6 to 8 hours after waking. Avoid sleep naps within 6–7 hours of bedtime, and use Guided NSDR after 4:00 PM instead.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why the 1:00 PM – 3:00 PM dip happens',
        paragraphs: [
          'Roughly seven hours after waking, two forces overlap: homeostatic sleep pressure (adenosine buildup since morning) and a temporary dip in circadian alerting signals. Even without a heavy lunch, human vigilance naturally softens in early afternoon.',
          'Taking a 10 to 26-minute nap inside that window relieves pressure cleanly while leaving plenty of waking hours afterward to rebuild sleep drive for bedtime.',
        ],
        table: {
          headers: ['Morning Wake Time', 'Ideal Nap Window', 'Latest Recommended Cutoff'],
          rows: [
            ['6:00 AM', '12:30 PM – 2:00 PM', '3:00 PM'],
            ['7:00 AM', '1:00 PM – 2:30 PM', '3:30 PM'],
            ['8:00 AM', '1:30 PM – 3:00 PM', '4:00 PM'],
            ['Night / Shift Schedule', 'Mid-shift break or pre-shift prophylactic nap', '4+ hours before main sleep block'],
          ],
        },
      },
      {
        heading: 'What if you feel exhausted after 4:00 PM?',
        paragraphs: [
          'PowerNapTimer automatically shows a gentle late-afternoon notice after 4:00 PM. Rather than sleeping late and struggling to fall asleep at 11:00 PM, switch to a 10 or 20-minute Guided NSDR session to calm mental fatigue with zero sleep-pressure penalty.',
        ],
      },
    ],
    references: [
      'Dhand R, Sohal H. (2006). Good sleep, bad sleep! The role of daytime naps in healthy adults. Current Opinion in Pulmonary Medicine.',
    ],
    ctaLabel: 'Calculate Your Wake Window',
    ctaHref: '/nap-calculator',
    faqs: [
      {
        question: 'Is morning napping ever helpful?',
        answer:
          'Morning naps close to wake-up time often contain high REM pressure and can signal fragmented overnight sleep; early afternoon is usually cleaner unless you work night shifts.',
      },
      {
        question: 'Does a 10-minute nap at 4:30 PM ruin sleep?',
        answer:
          'A very brief 10-minute micro rest is less disruptive than a 60-minute nap, though sensitive sleepers still do better with 10-minute NSDR late in the day.',
      },
    ],
  },
  {
    slug: 'how-to-avoid-sleep-inertia',
    funnelLabel: 'Troubleshooting',
    title: 'How to Avoid Sleep Inertia After a Nap | PowerNapTimer',
    metaDescription:
      'Understand why 30–60 minute naps leave you groggy (Stage N3 slow-wave sleep) and how fall-asleep buffers, 26-minute NASA timing, and gentle wake ramps prevent it.',
    h1: 'How to Avoid Sleep Inertia After a Nap',
    summary:
      'Post-nap grogginess comes from waking out of deep slow-wave sleep—not from napping itself. Three timing rules prevent it.',
    quickAnswer:
      'Avoid sleep inertia by keeping actual sleep under 26 minutes (or completing a full 90-minute cycle), adding a +5m or +10m Fall-Asleep Buffer so sleep latency does not push you into deep sleep, and waking to a 30-second gentle ramp plus bright light.',
    readTime: '4 min read',
    sections: [
      {
        heading: '1. Stay out of the 32–70 minute danger zone',
        paragraphs: [
          'Around 30 minutes after sleep onset, the brain transitions into Stage N3 slow-wave sleep characterized by high-amplitude delta waves and reduced prefrontal blood flow. Waking directly out of N3 produces sleep inertia—sluggish motor coordination and brain fog.',
          'PowerNapTimer warns you inline whenever a custom duration lands between 32 and 70 minutes, offering one-tap switches to 26m NASA or 90m Cycle.',
        ],
      },
      {
        heading: '2. Separate "time lying down" from "time asleep"',
        paragraphs: [
          'If it takes you 8 minutes to drift off and you set a flat 20-minute alarm, you only get 12 minutes of rest. Conversely, setting a 35-minute timer "just in case" risks plunging into N3 on days you fall asleep quickly. Using a +5m or +10m Fall-Asleep Buffer keeps both phases clear.',
        ],
      },
      {
        heading: '3. Use a 30-second gentle wake ramp + post-nap light',
        paragraphs: [
          'Harsh phone alarms spike cortisol while leaving your cortex groggy. Fading ambient audio down first and ramping a warm Singing Bowl or Dawn Bell smoothly over 30 seconds eases transition—and getting bright daylight or cool water right after locks in alertness.',
        ],
        bullets: [
          'Open blinds or step near a window for 2 minutes after waking.',
          'Drink a glass of cold water or wash your face (shown in Hayashi countermeasures research).',
          'Do 30 seconds of gentle standing stretch before sitting back down.',
        ],
      },
    ],
    references: [
      'Tassi P, Muzet A. (2000). Sleep inertia. Sleep Medicine Reviews, 4(4), 341–353.',
      'Hayashi M, Masuda A, Hori T. (2003). The alerting effects of caffeine, bright light and face washing after a short daytime nap. Clinical Neurophysiology.',
    ],
    ctaLabel: 'Open 26-Min NASA Nap Timer',
    ctaHref: '/26-minute-nasa-nap-timer',
    faqs: [
      {
        question: 'How long does sleep inertia last if I accidentally oversleep?',
        answer:
          'Typical sleep inertia clears in 15 to 30 minutes. Exposure to bright outdoor daylight and light physical movement clears it fastest.',
      },
      {
        question: 'Why does a gentle wake tone feel better than a loud alarm?',
        answer:
          'A progressive 30-second ramp brings you gently out of Stage 2 without triggering an abrupt sympathetic startle response.',
      },
    ],
  },
  {
    slug: 'why-naps-make-you-groggy-or-headache',
    funnelLabel: 'Troubleshooting',
    title: 'Why Do Naps Make You Feel Groggy or Give You a Headache? | PowerNapTimer',
    metaDescription:
      'Troubleshoot post-nap grogginess, brain fog, and headaches: slow-wave sleep inertia, dehydration, caffeine timing, neck posture, and how to fix each one.',
    h1: 'Why Naps Make You Feel Worse (Grogginess, Fog & Headaches)',
    summary:
      'Waking up heavier than before your nap usually comes down to four fixable triggers—timing, posture, hydration, or circadian mismatch.',
    quickAnswer:
      'Feeling worse after a nap is usually caused by waking mid-deep sleep (30–60 minute naps), mild dehydration, neck strain from upright desk sleeping, or napping too late in the day. Fix it by capping naps at 20–26 minutes, hydrating beforehand, and reclining comfortably.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why do I feel like a zombie after a 30–45 minute nap?',
        paragraphs: [
          'That heavy disorientation is classic sleep inertia from entering slow-wave Stage N3 sleep. Your motor cortex wakes up faster than your prefrontal executive network, leaving you feeling foggy for 20–45 minutes.',
        ],
      },
      {
        heading: 'Why do some people get a headache after napping?',
        paragraphs: [
          'Post-nap headaches rarely mean napping itself is harmful—they almost always trace back to three mechanical or metabolic causes:',
        ],
        bullets: [
          'Dehydration: Going down mid-afternoon slightly dehydrated concentrates fatigue; drink a glass of water before setting your timer.',
          'Neck & jaw tension: Sleeping slumped forward on a desk compresses suboccipital muscles. Recline with neck support or lie flat on a mat.',
          'Oversleeping into deep sleep: Abrupt transitions out of Stage N3 can trigger vascular headache sensitivity in migraine-prone sleepers.',
        ],
      },
      {
        heading: 'What if short naps still make you feel off?',
        paragraphs: [
          'Some people simply do poorly with daytime sleep onset. If 15–20 minute naps consistently leave you sluggish, switch to 10-minute or 20-minute Guided NSDR—gaining deep muscular and mental rest while staying completely clear of sleep inertia.',
        ],
      },
    ],
    references: [
      'Tassi P, Muzet A. (2000). Sleep inertia. Sleep Medicine Reviews.',
      'Hilditch CJ, McHill AW. (2019). Sleep inertia: current insights. Nature and Science of Sleep.',
    ],
    ctaLabel: 'Try Zero-Inertia 20m NSDR',
    ctaHref: '/nsdr/20-minute-nsdr',
    faqs: [
      {
        question: 'Does a 20-minute nap still cause grogginess for some people?',
        answer:
          'Occasionally, if you are severely sleep-deprived and plunge into Stage N3 faster than usual. Try shortening to 10–15 minutes or using Guided NSDR.',
      },
      {
        question: 'Should I take ibuprofen before a nap?',
        answer:
          'Usually hydration, neck support, and keeping naps under 20–26 minutes resolve nap headaches naturally. Consult a clinician for recurring headaches.',
      },
    ],
  },
  {
    slug: 'how-to-fall-asleep-fast-for-a-power-nap',
    funnelLabel: 'Troubleshooting',
    title: 'How to Fall Asleep Fast for a 20-Minute Power Nap | PowerNapTimer',
    metaDescription:
      'Struggling to fall asleep during a 20-minute nap? Use physiological sighs, brown noise masking, OLED Dim Screen, and a +5m buffer—or pivot smoothly to NSDR.',
    h1: 'How to Fall Asleep Fast for a 20-Minute Power Nap',
    summary:
      'You do not need to black out instantaneously for a power nap to work. Four physiological cues speed up sleep onset without pressure.',
    quickAnswer:
      'To fall asleep faster for a power nap, block ambient noise with Brown Noise or Rain, dim your screen, perform 3–4 slow physiological sighs to drop heart rate, and add a +5m Fall-Asleep Buffer so clock anxiety disappears. Even Stage 1 resting restores alertness.',
    readTime: '4 min read',
    sections: [
      {
        heading: '1. Remove "clock anxiety" first',
        paragraphs: [
          'The biggest blocker to falling asleep in 20 minutes is worrying that you are wasting your 20 minutes. Setting a +5m or +10m Fall-Asleep Buffer gives your brain permission to settle without counting seconds.',
        ],
      },
      {
        heading: '2. Use sound masking + dark/dim visual cues',
        paragraphs: [
          'In an office or apartment, sudden micro-noises keep your brainstem on alert. Turning on Brown Noise or Warm Rain masks sharp transients, while tapping Dim Screen (OLED black curtain) removes screen glare and stops you from peeking at the countdown.',
        ],
        bullets: [
          'Take 3 physiological sighs: double inhale through the nose, long slow exhale.',
          'Unclench your jaw and let your tongue rest softly off the roof of your mouth.',
          'Relax your eye muscles behind closed lids—eye micro-tension signals alertness.',
        ],
      },
      {
        heading: '3. Know when to stop trying to sleep and tap NSDR',
        paragraphs: [
          'Quiet eyes-closed Stage 1 rest already reduces fatigue—even if you never feel "asleep." And if your mind insists on solving work problems, switching directly to 10-minute or 20-minute Guided NSDR turns the session into structured recovery.',
        ],
      },
    ],
    references: [
      'Balban MY et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine.',
    ],
    ctaLabel: 'Launch 20m Nap + +5m Buffer',
    ctaHref: '/20-minute-power-nap-timer',
    faqs: [
      {
        question: 'Does lying down with eyes closed count if I do not fall asleep?',
        answer:
          'Yes. Quiet rest lowers sympathetic arousal and visual strain, and pairing it with Guided NSDR deepens that recovery measurably.',
      },
      {
        question: 'What temperature is best for a fast afternoon nap?',
        answer:
          'A slightly cool room (~18–20°C / 65–68°F) or loosening tight layers helps core temperature dip slightly for faster Stage 1 onset.',
      },
    ],
  },
  {
    slug: 'coffee-nap-science',
    funnelLabel: 'Science',
    title: 'Coffee Nap Science: Why 20 Minutes + Caffeine Works | PowerNapTimer',
    metaDescription:
      'Learn the neuroscience behind coffee naps (Reyner & Horne 1997): how sleep clears adenosine while caffeine crosses the blood-brain barrier in ~20 minutes.',
    h1: 'Coffee Nap Science: Adenosine Clearance + Caffeine Peak',
    summary:
      'A coffee nap works because two independent biological timers align right around minute twenty.',
    quickAnswer:
      'Drinking ~150–200 mg of caffeine right before a 20-minute nap clears sleep-inducing adenosine through light sleep while caffeine takes ~20 minutes to absorb and block receptors—delivering sharper alertness than coffee or a nap alone (Reyner & Horne, 1997).',
    readTime: '4 min read',
    sections: [
      {
        heading: 'How adenosine and caffeine synchronize in 20 minutes',
        paragraphs: [
          'Throughout waking hours, adenosine accumulates in the brain and binds to A1/A2A receptors, creating drowsiness. Even a short 15 to 20-minute nap naturally clears some adenosine from those receptors.',
          'Meanwhile, orally consumed caffeine takes roughly 20 to 25 minutes to travel through your digestive tract, enter the bloodstream, and cross the blood-brain barrier. Waking right as caffeine arrives lets it bind efficiently to freshly cleared receptors.',
        ],
      },
      {
        heading: 'How to execute a clean coffee nap with PowerNapTimer',
        paragraphs: [
          'Sipping a large hot latte slowly over 20 minutes ruins the timing—caffeine starts absorbing early while you are still awake. Use a quick drink (espresso, iced coffee, or black filter coffee) alongside our dedicated Coffee Nap mode.',
        ],
        bullets: [
          'Use the built-in 2-minute Caffeine Prep Cue to drink quickly before lying down.',
          'Keep the nap at 20 minutes (never 45+ minutes) so you wake before deep Stage N3.',
          'Avoid coffee naps within 8–10 hours of bedtime (typically after 2:00 PM).',
        ],
      },
    ],
    references: [
      'Reyner LA, Horne JA. (1997). Suppression of sleepiness in drivers: combination of caffeine with a short nap. Psychophysiology, 34(6), 721–725.',
      'Hayashi M, Masuda A, Hori T. (2003). The alerting effects of caffeine, bright light and face washing after a short daytime nap.',
    ],
    ctaLabel: 'Start 20-Min Coffee Nap',
    ctaHref: '/coffee-nap-timer',
    faqs: [
      {
        question: 'Can I use green tea or matcha for a coffee nap?',
        answer:
          'Yes, though tea contains less caffeine (~30–70 mg) alongside L-theanine, giving a milder lift than espresso or filter coffee (~120–180 mg).',
      },
      {
        question: 'What if I cannot fall asleep after drinking coffee?',
        answer:
          'Even quiet Stage 1 rest lowers baseline sleepiness while caffeine absorbs—so you still benefit without losing energy.',
      },
    ],
  },
  {
    slug: 'nasa-nap-study',
    funnelLabel: 'Science',
    title: 'The 26-Minute NASA Nap Study Explained | PowerNapTimer',
    metaDescription:
      'Summary of Dr. Mark Rosekind’s 1995 NASA Ames cockpit fatigue study: why 25.8 minutes of sleep boosted pilot performance 34% and alertness 54%.',
    h1: 'The 26-Minute NASA Nap Study Explained',
    summary:
      'How a landmark NASA Ames Research Center experiment turned a 26-minute rest period into the benchmark workplace power nap.',
    quickAnswer:
      'In a 1995 NASA Ames study led by Dr. Mark Rosekind, pilots given a planned 40-minute cockpit rest opportunity slept an average of 25.8 minutes—boosting operational performance by 34% and physiological alertness by 54% without impairing safety with grogginess.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'What the NASA Ames experiment tested',
        paragraphs: [
          'In the mid-1990s, Dr. Mark Rosekind and the NASA Ames Fatigue Countermeasures Program studied long-haul commercial flight crews operating across tiring circadian windows. One group rotated through a planned 40-minute cockpit rest opportunity while the control group stayed awake.',
          'Polysomnography recordings showed resting pilots fell asleep quickly and averaged 25.8 minutes of actual sleep—predominantly Stage 1 and Stage 2 light sleep.',
        ],
      },
      {
        heading: 'Measured results and how to apply them today',
        paragraphs: [
          'During critical descent and landing phases, the 26-minute nap group achieved a 34% improvement in psychomotor task performance and a 54% gain in alertness compared to non-napping pilots.',
          'To replicate the NASA protocol at home or work, run our 26-Minute NASA Nap preset—or add a +10m Fall-Asleep Buffer to recreate the full 36–40 minute opportunity window.',
        ],
      },
    ],
    references: [
      'Rosekind MR, Graeber RC, Dinges DF, et al. (1995). Crew Factors in Flight Operations IX: Effects of Planned Cockpit Rest on Crew Performance and Alertness. NASA Technical Memorandum 108839.',
    ],
    ctaLabel: 'Launch 26-Min NASA Nap Timer',
    ctaHref: '/26-minute-nasa-nap-timer',
    faqs: [
      {
        question: 'Should I set 26 minutes or 40 minutes on my timer?',
        answer:
          'Set 26 minutes if you fall asleep fast, or pick 26m + a 10m Fall-Asleep Buffer to match the full NASA rest opportunity.',
      },
      {
        question: 'Why did NASA stop around 26 minutes instead of 45?',
        answer:
          'Longer cockpit naps risked putting pilots into deep slow-wave sleep and waking them with dangerous sleep inertia during critical operations.',
      },
    ],
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: 'Nap Timing & Sleep Science',
    items: [
      {
        question: 'What is the single best power nap length for daily focus?',
        answer:
          '20 minutes (or 26 minutes following the NASA protocol) is the most reliable daily duration—long enough for Stage 2 restoration, short enough to avoid deep slow-wave sleep inertia.',
      },
      {
        question: 'Why do 30 to 60 minute naps leave me feeling groggy?',
        answer:
          'Between 30 and 70 minutes, the brain enters slow-wave deep sleep (Stage N3). Waking mid-N3 causes sleep inertia. Keep naps at 10–26 minutes or extend to a full 90-minute cycle.',
      },
      {
        question: 'How does the Sleep Inertia Guardrail work?',
        answer:
          'Whenever you dial a custom duration between 32 and 70 minutes, PowerNapTimer displays an inline warning and one-tap switches to 26m NASA or 90m Cycle.',
      },
      {
        question: 'What is the Fall-Asleep Buffer and when should I use it?',
        answer:
          'The Fall-Asleep Buffer (+5m, +10m, or +15m) adds sleep-onset latency before your rest countdown so time spent settling down does not eat into your nap.',
      },
      {
        question: 'When is it too late in the day to take a nap?',
        answer:
          'Generally after 3:30–4:00 PM for standard daytime schedules, because late naps reduce nighttime sleep pressure. After 4:00 PM, switch to Guided NSDR instead.',
      },
    ],
  },
  {
    category: 'Guided NSDR (Non-Sleep Deep Rest)',
    items: [
      {
        question: 'What is Guided NSDR and why is it included?',
        answer:
          'NSDR (Non-Sleep Deep Rest) uses paced physiological sighs and body-scan rotation to restore calm and focus even when you are too wired or caffeinated to fall asleep.',
      },
      {
        question: 'What is the difference between 10m, 20m, and 30m NSDR?',
        answer:
          '10m NSDR is a rapid stress reset between meetings, 20m NSDR is a full midday nap replacement, and 30m NSDR offers extended Yoga Nidra style physical unwinding without sleep inertia.',
      },
      {
        question: 'Can I use NSDR without voice audio?',
        answer:
          'Yes. You can toggle Spoken Voice Cues off and rely purely on soft stage bells plus the live on-screen cue box and full transcript.',
      },
      {
        question: 'What happens if I fall asleep during an NSDR session?',
        answer:
          'No harm at all—your session ends with a gentle return chime around minute 10, 20, or 30 so you still wake before deep slow-wave sleep.',
      },
    ],
  },
  {
    category: 'Ambient Soundscapes & Gentle Wakeups',
    items: [
      {
        question: 'Do the ambient sounds download large files or loop with clicks?',
        answer:
          'No. Brown Noise, Pink Noise, Warm Rain, Ocean Surf, Forest Air, and Harmonic Pad are synthesized procedurally via the Web Audio API with zero network audio files and zero loop clicks.',
      },
      {
        question: 'Brown noise vs. pink noise: which should I pick?',
        answer:
          'Pick Brown Noise (-6 dB/octave) for warm bass masking of voices and traffic; pick Pink Noise (-3 dB/octave) or Warm Rain for a lighter, balanced natural sound.',
      },
      {
        question: 'How does the 30-second Gentle Wake Ramp avoid startling me?',
        answer:
          'Ambient audio fades down smoothly first, then your chosen wake tone (Singing Bowl, Dawn Bells, Morning Birdsong, or Soft Pulse) rises gradually from very soft volume over 30 seconds.',
      },
      {
        question: 'Can I mix multiple background sounds together?',
        answer:
          'Yes. Click Mix inside the instrument card to blend all six sound channels independently and preview your wake tone before starting.',
      },
    ],
  },
  {
    category: 'Mobile Devices, Wake Lock & Privacy',
    items: [
      {
        question: 'Will my mobile browser stop the alarm if the screen locks?',
        answer:
          'Mobile operating systems can throttle or suspend background browser tabs. PowerNapTimer activates Screen Wake Lock, registers Media Session lock-screen controls, and includes an OLED Dim Screen mode so you can leave the display safely dimmed. Keep a native phone alarm backup for strict deadlines.',
      },
      {
        question: 'What does Dim Screen (Rest Mode) do?',
        answer:
          'Dim Screen places an ultra-dark (#000000) curtain over the screen showing only dim progress and wake time—saving OLED battery and eliminating room glare while keeping the tab active.',
      },
      {
        question: 'Does PowerNapTimer work offline?',
        answer:
          'Yes. After your first visit, the Service Worker caches the static app shell and procedural audio engine works completely offline.',
      },
      {
        question: 'Is any nap data or audio sent to a server?',
        answer:
          'Never. All timers, audio synthesis, and preferences run 100% locally in your browser using localStorage.',
      },
    ],
  },
];

export const CONSOLIDATED_FAQS: FaqItem[] = FAQ_CATEGORIES.flatMap((c) => c.items);

export function getGuide(slug: string): GuidePageData {
  const match = GUIDES.find((g) => g.slug === slug);
  if (!match) throw new Error(`Unknown guide slug: ${slug}`);
  return match;
}
