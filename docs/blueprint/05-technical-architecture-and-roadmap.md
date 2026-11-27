# 05 — Technical Architecture, Budgets & Implementation Roadmap

## 1. Technology Stack

Matching proven workspace architecture (`online-slug-generator`, `no-sleep-screen-page`) for maximum speed, zero server cost, and effortless SEO indexing:

- **Framework:** Astro (Static Site Generation, Node `>= 22`)
- **UI & Client Logic:** Vanilla TypeScript + modular Web Components / Astro Islands (no heavy client framework overhead)
- **Audio Engine:** Native Web Audio API (`AudioContext`, `GainNode`, `BiquadFilterNode`, `DynamicsCompressorNode`, procedural noise buffers, seamless crossfade loop buffers, and ducking scheduler)
- **Offline / PWA:** Service Worker caching core HTML shell, CSS/JS bundles, procedural audio engine, and downloaded nature/NSDR audio tracks (`site.webmanifest`)
- **Hosting & CI/CD:** GitHub Pages (`AtharvaMahamuni/power-nap-timer`) via `.github/workflows/pages.yml` with custom domain `powernaptimer.com` (`public/CNAME`)
- **Testing & Quality Gates:**
  - `vitest` (timer state machine, sleep latency math, inertia guardrail bounds, calculator logic, SEO metadata completeness)
  - `@playwright/test` + `@axe-core/playwright` (e2e timer flows, audio mixer interactions, keyboard shortcuts, reduced motion, Dim Rest Curtain, responsive viewports, accessibility audits)
  - Custom `scripts/check-budget.mjs` & `scripts/quality-guardian.mjs` (bundle size & SEO/GEO gate)

---

## 2. Proposed Repository Structure

```text
power-nap-timer/
├── .github/workflows/
│   └── pages.yml                 # Test, budget check, and GitHub Pages deploy
├── docs/blueprint/               # Architecture, SEO, UX, and product specs
├── public/
│   ├── CNAME                     # powernaptimer.com
│   ├── robots.txt
│   ├── llms.txt & llms-full.txt
│   ├── ai.txt, ai.json, robots-ai.txt
│   ├── brand.txt, faq-ai.txt, identity.json
│   ├── site.webmanifest & sw.js
│   └── audio/                    # Compact Opus/MP3 stems + NSDR voice tracks
├── scripts/
│   ├── check-budget.mjs          # Enforces JS/CSS/HTML gzip budgets
│   └── quality-guardian.mjs      # Checks canonicals, schema, titles, meta, headings
├── src/
│   ├── data/
│   │   ├── presets.ts            # Single source of truth for all timer & NSDR configs
│   │   ├── soundscapes.ts        # Ambient channels, default mixes, wake tones
│   │   └── faqs.ts               # Intent-grounded Q&A per route
│   ├── engine/
│   │   ├── timer-machine.ts      # Drift-corrected monotonic clock (Date.now / performance.now)
│   │   ├── audio-engine.ts       # Web Audio procedural noise + stem mixer + wake ramp
│   │   ├── nsdr-player.ts        # Guided voice sync + ambient ducking + timeline stages
│   │   ├── wake-lock.ts          # Screen Wake Lock + visibility re-acquisition
│   │   └── media-session.ts      # Lock-screen metadata & hardware controls
│   ├── components/
│   │   ├── NapInstrument.astro   # Main interactive timer + mixer + timeline
│   │   ├── NsdrPlayer.astro      # Guided NSDR player + live transcript
│   │   ├── NapCalculator.astro   # Interactive wake-time / bedtime calculator
│   │   ├── RestCurtain.astro     # Optional low-glare Dim Screen overlay
│   │   └── SeoProtocolGuide.astro
│   ├── layouts/
│   │   └── BaseLayout.astro      # DESIGN.md tokens, fonts, JSON-LD injection
│   └── pages/
│       ├── index.astro
│       ├── 10-minute-power-nap-timer.astro
│       ├── 15-minute-power-nap-timer.astro
│       ├── 20-minute-power-nap-timer.astro
│       ├── 26-minute-nasa-nap-timer.astro
│       ├── 30-minute-nap-timer.astro
│       ├── 90-minute-sleep-cycle-nap-timer.astro
│       ├── coffee-nap-timer.astro
│       ├── nap-calculator.astro
│       ├── nsdr/                 # index, 10m, 20m, 30m
│       ├── ambient/              # rain, brown-noise, pink-noise, ocean-waves
│       └── guides/               # power-nap-vs-nsdr, sleep-inertia, coffee-nap, nasa-nap
└── tests/
    ├── unit/                     # Vitest unit specs
    └── e2e/                      # Playwright + axe-core specs
```

---

## 3. Performance & Reliability Budgets

| Metric | Budget | Notes |
|---|---|---|
| Core Tool JS | `≤ 40 KB` gzipped (target `< 25 KB`) | Zero UI frameworks; native Web Audio |
| Global CSS | `≤ 15 KB` gzipped | Pure CSS variables from `DESIGN.md` |
| Home Page HTML | `≤ 40 KB` gzipped | Fast initial paint |
| Mobile LCP | `≤ 1.8 s` | Hero H1 + definition + instrument shell in static HTML |
| CLS | `0.000` | Tabular numerals (`JetBrains Mono`) prevent timer jitter |
| Mobile Ergonomics | `0` horizontal overflow | Tested at `320px`, `375×812`, `390×844`, `768×1024`, `1440×900`, `200%` zoom, `44×44px` tap targets |
| Timer Drift Accuracy | `< 250 ms` over 90 min | Wall-clock `Date.now()` target timestamp check, never `setInterval` tick counting |
| Accessibility | `0` axe-core violations | Verified across `/`, `/nsdr`, `/nap-calculator`, and spoke pages |

---

## 4. Phased Implementation Roadmap

### Milestone 0: Concept, Repo & Planning *(Completed in this init)*
- Create `power-nap-timer` folder & GitHub repository (`AtharvaMahamuni/power-nap-timer`).
- Author full product, audio/NSDR, SEO/GEO, UX, and technical architecture blueprints.

### Milestone 1: Core Astro Scaffold, Design System & Drift-Free Timer Engine
- Initialize Astro + TypeScript + Vitest + Playwright + `DESIGN.md` CSS token layer.
- Build drift-corrected `timer-machine.ts` supporting presets, custom durations, fall-asleep buffer, coffee-nap 2m prep cue, and sleep-inertia guardrail.
- Build `NapInstrument.astro` + `RestCurtain.astro` + Wake Lock + local preference persistence.

### Milestone 2: Web Audio Ambient Mixer & Progressive Wake Ramp
- Implement procedural Brown, Pink, and White noise synthesis (zero external audio needed).
- Add seamless nature stem playback (`Rain`, `Ocean`, `Wind`, `Fireplace`, `Harmonic Drone`) with Web Audio crossfade looping.
- Build the 30–60s progressive Gentle Wake Ramp (`Singing Bowl`, `Dawn Bells`, `Birdsong`, `Soft Pulse`) + `Test Wake Tone` button.

### Milestone 3: Guided NSDR Engine & Content Production
- Build `nsdr-player.ts` with multi-stage timeline sync, automatic ambient ducking, Media Session lock-screen controls, and accessible session transcripts.
- Source/produce clean `10m`, `20m`, and `30m` NSDR voice guidance tracks (plus Silent Cue fallback mode).

### Milestone 4: SEO Research (`seo-engine`) & Programmatic Search Pages
- Run `toytools/seo-engine/` intent & SERP analysis for target clusters.
- Generate all duration, NSDR, ambient+nap, calculator, and science guide pages with unique editorial copy, structured JSON-LD, and AI crawler discovery files (`llms.txt`, `ai.json`, etc.).

### Milestone 5: PWA Offline Caching, Quality Guardian & Launch
- Implement Service Worker offline caching for timers, procedural audio, and core tracks.
- Run Lighthouse, `check-budget.mjs`, `quality-guardian.mjs`, Vitest, and Playwright + axe-core CI suite.
- Configure `powernaptimer.com` DNS & GitHub Pages deployment.
