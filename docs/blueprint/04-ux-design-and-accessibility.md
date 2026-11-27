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

## 2. Clean, Minimal Instrument UX (Progressive Disclosure)

To prevent decision fatigue for a tired user, the entire experience uses **one shared instrument card** with **two distinct states**:

### 2.1 Setup State ("3 Decisions Above the Fold")
On load, the first viewport (`100dvh`) shows only the concise H1, one-line definition, and one instrument card containing three immediate decisions:
1. **Mode Switcher:** `[ Nap ]` · `[ Coffee Nap ]` · `[ NSDR ]` (morphs the single card in place; never three stacked dashboards).
2. **One-Tap Presets:** `10m` · `15m` · `20m` · `26m NASA` · `90m` · `Custom` (switches to `10m` · `20m` · `30m` in NSDR mode).
3. **1-Tap Sound Strip + Single Primary CTA (`#f54e00`):**
   - Sound chips (`Off` · `Brown` · `Rain` · `Ocean` · `Mix ▾`) cover ~90% of sessions in one tap. Multi-layer volume sliders and `Wake Sound` selection remain collapsed inside `Mix ▾` until opened.
   - `Fall-Asleep Buffer` (`+5m buffer ▾`) sits quietly inline beneath the `JetBrains Mono` countdown and `Wake at HH:MM` preview.
   - Only **one `#f54e00` Cursor Orange CTA** appears on screen (`Start 20-Min Power Nap`).

### 2.2 Resting State ("Quiet Mode")
Once started, configuration chrome (preset rows, mode tabs, buffer pills) collapses cleanly away so only **4 elements** remain visible:
1. Large `JetBrains Mono` countdown (`tabular-nums`) + `Wake at HH:MM`
2. Thin horizontal **Session Phase Timeline Bar** (Buffer → Active Rest → Gentle Wake Ramp)
3. Active audio pill (`Rain · 40%` — tap to mute/unmute)
4. Three calm secondary controls: `Pause`, `Dim Screen`, `End`

### 2.3 Below-the-Fold SEO Discipline
All educational copy, sleep-stage comparison tables, and FAQs sit strictly **below a `1px` hairline divider** beneath the initial viewport—keeping search richness high without cluttering the timer.

---

## 3. Mobile-First Optimization & Touch Ergonomics

PowerNapTimer is designed mobile-first (`375px–430px` phones) and scales up to desktop rather than shrinking a desktop dashboard down:

1. **First-Screen Fit (`100dvh` Mobile Target):**
   - On `375×812` and `390×844` viewports, the compact header, H1, countdown, preset chips, sound strip, and primary CTA fit inside the initial screen height with **zero vertical scrolling required to start a nap**.
   - Top navigation collapses cleanly into a lightweight single-row bar or drawer without pushing the timer below the fold.
2. **Thumb-Zone & Touch Targets:**
   - Primary **Start / Pause** CTA is full-width (`48px–52px` height) positioned in the lower thumb zone of the instrument card on `< 640px` screens.
   - Every preset chip, sound pill, and control meets **`44×44px` minimum tap target** sizing with `8px` gaps to prevent mis-taps when drowsy.
   - Range sliders (`24px+` visual thumb, `44px` hit area, `touch-action: none` on active drag) prevent accidental vertical page scrolling while adjusting volume.
3. **Mobile Bottom-Sheet Drawers (`Mix ▾` & `+5m Buffer ▾`):**
   - On mobile (`< 640px`), tapping `Mix ▾` or `Custom` opens a clean hairline-bordered bottom sheet (`env(safe-area-inset-bottom)` padded, dismissible via swipe/tap-outside/`Esc`) instead of expanding a tall vertical list of sliders.
4. **Safe-Area, Viewport & Overflow Discipline:**
   - Uses `100dvh`, `env(safe-area-inset-top)`, and `env(safe-area-inset-bottom)` for iOS Dynamic Island / home indicator clearance.
   - Horizontal preset rows support clean wrapping or snap-scroll without ever causing document horizontal overflow (`overflow-x: clip`, tested down to `320px` width and `200%` text zoom).
5. **Mobile Rest-Friendly Hardware Integration:**
   - **OLED Lights-Out Rest Curtain:** Tapping `Dim Screen` engages an ultra-low-luminance `#000000` / `#161511` overlay showing only dim progress & wake time, cutting glare and OLED battery draw while keeping the browser tab alive (`Wake Lock`). Clear hint: `"Tap anywhere or press Esc to wake display"`.
   - **Screen Wake Lock API (`navigator.wakeLock`):** Active by default during a session (when supported) with automatic re-acquisition on `visibilitychange` and a subtle status indicator (`Stay-Awake: Active`).
   - **Media Session API (`navigator.mediaSession`):** Registers session title, remaining duration, and Play/Pause handlers for iOS/Android lock-screen and earbud controls.
   - **Honest Mobile Backup Notice:** Displays a concise note on mobile viewports: *"Mobile browsers can suspend background audio if you lock the screen or switch apps. Keep this tab visible (use Dim Screen mode) or set a phone alarm backup for hard deadlines."*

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
