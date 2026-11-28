import type { SessionMode, SoundChannelId, WakeToneId } from './presets';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InstrumentInitConfig {
  mode: SessionMode;
  minutes: number;
  bufferMinutes: number;
  sound: SoundChannelId | 'off';
  wakeTone: WakeToneId;
  nsdrId?: 'nsdr-10' | 'nsdr-20' | 'nsdr-30';
}

export interface ToolPageData {
  slug: string; // '' for home, otherwise '20-minute-power-nap-timer' or 'nsdr/10-minute-nsdr'
  title: string;
  metaDescription: string;
  h1: string;
  definition: string;
  category: 'home' | 'timer' | 'nsdr' | 'ambient';
  instrument: InstrumentInitConfig;
  telemetry: {
    durationLabel: string;
    sleepStage: string;
    inertiaRisk: string;
    recommendedWake: string;
  };
  scienceHeading: string;
  scienceParagraphs: string[];
  howToTitle: string;
  howToSteps: string[];
  faqs: FaqItem[];
  relatedLinks: { label: string; href: string; note: string }[];
}

export const TOOL_PAGES: ToolPageData[] = [
  {
    slug: '',
    title: 'PowerNapTimer — Online Power Nap Timer, Ambient Sounds & Guided NSDR',
    metaDescription:
      'Free, zero-ad power nap timer with procedural brown noise, rain & ocean soundscapes, fall-asleep latency buffer, gentle wake chimes, and guided NSDR.',
    h1: 'Power Nap Timer & Guided NSDR',
    definition:
      'Take a science-backed 10, 20, or 26-minute power nap with procedural ambient sound and gentle wake chimes—or switch to guided Non-Sleep Deep Rest in one tap.',
    category: 'home',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'rain',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '10–26 min or 90 min',
      sleepStage: 'Stage 1 -> Stage 2 (Pre-Deep)',
      inertiaRisk: 'Minimal under 26 min',
      recommendedWake: '30s Progressive Singing Bowl',
    },
    scienceHeading: 'Why precision timing and gentle wake ramps matter',
    scienceParagraphs: [
      'A daytime nap restores focus only if you wake before entering slow-wave deep sleep (Stage N3), which typically begins around 30 minutes after sleep onset. Waking abruptly from Stage N3 causes sleep inertia—heavy grogginess that can impair reaction speed for up to an hour.',
      'PowerNapTimer combines science-backed presets (10m Micro Reset, 20m Classic Power Nap, 26m NASA Nap, 90m Full Sleep Cycle, and Coffee Nap), an optional fall-asleep buffer so sleep latency does not eat into your rest, and a 30-second gentle wake ramp instead of a harsh alarm.',
      'When your mind is too wired to fall asleep quickly, switch to Guided NSDR (Non-Sleep Deep Rest) for structured breath downshifting and body-scan pacing.',
    ],
    howToTitle: 'How to take an effective power nap',
    howToSteps: [
      'Choose a duration between 10 and 26 minutes (or 90 minutes for a full sleep cycle).',
      'Add a +5m or +10m fall-asleep buffer if you usually need a few minutes to settle.',
      'Pick a steady ambient layer like Warm Rain or Brown Noise to mask room distractions.',
      'Press Start, tap Dim Screen if resting in a bright room, and wake gently with the progressive chime.',
    ],
    faqs: [
      {
        question: 'What is the ideal power nap duration?',
        answer:
          'For most adults, 10 to 26 minutes is ideal. It captures Stage 1 and early Stage 2 light sleep for alertness and motor refresh while stopping before deep Stage N3 sleep.',
      },
      {
        question: 'Why should I avoid a 30 to 60 minute nap?',
        answer:
          'Between 30 and 70 minutes, the brain typically enters slow-wave sleep. Waking mid-cycle triggers sleep inertia. Choose 20–26 minutes or commit to a full 90-minute cycle instead.',
      },
      {
        question: 'What if I cannot fall asleep during my nap timer?',
        answer:
          'Switch to Guided NSDR (10, 20, or 30 minutes). Slowed exhalations and body-scan attention rotation induce parasympathetic recovery even while awake.',
      },
      {
        question: 'Does the timer work if my phone screen locks?',
        answer:
          'PowerNapTimer activates the Screen Wake Lock API and Media Session controls while running, plus an OLED Dim Screen curtain. Because mobile browsers can suspend background tabs when you switch apps or lock the screen, keep the tab open in Dim Screen mode or set a native OS alarm backup for strict deadlines.',
      },
    ],
    relatedLinks: [
      { label: '20-Min Power Nap Timer', href: '/20-minute-power-nap-timer', note: 'Classic daily reset' },
      { label: '26-Min NASA Nap Timer', href: '/26-minute-nasa-nap-timer', note: 'Rosekind 1995 protocol' },
      { label: 'Coffee Nap Timer', href: '/coffee-nap-timer', note: 'Caffeine + 20m nap sync' },
      { label: 'Guided NSDR Hub', href: '/nsdr', note: '10m, 20m & 30m non-sleep rest' },
    ],
  },
  {
    slug: '10-minute-power-nap-timer',
    title: '10-Minute Power Nap Timer — Micro Reset with Gentle Wakeup',
    metaDescription:
      'Start a 10-minute micro power nap timer with procedural brown noise and soft dawn chimes. Ideal for rapid midday alertness with zero grogginess.',
    h1: '10-Minute Power Nap Timer',
    definition:
      'A 10-minute micro power nap delivers an immediate boost in alertness and cognitive speed with virtually zero post-nap grogginess.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 10,
      bufferMinutes: 0,
      sound: 'brown-noise',
      wakeTone: 'dawn-bells',
    },
    telemetry: {
      durationLabel: '10:00 (+ optional buffer)',
      sleepStage: 'Stage 1 Light Sleep',
      inertiaRisk: 'Minimal',
      recommendedWake: 'Dawn Bells (30s gentle ramp)',
    },
    scienceHeading: 'Why a 10-minute micro nap works so cleanly',
    scienceParagraphs: [
      'Sleep laboratory comparisons of 5, 10, 20, and 30-minute afternoon naps consistently show that a 10-minute nap produces immediate improvements in subjective alertness, vigor, and reaction time right upon waking.',
      'Because 10 minutes stays cleanly inside Stage 1 light sleep, there is no sleep inertia hangover—making it the safest option between meetings or before focused analytical work.',
      'Even if you only drift lightly for the final few minutes, turning off visual input and pairing Brown Noise with slow exhalations lowers afternoon mental strain rapidly.',
    ],
    howToTitle: 'How to run a 10-minute micro reset',
    howToSteps: [
      'Recline or lean back somewhere quiet; even light dozing counts.',
      'Use +5m fall-asleep buffer only if you know you take several minutes to settle.',
      'Press Start with Brown Noise to block keyboard and office chatter.',
    ],
    faqs: [
      {
        question: 'Is a 10-minute nap actually enough to feel refreshed?',
        answer:
          'Yes. Controlled nap studies show 10 minutes of Stage 1 sleep clears early afternoon drowsiness and boosts alertness for up to 2 hours without grogginess.',
      },
      {
        question: 'Should I add a fall-asleep buffer to a 10-minute nap?',
        answer:
          'If it usually takes you 5 minutes to drift off, adding a +5m buffer preserves the full 10-minute rest window.',
      },
      {
        question: 'What if I cannot fall asleep in 10 minutes?',
        answer:
          'Switch to our 10-Minute Guided NSDR tab above—structured physiological sighs and a rapid body scan restore focus without requiring sleep onset.',
      },
    ],
    relatedLinks: [
      { label: '15-Min Power Nap Timer', href: '/15-minute-power-nap-timer', note: 'Slightly deeper Stage 1–2 rest' },
      { label: '10 vs. 20 vs. 30 vs. 90 Min Naps', href: '/guides/10-vs-20-vs-30-vs-90-minute-nap', note: 'Compare sleep stages' },
      { label: '10-Min Guided NSDR', href: '/nsdr/10-minute-nsdr', note: 'If you cannot fall asleep' },
      { label: 'How to Fall Asleep Fast', href: '/guides/how-to-fall-asleep-fast-for-a-power-nap', note: 'Quick onset technique' },
    ],
  },
  {
    slug: '15-minute-power-nap-timer',
    title: '15-Minute Power Nap Timer — Quick Midday Reset & Rain Audio',
    metaDescription:
      'Set a 15-minute power nap timer with warm rain soundscapes and progressive singing bowl wake chimes. Recharge fast without sleep inertia.',
    h1: '15-Minute Power Nap Timer',
    definition:
      'A 15-minute power nap bridges Stage 1 and early Stage 2 sleep—enough time for physical relaxation while keeping wakeup crisp.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 15,
      bufferMinutes: 0,
      sound: 'rain',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '15:00 (+ optional buffer)',
      sleepStage: 'Stage 1 -> Early Stage 2',
      inertiaRisk: 'Minimal',
      recommendedWake: 'Singing Bowl (30s gentle ramp)',
    },
    scienceHeading: 'The 15-minute sweet spot for tight lunch breaks',
    scienceParagraphs: [
      'When 20–26 minutes feels tight inside a 30-minute break, a 15-minute nap gives your nervous system time to settle while allowing 5–10 minutes afterwards to wash up and return to work.',
      'Paired with Warm Rain or Pink Noise, sudden background sounds are masked so your brain does not startle back to baseline halfway through.',
      'Because 15 minutes ends comfortably ahead of Stage N3 slow-wave sleep, you avoid post-nap sluggishness while still feeling calmer than after a 5-minute pause.',
    ],
    howToTitle: 'Quick 15-minute reset routine',
    howToSteps: [
      'Select Warm Rain or Brown Noise for steady auditory masking.',
      'Start the 15-minute timer and rest your eyes without checking the clock.',
      'Stand up slowly as the singing bowl rises over 30 seconds.',
    ],
    faqs: [
      {
        question: 'Is 15 minutes better than 30 minutes for a nap?',
        answer:
          'Yes for most daytime breaks. 15 minutes avoids deep Stage N3 sleep, whereas 30 minutes frequently lands right at the onset of deep sleep and triggers grogginess.',
      },
      {
        question: 'What if I stay awake the entire 15 minutes?',
        answer:
          'Quiet eyes-closed rest still lowers heart rate and visual fatigue. For active downshifting when wide awake, try our 10-minute or 20-minute Guided NSDR mode.',
      },
      {
        question: 'When is the best time of day for a 15-minute reset?',
        answer:
          'Between 1:00 PM and 3:00 PM works best for most daytime schedules, aligning with the early-afternoon circadian dip without disturbing nighttime sleep.',
      },
    ],
    relatedLinks: [
      { label: '10-Min Micro Nap Timer', href: '/10-minute-power-nap-timer', note: 'Fastest zero-inertia boost' },
      { label: '20-Min Power Nap Timer', href: '/20-minute-power-nap-timer', note: 'Full Stage 2 power nap' },
      { label: 'Best Time to Take a Nap', href: '/guides/best-time-to-take-a-power-nap', note: 'Circadian timing guide' },
      { label: 'Nap Calculator', href: '/nap-calculator', note: 'Compute ideal wake times' },
    ],
  },
  {
    slug: '20-minute-power-nap-timer',
    title: '20-Minute Power Nap Timer — Classic Science-Backed Nap Alarm',
    metaDescription:
      'Instant 20-minute power nap timer with procedural ambient noise, fall-asleep buffer, and gradual singing bowl alarm to prevent sleep inertia.',
    h1: '20-Minute Power Nap Timer',
    definition:
      'The classic 20-minute power nap targets Stage 2 light sleep to restore alertness, mood, and motor performance without entering deep slow-wave sleep.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'rain',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '20:00 (+ optional buffer)',
      sleepStage: 'Stage 1 -> Stage 2',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Singing Bowl (30s gentle ramp)',
    },
    scienceHeading: 'Why 20 minutes is the gold standard of daytime napping',
    scienceParagraphs: [
      'Twenty minutes is long enough to spend meaningful minutes in Stage 2 sleep—where sleep spindles support procedural learning and vigilance—while ending comfortably before slow-wave delta sleep begins around the 30-minute mark.',
      'If it typically takes you 5 to 10 minutes to drift off, add a +5m buffer so your actual sleep window still lands around 20 minutes.',
    ],
    howToTitle: 'How to get the most from a 20-minute nap',
    howToSteps: [
      'Dim lights or tap Dim Screen after starting the timer.',
      'Keep volume comfortable; ambient audio masks room noise and fades gently before wakeup.',
      'Get natural daylight or water right after the chime finishes to lock in alertness.',
    ],
    faqs: [
      {
        question: 'Will a 20-minute power nap ruin my sleep at night?',
        answer:
          'Taken early in the afternoon (generally before 3:00–4:00 PM), a 20-minute nap relieves acute fatigue without significantly reducing nighttime sleep pressure.',
      },
      {
        question: 'Can I turn this into a coffee nap?',
        answer:
          'Yes—switch to the Coffee Nap tab or visit the Coffee Nap Timer to pair a quick cup of coffee with your 20-minute countdown.',
      },
      {
        question: 'Why do I sometimes feel groggy even after 20 minutes?',
        answer:
          'Usually mild dehydration, sleeping slumped forward, or falling directly into deep sleep due to severe sleep debt. Hydrate beforehand or try 20-minute Guided NSDR.',
      },
    ],
    relatedLinks: [
      { label: '26-Min NASA Nap Timer', href: '/26-minute-nasa-nap-timer', note: 'Pilot performance protocol' },
      { label: 'Coffee Nap Timer', href: '/coffee-nap-timer', note: '20m nap + caffeine timing' },
      { label: '10 vs. 20 vs. 30 vs. 90 Min Naps', href: '/guides/10-vs-20-vs-30-vs-90-minute-nap', note: 'Sleep stage breakdown' },
      { label: '20-Min Guided NSDR', href: '/nsdr/20-minute-nsdr', note: 'Same duration, guided rest' },
    ],
  },
  {
    slug: '26-minute-nasa-nap-timer',
    title: '26-Minute NASA Nap Timer — Rosekind Fatigue Protocol',
    metaDescription:
      'Run the 26-minute NASA nap timer modeled on the 1995 NASA Ames study (+34% performance, +54% alertness) with gentle wind audio and soft wake chimes.',
    h1: '26-Minute NASA Nap Timer',
    definition:
      'Modeled on NASA Ames Research Center’s cockpit rest protocol, a 26-minute nap maximizes alertness and operational accuracy before deep sleep sets in.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 26,
      bufferMinutes: 0,
      sound: 'wind',
      wakeTone: 'dawn-bells',
    },
    telemetry: {
      durationLabel: '26:00 (NASA Ames Protocol)',
      sleepStage: 'Stage 2 (Pre-Slow-Wave)',
      inertiaRisk: 'Low',
      recommendedWake: 'Dawn Bells (30s gentle ramp)',
    },
    scienceHeading: 'The science behind the 26-minute NASA nap',
    scienceParagraphs: [
      'In a landmark mid-1990s study led by Dr. Mark Rosekind at NASA Ames Research Center, long-haul pilots were given a planned 40-minute cockpit rest window in which they slept an average of 25.8 minutes.',
      'Compared to non-napping crews, the 26-minute nap group recorded a 34% improvement in operational performance and a 54% increase in physiological alertness during critical flight phases.',
    ],
    howToTitle: 'How to follow the NASA protocol at work or home',
    howToSteps: [
      'Choose a quiet, cool space between 1:00 PM and 3:00 PM.',
      'Keep the built-in 26-minute countdown as-is (or add +5m only if you fall asleep slowly).',
      'Allow 5 minutes of light stretch and hydration after waking before diving back into deep work.',
    ],
    faqs: [
      {
        question: 'Why 26 minutes specifically instead of 25 or 30?',
        answer:
          '25.8 minutes was the exact average sleep duration observed in the NASA Ames cockpit study—long enough to capture deep Stage 2 restoration while staying shy of the 30+ minute slow-wave threshold.',
      },
      {
        question: 'Does the 26-minute timer include time to fall asleep?',
        answer:
          'In the original study, pilots had a 40-minute window to achieve ~26 minutes of sleep. Use our +5m or +10m Fall-Asleep Buffer if you want to mimic that full rest opportunity.',
      },
      {
        question: 'Who is the 26-minute NASA nap best suited for?',
        answer:
          'Knowledge workers, students, drivers, and shift staff who want maximum cognitive recharge without entering deep sleep inertia.',
      },
    ],
    relatedLinks: [
      { label: '20-Min Power Nap Timer', href: '/20-minute-power-nap-timer', note: 'Shorter daily classic' },
      { label: 'NASA Nap Study Guide', href: '/guides/nasa-nap-study', note: 'Full research breakdown' },
      { label: 'How to Avoid Sleep Inertia', href: '/guides/how-to-avoid-sleep-inertia', note: 'Stage N3 science' },
    ],
  },
  {
    slug: '30-minute-nap-timer',
    title: '30-Minute Nap Timer — Countdown & Sleep Inertia Advisory',
    metaDescription:
      'Use a 30-minute nap timer with gentle wake chimes, plus clear guidance on preventing sleep inertia by choosing a 26m NASA nap or 90m cycle when needed.',
    h1: '30-Minute Nap Timer',
    definition:
      'A 30-minute nap timer works well if you need ~5–10 minutes to fall asleep before a 20-minute nap—otherwise, waking right at 30 minutes can border deep sleep.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 25,
      bufferMinutes: 5,
      sound: 'brown-noise',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '30:00 total (+5m settle + 25m rest)',
      sleepStage: 'Stage 2 / Stage N3 Border',
      inertiaRisk: 'Low–Moderate',
      recommendedWake: 'Singing Bowl (30s gentle ramp)',
    },
    scienceHeading: 'Why a "30-minute" timer works best as 5m settle + 25m nap',
    scienceParagraphs: [
      'People searching for a 30-minute nap timer usually have a 30-minute break. If you fall asleep instantly and sleep the full 30 minutes, you risk dipping into slow-wave sleep (Stage N3) and waking groggy.',
      'By pre-loading a +5m fall-asleep buffer with a 25-minute rest window, your total session stays exactly 30 minutes while your actual sleep duration stays safely in the NASA / Stage 2 sweet spot.',
    ],
    howToTitle: 'Avoiding grogginess on a 30-minute break',
    howToSteps: [
      'Keep the +5m settle buffer active if you take a few minutes to unwind.',
      'If you fall asleep instantaneously, switch to the 20m or 26m preset.',
      'Consider 30-Min Guided NSDR if you prefer guaranteed zero-inertia recovery.',
    ],
    faqs: [
      {
        question: 'Why do I feel worse after a 30-minute nap?',
        answer:
          'Around 30 minutes of actual sleep, your brain transitions into slow-wave delta sleep. Waking during slow-wave sleep produces sleep inertia—temporary disorientation and heaviness.',
      },
      {
        question: 'How do I fix a 30-minute nap?',
        answer:
          'Either include a 5–10 minute fall-asleep buffer inside your 30-minute total window, or shorten actual sleep time to 20–26 minutes.',
      },
      {
        question: 'Is there a zero-grogginess 30-minute alternative?',
        answer:
          'Yes—our 30-Minute Guided NSDR keeps you in conscious body-scan relaxation for the full half hour with zero sleep inertia.',
      },
    ],
    relatedLinks: [
      { label: '26-Min NASA Nap Timer', href: '/26-minute-nasa-nap-timer', note: 'Avoids N3 slow-wave sleep' },
      { label: 'Why Naps Make You Groggy', href: '/guides/why-naps-make-you-groggy-or-headache', note: 'Fix post-nap fog' },
      { label: '30-Min Guided NSDR', href: '/nsdr/30-minute-nsdr', note: 'Zero-inertia 30m rest' },
      { label: '90-Min Sleep Cycle Timer', href: '/90-minute-sleep-cycle-nap-timer', note: 'Full deep + REM recovery' },
    ],
  },
  {
    slug: '90-minute-sleep-cycle-nap-timer',
    title: '90-Minute Sleep Cycle Nap Timer — Full REM & Deep Recovery',
    metaDescription:
      'Complete a full 90-minute ultradian sleep cycle nap with ocean surf audio and progressive birdsong wake chimes for memory and deep recovery.',
    h1: '90-Minute Sleep Cycle Nap Timer',
    definition:
      'A 90-minute nap completes one full sleep cycle—moving through light, deep slow-wave, and REM sleep before returning to light sleep for a clean wakeup.',
    category: 'timer',
    instrument: {
      mode: 'nap',
      minutes: 90,
      bufferMinutes: 10,
      sound: 'ocean',
      wakeTone: 'birdsong',
    },
    telemetry: {
      durationLabel: '90:00 (+10m default settle buffer)',
      sleepStage: 'Full Cycle (N1 -> N2 -> N3 -> REM)',
      inertiaRisk: 'Low (cycle boundary)',
      recommendedWake: 'Morning Birdsong (30s ramp)',
    },
    scienceHeading: 'When to choose a 90-minute cycle over a 20-minute nap',
    scienceParagraphs: [
      'A 20-minute power nap targets alertness, whereas a full 90-minute ultradian cycle captures both slow-wave deep sleep (growth hormone, physical restoration, declarative memory) and REM sleep (creative problem solving and emotional regulation).',
      'Because this page defaults to a +10m fall-asleep buffer, your alarm wakes you closer to the light-sleep boundary at the end of the cycle rather than pulling you out of REM or N3.',
    ],
    howToTitle: 'Best practices for a 90-minute recovery nap',
    howToSteps: [
      'Take 90-minute naps early in the afternoon (ideally finishing before 3:30 PM) to protect nighttime sleep.',
      'Adjust the fall-asleep buffer (+5m / +10m / +15m) to match your usual sleep latency.',
      'Use Dim Screen mode on mobile or set a secondary phone alarm if waking up on time is critical.',
    ],
    faqs: [
      {
        question: 'Does a 90-minute nap cause sleep inertia?',
        answer:
          'Less than a 45-minute nap, provided you time your sleep onset accurately so you wake at the light-sleep boundary of the cycle.',
      },
      {
        question: 'Who benefits most from a 90-minute nap?',
        answer:
          'Sleep-deprived students, shift workers, new parents, or athletes recovering from heavy physical or cognitive load.',
      },
      {
        question: 'When is too late for a 90-minute sleep cycle nap?',
        answer:
          'Finish 90-minute naps at least 6–7 hours before your usual bedtime so deep Stage N3 sleep does not reduce nighttime sleep drive.',
      },
    ],
    relatedLinks: [
      { label: 'Nap Calculator', href: '/nap-calculator', note: 'Calculate exact cycle wake times' },
      { label: 'Best Time to Take a Nap', href: '/guides/best-time-to-take-a-power-nap', note: 'Protect nighttime sleep' },
      { label: '26-Min NASA Nap Timer', href: '/26-minute-nasa-nap-timer', note: 'Short daytime alternative' },
      { label: 'Avoid Sleep Inertia Guide', href: '/guides/how-to-avoid-sleep-inertia', note: 'Ultradian cycle science' },
    ],
  },
  {
    slug: 'coffee-nap-timer',
    title: 'Coffee Nap Timer — 20-Minute Caffeine & Adenosine Sync',
    metaDescription:
      'Run a dedicated 20-minute coffee nap timer with an optional 2-minute caffeine prep cue so caffeine peaks right as your gentle wake chime plays.',
    h1: 'Coffee Nap Timer',
    definition:
      'Drink a cup of coffee quickly, then nap immediately for 20 minutes—clearing adenosine through sleep just as caffeine arrives to block receptors.',
    category: 'timer',
    instrument: {
      mode: 'coffee',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'brown-noise',
      wakeTone: 'dawn-bells',
    },
    telemetry: {
      durationLabel: '2m Caffeine Prep + 20:00 Nap',
      sleepStage: 'Stage 1 -> Stage 2 + Caffeine Peak',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Dawn Bells (30s gentle ramp)',
    },
    scienceHeading: 'The neuroscience of the 20-minute coffee nap',
    scienceParagraphs: [
      'Throughout waking hours, adenosine builds up in the brain and binds to A1/A2A receptors, creating sleep pressure. Caffeine works by competitively blocking those same receptors, while sleep naturally clears adenosine from the synaptic cleft.',
      'Because ingested caffeine takes roughly 20 to 25 minutes to pass through the stomach, enter the bloodstream, and cross the blood-brain barrier, drinking coffee immediately before a 20-minute nap pairs both mechanisms simultaneously.',
    ],
    howToTitle: 'Step-by-step coffee nap protocol',
    howToSteps: [
      'Prepare an espresso, iced coffee, or 150–200 mg caffeine drink before pressing Start.',
      'Press Start to begin the 2-minute Caffeine Prep Cue (or tap Skip if you already finished drinking).',
      'Lie down immediately with Brown Noise; even light Stage 1 rest enhances the caffeine peak.',
    ],
    faqs: [
      {
        question: 'Does it matter if I do not fall fully asleep during a coffee nap?',
        answer:
          'Light Stage 1 dozing still reduces baseline drowsiness enough for the incoming caffeine to feel noticeably sharper upon waking.',
      },
      {
        question: 'What time of day is too late for a coffee nap?',
        answer:
          'Avoid coffee naps within 8–10 hours of your target bedtime (typically after 2:00 PM for most sleepers) so residual caffeine does not fragment deep sleep at night.',
      },
      {
        question: 'Why does Coffee Nap include a 2-minute prep timer?',
        answer:
          'Drinking your coffee right before lying down (rather than sipping slowly beforehand) ensures caffeine crosses the blood-brain barrier right as your 20-minute nap ends.',
      },
    ],
    relatedLinks: [
      { label: 'Coffee Nap Science Guide', href: '/guides/coffee-nap-science', note: 'Adenosine & receptor kinetics' },
      { label: '20-Min Power Nap Timer', href: '/20-minute-power-nap-timer', note: 'Caffeine-free version' },
      { label: '20-Min Guided NSDR', href: '/nsdr/20-minute-nsdr', note: 'Late-afternoon alternative' },
    ],
  },
  {
    slug: 'nsdr',
    title: 'Guided NSDR Timer — Non-Sleep Deep Rest Online (10m, 20m, 30m)',
    metaDescription:
      'Free guided Non-Sleep Deep Rest (NSDR) timer with physiological sighs, structured body-scan stages, soft chimes, ambient soundscapes, and full transcripts.',
    h1: 'Guided NSDR Timer (Non-Sleep Deep Rest)',
    definition:
      'Restore focus and calm your nervous system without needing to fall asleep—guided breath pacing, body-scan rotation, and soft bell cues in 10, 20, or 30 minutes.',
    category: 'nsdr',
    instrument: {
      mode: 'nsdr',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'drone',
      wakeTone: 'singing-bowl',
      nsdrId: 'nsdr-20',
    },
    telemetry: {
      durationLabel: '10m · 20m · 30m Protocols',
      sleepStage: 'Waking Parasympathetic Rest',
      inertiaRisk: 'None (Zero sleep inertia)',
      recommendedWake: 'Gentle Return Bell + Voice Cue',
    },
    scienceHeading: 'How NSDR restores energy even when you cannot sleep',
    scienceParagraphs: [
      'Non-Sleep Deep Rest (NSDR)—a modern secular protocol rooted in Yoga Nidra and respiratory downshifting—guides attention systematically across breath and bodily sensation so the mind stops ruminating while muscle tone drops.',
      'Unlike silent meditation timers that leave stressed minds wandering, each PowerNapTimer NSDR session moves through five structured timeline stages (Settle, Physiological Sighs, Body Scan Rotation, Stillness, and Return) with gentle harmonic chimes and optional voice cues.',
    ],
    howToTitle: 'How to practice NSDR right now',
    howToSteps: [
      'Select 10m (rapid reset), 20m (classic power rest), or 30m (deep recovery).',
      'Toggle Browser Voice Guidance on or use pure Soft Bell Cues + live on-screen prompts.',
      'Lie flat or recline in a quiet spot; let your eyes close and follow the slow exhalations.',
    ],
    faqs: [
      {
        question: 'What is the difference between NSDR and a power nap?',
        answer:
          'A power nap aims for light Stage 1–2 sleep, whereas NSDR keeps you consciously aware in deep muscular and mental relaxation. NSDR is ideal if you struggle to fall asleep quickly or nap late in the afternoon.',
      },
      {
        question: 'Can I fall asleep during NSDR?',
        answer:
          'Yes—many people drift off naturally during a 20-minute NSDR session, and the gentle return chime wakes you cleanly before deep sleep.',
      },
      {
        question: 'Does NSDR require browser voice audio to work?',
        answer:
          'No—you can uncheck Spoken Voice Cues and follow soft harmonic stage bells alongside live on-screen prompts or the full transcript.',
      },
    ],
    relatedLinks: [
      { label: 'What Is NSDR? Complete Guide', href: '/guides/what-is-nsdr-non-sleep-deep-rest', note: 'Beginner deep dive' },
      { label: '10-Minute NSDR', href: '/nsdr/10-minute-nsdr', note: 'Fast reset between meetings' },
      { label: '20-Minute NSDR', href: '/nsdr/20-minute-nsdr', note: 'Classic midday restoration' },
      { label: '30-Minute NSDR', href: '/nsdr/30-minute-nsdr', note: 'Deep recovery Yoga Nidra' },
      { label: 'Power Nap vs. NSDR', href: '/guides/power-nap-vs-nsdr', note: 'Which one should you choose?' },
    ],
  },
  {
    slug: 'nsdr/10-minute-nsdr',
    title: '10-Minute NSDR Guided Timer — Rapid Stress & Focus Reset',
    metaDescription:
      'Run a 10-minute guided NSDR session with physiological sighs, rapid body scan, pink noise bed, and gentle return bells—no YouTube ads or logins.',
    h1: '10-Minute Guided NSDR',
    definition:
      'A fast 10-minute Non-Sleep Deep Rest protocol designed to lower acute stress and sharpen focus between work blocks.',
    category: 'nsdr',
    instrument: {
      mode: 'nsdr',
      minutes: 10,
      bufferMinutes: 0,
      sound: 'pink-noise',
      wakeTone: 'dawn-bells',
      nsdrId: 'nsdr-10',
    },
    telemetry: {
      durationLabel: '10:00 (5 Guided Stages)',
      sleepStage: 'Parasympathetic Downshift',
      inertiaRisk: 'None',
      recommendedWake: 'Soft Dawn Return Chime',
    },
    scienceHeading: 'Why 10 minutes of physiological sighs + body scan works',
    scienceParagraphs: [
      'Double-inhale physiological sighs reinflate collapsed alveoli and trigger vagal slowing of heart rate within 2 to 3 breaths. Following that with a rapid top-to-bottom body scan gives your prefrontal cortex a concrete non-verbal task, interrupting work rumination.',
      'Research on structured cyclic sighing shows that even 5 to 10 minutes of exhale-focused respiration lowers physiological arousal and improves mood more reliably than passive stillness alone.',
      'This 10-minute preset pairs soft Pink Noise with gentle stage transition bells, plus optional browser voice guidance and a full readable transcript.',
    ],
    howToTitle: '10-minute rapid reset steps',
    howToSteps: [
      'Start the 10-minute NSDR player and sit back or lie down.',
      'Perform 3 slow double-inhale sighs when prompted in Stage 2.',
      'Follow the subtle chime cues through the rapid body scan and return.',
    ],
    faqs: [
      {
        question: 'Is 10 minutes of NSDR enough to notice a difference?',
        answer:
          'Yes. Controlled breathing and deliberate muscular release noticeably reduce sympathetic arousal in under 10 minutes without disrupting your schedule.',
      },
      {
        question: 'Can I do 10-minute NSDR sitting at my desk?',
        answer:
          'Yes—reclining slightly or resting your head back works well if you cannot lie flat during an office break.',
      },
      {
        question: 'Should I choose 10-minute NSDR or a 10-minute power nap?',
        answer:
          'Choose the 10-minute power nap if your eyes feel heavy and you fall asleep easily; choose 10-minute NSDR if your mind feels wired or anxious.',
      },
    ],
    relatedLinks: [
      { label: 'What Is NSDR? Complete Guide', href: '/guides/what-is-nsdr-non-sleep-deep-rest', note: 'How NSDR works' },
      { label: '20-Minute NSDR', href: '/nsdr/20-minute-nsdr', note: 'Deeper bilateral rotation' },
      { label: '10-Min Micro Power Nap', href: '/10-minute-power-nap-timer', note: 'Sleep-focused 10m timer' },
    ],
  },
  {
    slug: 'nsdr/20-minute-nsdr',
    title: '20-Minute NSDR Guided Timer — Classic Non-Sleep Deep Rest',
    metaDescription:
      'Play a 20-minute guided NSDR session with harmonic ambient pad, bilateral body-scan rotation, physiological sighs, and full accessible transcript.',
    h1: '20-Minute Guided NSDR',
    definition:
      'The flagship 20-minute Non-Sleep Deep Rest protocol: structured breath slowing, bilateral body rotation, and quiet integration.',
    category: 'nsdr',
    instrument: {
      mode: 'nsdr',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'drone',
      wakeTone: 'singing-bowl',
      nsdrId: 'nsdr-20',
    },
    telemetry: {
      durationLabel: '20:00 (5 Guided Stages)',
      sleepStage: 'Deep Waking Rest / Theta Border',
      inertiaRisk: 'None',
      recommendedWake: 'Singing Bowl Return',
    },
    scienceHeading: 'Why 20 minutes is the benchmark for midday NSDR',
    scienceParagraphs: [
      'Twenty minutes gives your autonomic nervous system enough unhurried runway to move beyond surface breathing down into deep muscular heaviness and quiet awareness—similar to a 20-minute power nap without requiring sleep onset.',
      'Moving attention sequentially across right arm, left arm, chest, and legs quiets verbal self-talk while our Harmonic Pad drone keeps background distractions soft.',
      'At minute 18, the protocol eases smoothly into the Gentle Return stage so you return clear-headed with zero sleep inertia.',
    ],
    howToTitle: '20-minute NSDR session flow',
    howToSteps: [
      'Settle flat on a mat, couch, or reclined chair with headphones if available.',
      'Follow the 4 physiological sighs and slow 4-in / 8-out breathing cadence.',
      'Scan cleanly through right side, left side, and torso until the return bell.',
    ],
    faqs: [
      {
        question: 'Can I do 20-minute NSDR late in the afternoon?',
        answer:
          'Yes. Because NSDR does not rely on deep slow-wave sleep, you can use it at 4:00 PM or 5:00 PM without interfering with nighttime sleep.',
      },
      {
        question: 'How is 20-minute NSDR better than scrolling my phone on a break?',
        answer:
          'Scrolling keeps visual and dopaminergic circuits stimulated; 20 minutes of NSDR drops sensory load and heart rate so your focus actually resets.',
      },
      {
        question: 'Can I replace the Harmonic Pad with Rain or Brown Noise?',
        answer:
          'Yes—tap any sound chip or Mix inside the player card to customize your background soundscape.',
      },
    ],
    relatedLinks: [
      { label: 'Power Nap vs. NSDR Guide', href: '/guides/power-nap-vs-nsdr', note: 'When to sleep vs. NSDR' },
      { label: '10-Minute NSDR', href: '/nsdr/10-minute-nsdr', note: 'Quick 10m version' },
      { label: '30-Minute NSDR', href: '/nsdr/30-minute-nsdr', note: 'Extended recovery' },
      { label: '20-Min Power Nap Timer', href: '/20-minute-power-nap-timer', note: 'Traditional nap mode' },
    ],
  },
  {
    slug: 'nsdr/30-minute-nsdr',
    title: '30-Minute NSDR Guided Timer — Deep Yoga Nidra Recovery',
    metaDescription:
      '30-minute guided NSDR and Yoga Nidra style recovery timer with warm rain soundscape, point-by-point body scan, and gentle awakening chime.',
    h1: '30-Minute Guided NSDR',
    definition:
      'An extended 30-minute Non-Sleep Deep Rest protocol for deep nervous-system recovery without risking the grogginess of a 30-minute deep-sleep nap.',
    category: 'nsdr',
    instrument: {
      mode: 'nsdr',
      minutes: 30,
      bufferMinutes: 0,
      sound: 'rain',
      wakeTone: 'singing-bowl',
      nsdrId: 'nsdr-30',
    },
    telemetry: {
      durationLabel: '30:00 (5 Guided Stages)',
      sleepStage: 'Extended Parasympathetic Rest',
      inertiaRisk: 'None',
      recommendedWake: 'Singing Bowl Return',
    },
    scienceHeading: 'All the depth of 30 minutes without the sleep inertia trap',
    scienceParagraphs: [
      'A 30-minute sleep nap frequently pulls you into slow-wave sleep right before the alarm rings. A 30-minute guided NSDR keeps you anchored in deliberate body-scan awareness so you emerge clear-headed even after intense mental or travel fatigue.',
      'The extra 10 minutes over our 20-minute session expand the full-body rotation and stillness integration phases, making it ideal after poor sleep, long flights, or heavy creative sprints.',
      'Paired with Warm Rain and Dim Screen mode, you get deep muscular release with zero post-session fog.',
    ],
    howToTitle: '30-minute deep recovery guide',
    howToSteps: [
      'Use Dim Screen mode and loosen tight collars or belts.',
      'Let each exhale lengthen naturally across the 5-minute breath stage.',
      'Move unhurriedly through the full body scan until the return chime.',
    ],
    faqs: [
      {
        question: 'Is 30-minute NSDR the same as Yoga Nidra?',
        answer:
          'Modern NSDR adapts core body-rotation and breath practices from Yoga Nidra into secular, neuroscience-aligned sessions without spiritual framing.',
      },
      {
        question: 'Why choose 30-minute NSDR over a 30-minute nap?',
        answer:
          'A 30-minute nap risks Stage N3 sleep inertia upon waking, whereas 30-minute NSDR leaves you alert immediately after the return bell.',
      },
      {
        question: 'Can I use 30-minute NSDR before bed for insomnia?',
        answer:
          'Yes—many users run 30-minute NSDR in Dim Screen mode to downshift racing thoughts at bedtime.',
      },
    ],
    relatedLinks: [
      { label: 'What Is NSDR? Complete Guide', href: '/guides/what-is-nsdr-non-sleep-deep-rest', note: 'Beginner overview' },
      { label: '20-Minute NSDR', href: '/nsdr/20-minute-nsdr', note: 'Classic midday protocol' },
      { label: '30-Min Nap Timer', href: '/30-minute-nap-timer', note: 'Sleep nap advisory' },
    ],
  },
  {
    slug: 'ambient/rain-nap-timer',
    title: 'Rain Sounds Nap Timer — Power Nap with Procedural Warm Rain',
    metaDescription:
      'Take a 20-minute power nap with seamless procedural rain audio—zero loop clicks, no ads, adjustable intensity, and gentle singing bowl wakeup.',
    h1: 'Rain Sounds Nap Timer',
    definition:
      'Pair a 20-minute power nap (or any preset) with seamless procedural Warm Rain synthesized locally in your browser—zero ads and zero loop clicks.',
    category: 'ambient',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'rain',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '20:00 + Procedural Rain',
      sleepStage: 'Stage 1 -> Stage 2',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Singing Bowl (rain fades first)',
    },
    scienceHeading: 'Why rainfall acoustics help you drift off faster',
    scienceParagraphs: [
      'Steady rainfall spans broad mid-to-high frequencies similar to pink noise, raising the acoustic floor of a room so sudden door clicks, traffic, or voices no longer register as sharp contrast spikes to your auditory cortex.',
      'Unlike looping YouTube rain tracks that jump or inject loud ads mid-nap, PowerNapTimer synthesizes rain procedurally and ducks it smoothly before your gentle singing bowl plays.',
    ],
    howToTitle: 'Using the Rain Nap Timer',
    howToSteps: [
      'Adjust Rain or layer a touch of Brown Noise inside Mix ▾ if you want deeper bass warmth.',
      'Choose 15m, 20m, or 26m NASA above and press Start.',
      'Rain smoothly fades out during the final seconds before your wake chime.',
    ],
    faqs: [
      {
        question: 'Does the rain audio loop with an audible click?',
        answer:
          'No. The rain channel is synthesized live via Web Audio filtering, producing continuous non-repeating texture with zero seam clicks.',
      },
      {
        question: 'Can I add distant thunder or brown noise warmth to the rain?',
        answer:
          'Yes—tap Mix inside the timer card to blend Brown Noise under Warm Rain for a deeper storm-on-a-roof profile.',
      },
      {
        question: 'Does the rain cut off abruptly when my nap ends?',
        answer:
          'No—rain gently fades downward first while your chosen wake tone (like Singing Bowl) rises over 30 seconds.',
      },
    ],
    relatedLinks: [
      { label: 'Brown vs. Pink vs. White Noise', href: '/guides/brown-vs-pink-vs-white-noise-for-naps', note: 'Sound masking science' },
      { label: 'Brown Noise Nap Timer', href: '/ambient/brown-noise-nap-timer', note: 'Deeper bass masking' },
      { label: 'Pink Noise Nap Timer', href: '/ambient/pink-noise-nap-timer', note: 'Balanced natural noise' },
      { label: 'Ocean Waves Nap Timer', href: '/ambient/ocean-waves-nap-timer', note: 'Slow breathing surf' },
    ],
  },
  {
    slug: 'ambient/brown-noise-nap-timer',
    title: 'Brown Noise Nap Timer — Deep Warm Sound Masking & Gentle Alarm',
    metaDescription:
      'Nap with rich -6 dB/octave procedural brown noise in your browser. Masks office chatter and traffic while gently waking you after 20 minutes.',
    h1: 'Brown Noise Nap Timer',
    definition:
      'Deep, low-frequency brown noise blankets harsh room noise like a warm waterfall—ideal for quick daytime naps in busy homes or offices.',
    category: 'ambient',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'brown-noise',
      wakeTone: 'dawn-bells',
    },
    telemetry: {
      durationLabel: '20:00 + Brown Noise',
      sleepStage: 'Stage 1 -> Stage 2',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Dawn Bells (30s gentle ramp)',
    },
    scienceHeading: 'Why brown noise feels softer than white noise',
    scienceParagraphs: [
      'White noise carries equal energy across every frequency, which many ears perceive as hissy. Brown noise drops 6 dB per octave—shifting energy into warm low frequencies that resemble an airplane cabin or distant river.',
      'That low-end warmth is especially effective for masking human speech harmonics and calming an overstimulated mind before a 10–26 minute rest.',
    ],
    howToTitle: 'Setting up a brown noise nap',
    howToSteps: [
      'Keep volume comfortable—just loud enough to soften background chatter.',
      'Add a +5m buffer if you need a few minutes to unwind.',
      'Press Start and let the brown noise fade gently into Dawn Bells.',
    ],
    faqs: [
      {
        question: 'Is brown noise safe for headphone naps?',
        answer:
          'Yes at moderate, comfortable volumes (roughly conversational level or lower). Never set noise masking loud enough to cause ear fatigue.',
      },
      {
        question: 'Why does brown noise block speech better than rain?',
        answer:
          'Its -6 dB/octave low-frequency curve covers the lower fundamental tones of voices, traffic rumble, and HVAC hum smoothly.',
      },
      {
        question: 'Can I switch the timer preset while keeping brown noise on?',
        answer:
          'Yes—switch freely between 10m, 15m, 20m, 26m NASA, 90m, or Guided NSDR without losing your brown noise setting.',
      },
    ],
    relatedLinks: [
      { label: 'Brown vs. Pink vs. White Noise', href: '/guides/brown-vs-pink-vs-white-noise-for-naps', note: 'Color noise comparison' },
      { label: 'Pink Noise Nap Timer', href: '/ambient/pink-noise-nap-timer', note: 'Slightly brighter spectrum' },
      { label: 'Rain Nap Timer', href: '/ambient/rain-nap-timer', note: 'Natural rainfall texture' },
    ],
  },
  {
    slug: 'ambient/pink-noise-nap-timer',
    title: 'Pink Noise Nap Timer — Balanced Sleep-Friendly Soundscape',
    metaDescription:
      'Power nap timer with procedural -3 dB/octave pink noise, fall-asleep buffer, and progressive wake chimes. Zero ads and offline-capable.',
    h1: 'Pink Noise Nap Timer',
    definition:
      'Balanced -3 dB/octave pink noise softens sudden sound spikes while remaining crisp and natural during short power naps or NSDR.',
    category: 'ambient',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'pink-noise',
      wakeTone: 'singing-bowl',
    },
    telemetry: {
      durationLabel: '20:00 + Pink Noise',
      sleepStage: 'Stage 1 -> Stage 2',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Singing Bowl (30s gentle ramp)',
    },
    scienceHeading: 'How pink noise supports stable daytime rest',
    scienceParagraphs: [
      'Pink noise mirrors the 1/f spectral distribution common in natural wind and rustling leaves. Sleep studies exploring acoustic stimulation frequently favor pink noise over flat white noise because its gentle high-frequency roll-off sounds less harsh over headphones.',
      'By softening abrupt sound spikes—like footsteps, notifications, or distant traffic—pink noise protects fragile Stage 1 sleep onset without burying you in heavy bass.',
      'All pink noise in PowerNapTimer is synthesized directly via the Web Audio API, meaning zero audio downloads, offline readiness, and zero loop-seam clicks.',
    ],
    howToTitle: 'Tips for pink noise napping',
    howToSteps: [
      'Start with Pink Noise alone or blend 20% Ocean Surf via Mix ▾.',
      'Pick 20m or 26m NASA and tap Dim Screen.',
      'Let the 30-second Singing Bowl ramp fade pink noise out gently at wakeup.',
    ],
    faqs: [
      {
        question: 'Brown noise vs. pink noise: which is better for naps?',
        answer:
          'Choose Brown Noise if you want deep bass warmth to mask loud traffic or voices; choose Pink Noise for a lighter, airy natural balance.',
      },
      {
        question: 'Does pink noise help with light afternoon sleep?',
        answer:
          'Yes—steady -3 dB/octave masking reduces auditory startle responses so you stay settled across 15–26 minute rest windows.',
      },
      {
        question: 'Can I pair pink noise with Guided NSDR?',
        answer:
          'Yes—switch to the Guided NSDR tab above and Pink Noise automatically ducks gently whenever stage voice cues play.',
      },
    ],
    relatedLinks: [
      { label: 'Brown vs. Pink vs. White Noise', href: '/guides/brown-vs-pink-vs-white-noise-for-naps', note: 'Full acoustic comparison' },
      { label: 'Brown Noise Nap Timer', href: '/ambient/brown-noise-nap-timer', note: 'Deeper low-end rumble' },
      { label: '10-Minute NSDR', href: '/nsdr/10-minute-nsdr', note: 'Pink noise + guided rest' },
    ],
  },
  {
    slug: 'ambient/ocean-waves-nap-timer',
    title: 'Ocean Waves Nap Timer — Rhythmic Surf & Gentle Awakening',
    metaDescription:
      'Relaxing ocean surf nap timer with slow tide swells synthesized locally via Web Audio, paired with 20m/90m nap presets and morning birdsong.',
    h1: 'Ocean Waves Nap Timer',
    definition:
      'Slow, rhythmic ocean tide swells naturally pace slower breathing during a 20-minute power nap or 90-minute recovery cycle.',
    category: 'ambient',
    instrument: {
      mode: 'nap',
      minutes: 20,
      bufferMinutes: 0,
      sound: 'ocean',
      wakeTone: 'birdsong',
    },
    telemetry: {
      durationLabel: '20:00 + Ocean Surf',
      sleepStage: 'Stage 1 -> Stage 2',
      inertiaRisk: 'Very Low',
      recommendedWake: 'Morning Birdsong (30s ramp)',
    },
    scienceHeading: 'Why rhythmic waves help pace slower exhalations',
    scienceParagraphs: [
      'Our Ocean Surf synthesizer modulates filtered pink and brown noise with a ~9-second tide swell—close to a calm 6-breaths-per-minute respiratory cadence that cues parasympathetic relaxation.',
      'Unlike static drone sounds, slow wave swells give a restless mind a gentle, predictable rhythm to anchor on during the first 3 minutes of lying down.',
      'At the end of your 20-minute or 90-minute nap, Ocean Surf fades cleanly downward while Morning Birdsong rises gradually over 30 seconds.',
    ],
    howToTitle: 'Taking an ocean-surf nap',
    howToSteps: [
      'Sync two or three slow breaths with the incoming and receding surf swell.',
      'Select 20m or 90m Cycle and add a +5m buffer if you drift off slowly.',
      'Engage Dim Screen mode in bright rooms and wake gently to Morning Birdsong.',
    ],
    faqs: [
      {
        question: 'Can I mix Ocean Surf with Rain?',
        answer:
          'Yes—open Mix ▾ inside the timer card to layer Ocean Surf, Rain, Brown Noise, and Forest Air at independent volumes.',
      },
      {
        question: 'Why does the wave rhythm feel calming?',
        answer:
          'Slow ~9-second swells roughly match relaxed slow breathing rates, naturally encouraging longer, unhurried exhalations.',
      },
      {
        question: 'Does Ocean Surf work offline?',
        answer:
          'Yes—like all soundscapes on PowerNapTimer, Ocean Surf is synthesized locally via the Web Audio API with zero external audio files.',
      },
    ],
    relatedLinks: [
      { label: '90-Min Cycle Nap Timer', href: '/90-minute-sleep-cycle-nap-timer', note: 'Full recovery cycle' },
      { label: 'Rain Nap Timer', href: '/ambient/rain-nap-timer', note: 'Steady rainfall bed' },
      { label: 'How to Fall Asleep Fast', href: '/guides/how-to-fall-asleep-fast-for-a-power-nap', note: 'Quick onset cues' },
    ],
  },
];

export function getToolPage(slug: string): ToolPageData {
  const match = TOOL_PAGES.find((p) => p.slug === slug);
  if (!match) throw new Error(`Unknown tool page slug: ${slug}`);
  return match;
}
