# 02 — Timers, Ambient Sound & Guided NSDR Engine

## 1. Science-Backed Timer Architecture

### 1.1 Core Nap Presets

| Preset ID | Duration | Label | Sleep Stages Reached | Best Use Case | Sleep Inertia Risk |
|---|---|---|---|---|---|
| `micro-10` | `10 min` | **Micro Reset** | Stage 1 (Light) | Immediate alertness bump between meetings | Minimal |
| `quick-15` | `15 min` | **Quick Reset** | Stage 1 → early Stage 2 | Midday fatigue without time commitment | Minimal |
| `power-20` | `20 min` | **Classic Power Nap** | Stage 1 → Stage 2 | Optimal daily cognitive + motor refresh | Very Low |
| `coffee-20` | `20 min` (+2m prep) | **Coffee Nap** | Stage 1 → Stage 2 + caffeine peak | Maximum afternoon vigilance (adenosine clearance + receptor block) | Very Low |
| `nasa-26` | `26 min` | **NASA Nap** | Stage 2 (stops before N3 slow-wave) | Rosekind (1995) pilot protocol (+34% performance, +54% alertness) | Low |
| `cycle-90` | `90 min` | **Full Sleep Cycle** | Light → Deep (N3) → REM → Light | Severe sleep debt, memory consolidation, creative insight | Low (if timed cleanly) |
| `custom` | `5–120 min` | **Custom Timer** | Variable | User-defined schedule | Dynamic indicator |

### 1.2 Intelligent Nap Mechanics (What Competitors Miss)

1. **Fall-Asleep Buffer (Sleep Latency Offset):**
   - Optional selector: `0m (Ready now)` · `+5m` · `+10m` · `+15m` · `Custom`.
   - When active, the total countdown equals `buffer + napDuration`, and the live phase timeline clearly separates **Settling In** from **Active Rest**.
   - **I'm Asleep / Reset Latency** subtle option is never intrusive; for regular flow, the timer simply transitions smoothly.

2. **Sleep Inertia Guardrail (32–70 Minute Danger Zone):**
   - If a user dials Custom Duration between `32 min` and `70 min`, an inline editorial notice (never a blocking modal) explains:
     > *"32–70 min naps often wake you mid-deep sleep (Stage N3), causing heavy sleep inertia. Consider 20–26 min or a full 90 min cycle."*
   - Offers one-click **Switch to 26m NASA** or **Switch to 90m Cycle** chips right below the notice.

3. **Coffee Nap Choreography (`coffee-20`):**
   - Optional **2-minute Caffeine Prep Cue** (*"Drink your coffee or espresso now — timer starts automatically in 02:00 or tap Skip"*).
   - Explains the 20-minute gastric absorption window so caffeine peaks just as the wake chime begins.

4. **Live Wake-Time Preview & Circadian Cutoff Check:**
   - Displays exact clock wake time in `JetBrains Mono` (e.g., `Starts 14:15 → Wake 14:40` when `+5m` buffer + `20m` nap is set).
   - If local system time is after `16:00` (4:00 PM), shows a gentle non-blocking caption noting that late-afternoon naps can reduce nighttime sleep pressure.

---

## 2. Client-Side Web Audio Ambient Engine

All soundscapes run 100% locally via the browser's `AudioContext`—no third-party audio streams, no mid-roll ads, and no audible loop seams.

### 2.1 Dual-Layer Sound Architecture

#### Layer A: Procedural Psychoacoustic Noise (Zero Network Payload)
Synthesized in real time using Web Audio API `AudioBuffer` / `AudioWorklet` (with `ScriptProcessor`/looping noise buffer fallback):
- **Brown Noise** (`-6 dB/octave` low-pass filtered): Deep, warm rumble (airplane cabin / distant waterfall). Most popular for masking office chatter.
- **Pink Noise** (`-3 dB/octave` Voss-McCartney filter): Balanced natural spectrum shown in sleep literature to stabilize slow oscillations.
- **White Noise** (Flat spectrum): Crisp masking for sudden environmental spikes.
- **Optional Binaural / Isochronic Downshift (Headphone Badge):** Subtle `10 Hz Alpha → 6 Hz Theta` carrier bed (strictly optional, default OFF, clearly labeled *"Requires stereo headphones for binaural effect"*).

#### Layer B: Environmental Sound Stems (Seamless Crossfade Loops)
Compact, high-efficiency Opus/WebM (with AAC/MP3 fallback) loop assets cached locally via Service Worker:
- **Warm Rain** (steady roof/window rainfall)
- **Distant Thunder** (low-frequency rolling thunder bed)
- **Ocean Surf** (slow rhythmic tide cycles — naturally entrains slower breathing)
- **Forest Wind** (soft rustling leaves & air)
- **Fireplace Crackle** (gentle hearth warmth)
- **Harmonic Drone** (soft warm low-harmonic pad for NSDR)

### 2.2 Multi-Phase Audio Envelope

```text
[ SETTLING PHASE ]     ──►  Smooth 4-second fade-in of chosen ambient mix
        │
[ ACTIVE REST PHASE ]  ──►  Steady ambient bed (optional "Fade to silence 5m before wake" toggle)
        │
[ WAKE RAMP (30–60s) ] ──►  1. Ambient bed ducks smoothly to 0% over 15s
                       ──►  2. Gentle Wake Tone rises from -30 dB to user target volume over 30–60s
                       ──►  3. Available Wake Tones:
                               • Singing Bowl (warm resonant harmonic chime)
                               • Dawn Bells (soft ascending two-note marimba/bell)
                               • Birdsong + Breeze (gentle acoustic morning transition)
                               • Classic Soft Pulse (clearer tone for heavy sleepers)
        │
[ POST-WAKE ]          ──►  One-tap "+5m Snooze", "Restart", or "Log Notes (local)"
```

---

## 3. Guided NSDR (Non-Sleep Deep Rest) Module

### 3.1 Why NSDR Must Be First-Class
Many visitors searching for a power nap cannot actually fall asleep in 20 minutes due to stress or racing thoughts. **NSDR** (modern, secularized Yoga Nidra / huberman-style deep rest protocol) solves this by occupying the conscious mind with a structured **rotation of attention and breath**, inducing parasympathetic down-regulation without requiring sleep onset.

### 3.2 NSDR Protocol Catalog

| Protocol | Duration | Focus | Timeline Stages (Mapped to Pastel Timeline Pills) |
|---|---|---|---|
| **Rapid NSDR Reset** | `10 min` | Acute stress drop between meetings | `Settle (1m)` → `Physiological Sighs (2m)` → `Rapid Body Scan (5m)` → `Gentle Return (2m)` |
| **Classic Power NSDR** | `20 min` | Midday cognitive restoration (nap replacement) | `Settle (2m)` → `Breath Downshift (3m)` → `Full Body Rotation (11m)` → `Stillness (2m)` → `Return (2m)` |
| **Deep Recovery NSDR** | `30 min` | Deep physical & nervous-system unwinding | `Settle (3m)` → `Breath & Visualization (5m)` → `Detailed Body Scan (16m)` → `Awareness (3m)` → `Return (3m)` |

### 3.3 NSDR Delivery Architecture (Hybrid Voice + Ambient Bed)
- **Voice Guidance:** Clean, calm, studio-paced spoken cue audio files (chunked or single optimized Opus track per protocol, cached offline by Service Worker) OR optional **Silent Visual + Soft Tone Cue Mode** (for users in open offices without headphones who prefer a visual/haptic guide before closing eyes).
- **Dynamic Audio Ducking:** Ambient soundscape automatically ducks by `-8 dB` during spoken cues and swells gently during silent integration pauses.
- **Full Script & Accessibility:** Every NSDR page includes an expandable **Session Script & Transcript** so deaf/hard-of-hearing users and search engines/LLMs can read the exact guided progression.
- **Seamless Pivot:** If a user tries a nap timer and taps **"Can't sleep? Switch to 10m NSDR"**, the app smoothly transitions without resetting their ambient sound mix.
