# 03 — SEO & GEO (Generative Engine Optimization) Architecture

## 1. Core Ranking Strategy: "Interactive Utility + Deep Intent"

Top-ranking timer sites win because they satisfy search intent **within 1 second of landing**:
- A user searching `"26 minute nasa nap timer"` does **not** want a 2,000-word blog post with a hidden link to a generic timer.
- Every search page on `powernaptimer.com` opens **above the fold with the exact pre-configured interactive timer, soundscape, or NSDR player ready to start in one click**, followed below the fold by concise, high-signal sleep science, human Q&A, and structured schema.

---

## 2. Programmatic & Editorial URL Map (Hub-and-Spoke)

### 2.1 Primary Hub
- `/` — **Power Nap Timer**: Instant preset switcher (`10m`, `15m`, `20m`, `26m`, `90m`, `Custom`, `NSDR`), Ambient Mixer, Fall-Asleep Buffer, Gentle Wake Alarm.

### 2.2 Duration & Protocol Landing Pages (High-Volume Search Intents)

| Route | Primary Target Keywords | Pre-Loaded Configuration |
|---|---|---|
| `/10-minute-power-nap-timer` | `10 minute power nap timer`, `10 min nap timer`, `micro nap timer` | 10:00 · Stage 1 Micro Reset · Crisp Dawn Chime |
| `/15-minute-power-nap-timer` | `15 minute power nap timer`, `15 min nap alarm` | 15:00 · Quick Reset · Rain + Pink Noise |
| `/20-minute-power-nap-timer` | `20 minute power nap timer`, `20 min nap timer`, `power nap alarm` | 20:00 · Classic Power Nap · Brown Noise + Singing Bowl |
| `/26-minute-nasa-nap-timer` | `nasa nap timer`, `26 minute nap timer`, `26 minute power nap` | 26:00 · NASA Rosekind Protocol · Soft Wind + Dawn Bells |
| `/30-minute-nap-timer` | `30 minute nap timer`, `is a 30 minute nap good` | 30:00 + honest Sleep Inertia Advisory & 1-click 26m option |
| `/90-minute-sleep-cycle-nap-timer` | `90 minute nap timer`, `full sleep cycle nap timer` | 90:00 · Full Ultradian Cycle · Ocean Surf + Gentle Wake |
| `/coffee-nap-timer` | `coffee nap timer`, `caffeine nap timer`, `20 min coffee nap` | 20:00 + 2m Caffeine Prep Cue · Science Breakdown |

### 2.3 Guided NSDR Pages

| Route | Primary Target Keywords | Pre-Loaded Configuration |
|---|---|---|
| `/nsdr` | `nsdr timer`, `guided nsdr online`, `non sleep deep rest audio` | NSDR Hub (10m / 20m / 30m selector + live stage timeline) |
| `/nsdr/10-minute-nsdr` | `10 minute nsdr`, `quick nsdr guided` | 10m Rapid NSDR + Soft Pink Noise Bed + Transcript |
| `/nsdr/20-minute-nsdr` | `20 minute nsdr`, `20 min non sleep deep rest` | 20m Classic Power NSDR + Harmonic Drone + Transcript |
| `/nsdr/30-minute-nsdr` | `30 minute nsdr`, `yoga nidra nsdr 30 min` | 30m Deep Recovery NSDR + Warm Rain + Transcript |

### 2.4 Ambient Sound + Nap Combination Pages

| Route | Primary Target Keywords | Pre-Loaded Configuration |
|---|---|---|
| `/ambient/rain-nap-timer` | `rain sound nap timer`, `power nap with rain sounds` | 20:00 Nap + Warm Rain (70%) + Distant Thunder (25%) |
| `/ambient/brown-noise-nap-timer` | `brown noise nap timer`, `brown noise power nap` | 20:00 Nap + Procedural Brown Noise (75%) |
| `/ambient/pink-noise-nap-timer` | `pink noise nap timer`, `pink noise sleep timer` | 20:00 Nap + Procedural Pink Noise (70%) |
| `/ambient/ocean-waves-nap-timer` | `ocean waves nap timer`, `sea sounds nap alarm` | 20:00 Nap + Ocean Surf (75%) |

### 2.5 Calculators, Science Guides & Trust Pages

| Route | Purpose & Target Intent |
|---|---|
| `/nap-calculator` | Interactive *"When should I wake up?"* & *"Best nap window for my schedule"* calculator (accounts for fall-asleep latency & nighttime bedtime). |
| `/guides/power-nap-vs-nsdr` | Comparison guide: when to take a 20m nap vs. 20m NSDR. |
| `/guides/how-to-avoid-sleep-inertia` | Deep dive on Stage N3 slow-wave sleep, 30–60m danger zone, and gentle wake ramps. |
| `/guides/coffee-nap-science` | Adenosine clearance + caffeine pharmacokinetics explained cleanly. |
| `/guides/nasa-nap-study` | 1995 NASA Ames Fatigue Countermeasures Program study summary & practical protocol. |
| `/faq` | Consolidated searchable FAQ sourced from real search & Reddit intent. |
| `/about` & `/privacy` | Author attribution (Atharva Mahamuni `@athmatwt`), client-side privacy architecture, browser wake-lock caveats. |

---

## 3. Research Pipeline Integration (`toytools/seo-engine/`)

Before writing final copy for each spoke page, run the workspace research engine (`toytools/seo-engine/`) to gather deterministic SERP headings, entity gaps, and Reddit intent signals for core clusters:
- `power-nap-timer`
- `nasa-nap-timer`
- `coffee-nap-timer`
- `nsdr-guided-rest`
- `nap-calculator`
- `brown-noise-nap-timer`

**Hard Rule:** Reddit titles/threads are used strictly for *intent discovery* (questions users ask, misconceptions, terminology)—all published prose and FAQ answers are written as original, cited, human-first editorial content.

---

## 4. Structured Data (JSON-LD) & AI / Search Discovery Standards

Every page ships clean, validated JSON-LD:
- `WebSite` + `WebApplication` (for interactive timer & calculator pages, `applicationCategory: "HealthApplication"`, `operatingSystem: "Any"`, `isAccessibleForFree: true`)
- `Person` / `Organization` author attribution: **Atharva Mahamuni** (`@athmatwt`)
- `FAQPage` on tool & guide pages with authentic question-answer pairs
- `HowTo` on protocol pages (e.g., `/coffee-nap-timer`, `/26-minute-nasa-nap-timer`)
- `BreadcrumbList` across all nested `/nsdr/*`, `/ambient/*`, and `/guides/*` routes

### Mandatory Static Discovery Files (`/public/`)
Following workspace `AGENTS.md` standards:
- `robots.txt` (allow search + user-triggered AI agents; explicit policy for training crawlers documented in README)
- `sitemap.xml` (auto-generated or validated for all canonical static routes)
- `llms.txt` & `llms-full.txt` (structured summary of every timer, NSDR protocol, and science guide for LLM retrieval)
- `ai.txt`, `ai.json`, `robots-ai.txt`
- `brand.txt`, `faq-ai.txt`, `identity.json`

---

## 5. On-Page SEO Template for Programmatic Spoke Pages

To prevent thin/duplicate programmatic pages, every spoke page MUST include:
1. **Unique H1 & Hero Definition** (serves as fast LCP element in initial HTML, no JS needed to render text).
2. **Pre-configured Interactive Timer / NSDR Player** directly below H1.
3. **Protocol Telemetry Strip** (e.g., `Duration`, `Target Sleep Stage`, `Recommended Wake Tone`, `Inertia Risk`) styled in `JetBrains Mono`.
4. **Why This Duration / Sound Works** (300–500 words of genuinely unique, stage-specific physiology & practical advice—never spun boilerplate).
5. **Interactive Comparison Strip** linking cleanly to adjacent durations (e.g., on `/30-minute-nap-timer`, link directly to `/26-minute-nasa-nap-timer` and `/90-minute-sleep-cycle-nap-timer`).
6. **4–6 Page-Specific FAQs** addressing real user questions for that exact protocol.
