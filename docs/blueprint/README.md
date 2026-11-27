# PowerNapTimer — Master Product Blueprint

**Canonical Domain:** `https://powernaptimer.com`  
**Repository:** `AtharvaMahamuni/power-nap-timer`  
**Target Stack:** Astro (Static Output) · Vanilla TypeScript · Web Audio API · PWA  
**Author:** Atharva Mahamuni (`@athmatwt`)

---

## Core Thesis

People searching for *"power nap timer"*, *"20 minute nap timer"*, *"NASA nap timer"*, *"nap with rain sounds"*, or *"10 minute NSDR"* all want the exact same outcome: **recover cognitive energy in 10–30 minutes without waking up groggy**.

Existing top-ranking sites split that journey across four disconnected tools:
- Generic countdown timers (`vClock`, `OnlineAlarmKur`) with harsh buzzer alarms
- Basic preset nap timers (`TimerRush`, `Visual Timer`) with no ambient mixer or NSDR
- Ambient soundboards (`Deepfocus.io`, `Echo Sleep`, `ToolsGuruHub`) with no sleep-latency buffer or inertia science
- Guided NSDR / meditation platforms (`NSDR.co`, `Insight Timer`, YouTube) with account walls, video ads, or no custom nap/coffee-nap modes

**PowerNapTimer wins by converging all four into a single zero-latency, editorial-grade, static web application** where every search landing page is a **live, pre-configured interactive instrument** — not a thin blog post.

---

## Blueprint Modules

1. [**01 — Product Concept & Positioning**](01-product-concept-and-positioning.md)
   Competitor teardown, Reddit & search intent pain points, target user personas, and competitive differentiation.
2. [**02 — Timers, Ambient Sound & NSDR Engine**](02-timers-ambient-and-nsdr-engine.md)
   Science-backed presets, fall-asleep latency offset, coffee-nap choreography, sleep-inertia warning band, procedural Web Audio ambient mixer, 30–60s progressive wake ramp, and guided NSDR timeline engine.
3. [**03 — SEO & GEO Architecture**](03-seo-and-geo-architecture.md)
   Programmatic search-page taxonomy (duration pages, ambient+nap pages, NSDR protocol pages, interactive Nap Calculator, science guides), internal linking graph, Schema.org JSON-LD, and AI discovery files (`llms.txt`, `ai.json`, etc.).
4. [**04 — UX, Design System & Accessibility**](04-ux-design-and-accessibility.md)
   Strict application of `DESIGN.md` tokens, typography hierarchy, timeline stage pills, optional low-glare Rest Curtain mode, `prefers-reduced-motion`, Screen Wake Lock, and Media Session lock-screen controls.
5. [**05 — Technical Architecture & Roadmap**](05-technical-architecture-and-roadmap.md)
   Project folder layout, audio asset & synthesis strategy, performance & gzip budgets, Playwright/Vitest/axe-core verification, GitHub Pages CI/CD, and Milestones M0–M5.
