# 04 — UX, Design System & Accessibility

## 1. Visual System (`DESIGN.md` Workspace Truth)

PowerNapTimer strictly follows the workspace root `DESIGN.md` editorial design system—avoiding cliché dark-neon sleep app aesthetics in favor of **calm, tactile editorial clarity** on a warm cream canvas:

| Token | Value | Usage in PowerNapTimer |
|---|---|---|
| `--color-canvas` | `#f7f7f4` | Primary page floor (warm cream, low eye strain) |
| `--color-canvas-soft` | `#fafaf7` | Recessed timer control surface / ambient mixer pane |
| `--color-surface-card` | `#ffffff` | Preset cards, FAQ cards, NSDR protocol cards |
| `--color-surface-strong` | `#e6e5e0` | Inactive tags, pill badges |
| `--color-ink` | `#26251e` | Display headings, countdown digits, primary text |
| `--color-body` | `#5a5852` | Running editorial copy, science explanations |
| `--color-muted` | `#807d72` | Secondary labels, wake-time previews |
| `--color-primary` | `#f54e00` | **Cursor Orange** — reserved strictly for the primary **Start Nap / Start NSDR** CTA and brand wordmark |
| `--color-primary-active` | `#d04200` | Primary button press state |
| `--color-hairline` | `#e6e5e0` | 1px card/section dividers (zero drop shadows) |
| `--color-hairline-strong` | `#cfcdc4` | Active timer panel outline |
| `--color-semantic-success` | `#1f8a65` | Active Wake Lock indicator, safe inertia zone |
| `--color-semantic-error` | `#cf2d56` | Clear error states (e.g. audio permission blocked) |

### Timeline Signature Palette (Session Stage Bar Only)
Used exclusively inside the in-product **Nap / NSDR Phase Timeline** (matching `DESIGN.md` rule 4):
- **Settling / Buffer:** `#dfa88f` (Peach)
- **Breath / Downshift:** `#9fbbe0` (Pastel Blue)
- **Deep Rest / Body Scan:** `#c0a8dd` (Lavender)
- **Ambient Fade / Transition:** `#9fc9a2` (Mint)
- **Gentle Wake / Return:** `#c08532` (Warm Gold)

### Typography
- **Display & UI Sans:** `'CursorGothic', 'Inter', system-ui, -apple-system, sans-serif` — Display headlines sit at weight `400` with tight negative letter spacing (`-0.72px` to `-2.16px`).
- **Monospace Surfaces:** `'JetBrains Mono', monospace` — All countdown digits (`20:00`), clock wake-time previews (`Wake 14:40`), decibel/volume levels (`-12 dB`), sleep-stage markers, and timeline stage timestamps. Use `font-variant-numeric: tabular-nums` so countdown ticks never cause layout jitter.

---

## 2. Hero & Core Instrument UX

Above the fold on `/` and every timer page:
1. **Top Navigation (`64px`):** Brand mark (`powernaptimer.com`), concise links: `Timers`, `NSDR`, `Ambient`, `Nap Calculator`, `Guides`.
2. **Editorial Header:** Concise H1 + one-sentence definition (renders immediately in static HTML for `< 1.5s` LCP).
3. **The Nap Instrument Card (`#ffffff`, `1px solid #e6e5e0`, `12px` radius):**
   - **Mode Switcher:** `[ Power Nap ]` · `[ Coffee Nap ]` · `[ Guided NSDR ]`
   - **Preset Chips:** `10m` · `15m` · `20m` · `26m NASA` · `90m Cycle` · `Custom`
   - **Fall-Asleep Buffer:** `0m` · `+5m` · `+10m` · `+15m`
   - **Large Tabular Countdown (`JetBrains Mono`)** + live **`Wake at HH:MM`** indicator
   - **Session Phase Timeline Bar** (horizontal segmented bar showing Buffer → Rest → Gentle Wake Ramp)
   - **Primary CTA (`#f54e00`):** `Start 20-Min Power Nap` (transforms to `Pause` / `+5m` / `End` when running)
   - **Compact Ambient Mixer Drawer/Grid:** Individual sliders for `Brown Noise`, `Pink Noise`, `Rain`, `Ocean`, `Wind`, `Fireplace`, plus `Wake Sound` selector (`Singing Bowl`, `Dawn Bells`, `Birdsong`) and `Test Wake Tone` button.

---

## 3. Rest-Friendly Screen & Mobile Ergonomics

1. **Optional "Lights-Out Rest Curtain" Mode:**
   - During a nap in a dim room, even a warm cream screen emits light.
   - Tapping **"Dim Screen (Rest Mode)"** fades a subtle low-luminance `#161511` / `#000000` curtain over the viewport showing only minimal muted progress & wake time, with a clear `"Tap anywhere or press Esc to wake display"` hint.
   - Respects user choice—never forces full-screen lock without user action.

2. **Screen Wake Lock API (`navigator.wakeLock`):**
   - Optional toggle (default **ON** when timer starts, if supported by browser) prevents desktop/mobile screen sleep so browser audio timers aren't suspended mid-nap.
   - Displays honest status badge (`Screen Stay-Awake: Active` / `Unavailable in background tab`).

3. **Media Session API (`navigator.mediaSession`):**
   - Registers session title (`"20-Min Power Nap — Rain & Brown Noise"` or `"20-Min Guided NSDR"`), artwork, play/pause handlers, and remaining time so users can pause/resume directly from iOS/Android lock screens or headphone buttons.

4. **Honest Backup Alarm Notice:**
   - Clearly notes under mobile viewports: *"Mobile browsers can suspend background audio if you lock the screen or switch apps. Keep this tab visible (use Dim Screen mode) or set a phone alarm backup for hard deadlines."*

---

## 4. Accessibility & Motion Discipline

- **WCAG 2.1 AA Compliance:** Zero axe-core violations across all templates; minimum `4.5:1` contrast (`#26251e` on `#f7f7f4` and `#ffffff` on `#f54e00` verified).
- **Keyboard First:**
  - `Space`: Start / Pause active timer (when focus is not in an input)
  - `M`: Mute / Unmute ambient audio
  - `D`: Toggle Dim Rest Curtain
  - `Esc`: Exit Dim Rest Curtain or close open drawers
  - Arrow keys adjust custom duration sliders and ambient mix volumes with proper `aria-valuetext` (e.g., `"Rain volume 60 percent"`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Breath-pacer animations and phase transitions switch to calm opacity/step indicators rather than continuous motion.
  - Zero autoplay audio on page load—audio initializes strictly on explicit user gesture.
