# PowerNapTimer (`powernaptimer.com`)

**Science-backed power nap timers, layered Web Audio ambient soundscapes, and guided Non-Sleep Deep Rest (NSDR) — zero accounts, zero ads, 100% client-side.**

> **Current Phase:** Concept, Competitive Intelligence & Master Architecture Blueprint  
> **Domain:** `https://powernaptimer.com`  
> **Author:** Atharva Mahamuni (`@athmatwt`)

---

## What We Are Building

Most online nap timers are bare countdown clocks with jarring alarms that trigger cortisol spikes and sleep inertia. Meanwhile, NSDR tracks sit on ad-heavy video platforms, and ambient noise mixers lack sleep-latency offsets or gentle wake ramps.

**PowerNapTimer** unifies four high-intent rest workflows into one fast, editorial, privacy-first web application:

1. **Science-Backed Nap Timers** — One-tap presets (`10m` Micro, `15m` Quick, `20m` Power & Coffee Nap, `26m` NASA Nap, `90m` Full Cycle, plus Custom) with a **Fall-Asleep Buffer**, live **Wake-Up Time Preview**, and a **Sleep Inertia Guardrail** warning for the 30–70 minute deep-sleep trap.
2. **Client-Side Ambient Sound Engine** — Zero-loop-click procedural noise (Brown, Pink, White) and layered nature stems (Rain, Ocean Surf, Forest Wind, Fireplace, Soft Pad) rendered via Web Audio API with a progressive **30–60s Gentle Wake Ramp**.
3. **Guided NSDR (Non-Sleep Deep Rest)** — Structured `10m`, `20m`, and `30m` guided protocols (physiological sighs, progressive body scan, breath awareness, gentle return) for users who are too alert to fall asleep during a nap window.
4. **Search-Ready Programmatic Landing Pages** — Dedicated, interactive URLs for every major nap duration, NSDR session, ambient sound + timer combo, and an interactive **Nap Calculator**, paired with complete SEO + GEO discovery metadata.

---

## Documentation & Blueprint

All product strategy, competitive benchmarks, engine specs, SEO/GEO URL architecture, design tokens, and implementation milestones live in [`docs/blueprint/`](docs/blueprint/README.md):

| Document | Scope |
|---|---|
| [Blueprint Index](docs/blueprint/README.md) | Overview, core thesis, and reading guide |
| [01 — Product Concept & Positioning](docs/blueprint/01-product-concept-and-positioning.md) | Competitor landscape, Reddit user pain points, personas, and moat |
| [02 — Timers, Ambient & NSDR Engine](docs/blueprint/02-timers-ambient-and-nsdr-engine.md) | Protocols, sleep-latency buffer, Web Audio mixer, gentle wake ramp, NSDR player |
| [03 — SEO & GEO Architecture](docs/blueprint/03-seo-and-geo-architecture.md) | Hub-and-spoke search pages, JSON-LD schema, AI crawler files, intent mapping |
| [04 — UX, Design System & Accessibility](docs/blueprint/04-ux-design-and-accessibility.md) | `DESIGN.md` tokens, Lights-Out Rest Curtain, Wake Lock, Media Session, WCAG AA |
| [05 — Technical Architecture & Roadmap](docs/blueprint/05-technical-architecture-and-roadmap.md) | Astro static stack, performance budgets, QA gates, and Milestones 0–5 |

---

## Design & Engineering Standards

- **Visual System:** Governed by the workspace `DESIGN.md` (warm cream `#f7f7f4` canvas, warm near-black `#26251e` ink, `#f54e00` Cursor Orange primary CTA used sparingly, hairline borders `#e6e5e0`, no drop shadows, `JetBrains Mono` for all timer readouts and telemetry).
- **Privacy Guarantee:** All timer state, audio synthesis, local presets, and NSDR playback happen in the browser (`localStorage` only for user preferences). No accounts, cookies, or tracking scripts.
- **Honest Platform Limits:** Mobile browsers throttle background tabs; the app integrates Screen Wake Lock + Media Session API and clearly guides users when a native OS backup alarm is recommended for hard deadlines.
