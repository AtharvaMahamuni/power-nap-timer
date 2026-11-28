import {
  NSDR_PROTOCOLS,
  SOUND_CHANNELS,
  type NsdrProtocolSpec,
  type SessionMode,
  type SoundChannelId,
  type WakeToneId,
} from '../data/presets';
import type { InstrumentInitConfig } from '../data/pages';
import { AudioEngine } from '../engine/audio-engine';
import { clearMediaSession, updateMediaSession } from '../engine/media-session';
import { NsdrPlayer } from '../engine/nsdr-player';
import { loadPreferences, savePreferences, type UserPreferences } from '../engine/preferences';
import {
  calculateSessionPlan,
  formatClockTime,
  formatDuration,
  getPhaseSnapshot,
  isLateAfternoon,
  type SessionPlan,
  type TimerStatus,
} from '../engine/timer-machine';
import { WakeLockController } from '../engine/wake-lock';

export function mountNapInstrument(root: HTMLElement): void {
  const rawInit = root.dataset.init;
  const init: InstrumentInitConfig = rawInit
    ? (JSON.parse(rawInit) as InstrumentInitConfig)
    : {
        mode: 'nap',
        minutes: 20,
        bufferMinutes: 0,
        sound: 'rain',
        wakeTone: 'singing-bowl',
      };

  const prefs: UserPreferences = loadPreferences();
  const audio = new AudioEngine();
  const wakeLock = new WakeLockController((status) => {
    const dot = root.querySelector<HTMLElement>('[data-wake-dot]');
    const text = root.querySelector<HTMLElement>('[data-wake-text]');
    if (!dot || !text) return;
    dot.classList.toggle('status-dot--active', status === 'active');
    if (status === 'active') text.textContent = 'Screen stay-awake: Active';
    else if (status === 'unsupported') text.textContent = 'Screen stay-awake: Browser unsupported';
    else if (status === 'blocked') text.textContent = 'Screen stay-awake: Blocked by battery mode';
    else text.textContent = 'Screen stay-awake: Ready';
  });

  // State
  let mode: SessionMode = init.mode;
  let restMinutes: number = init.minutes;
  let bufferMinutes: number = init.bufferMinutes;
  let nsdrId: NsdrProtocolSpec['id'] = init.nsdrId ?? 'nsdr-20';
  let includeCoffeePrep: boolean = init.mode === 'coffee';
  let status: TimerStatus = 'idle';
  let wakeTone: WakeToneId = init.wakeTone ?? prefs.wakeTone;
  let wakeVolume: number = prefs.wakeVolume;
  let voiceGuidance: boolean = prefs.voiceGuidance;
  let volumes: Record<SoundChannelId, number> = { ...prefs.volumes };

  // Pre-seed page-specific initial sound if specified
  if (init.sound === 'off') {
    for (const ch of SOUND_CHANNELS) volumes[ch.id] = 0;
  } else {
    const activeTotal = Object.values(volumes).reduce((sum, v) => sum + v, 0);
    if (activeTotal === 0 || init.sound) {
      for (const ch of SOUND_CHANNELS) {
        volumes[ch.id] = ch.id === init.sound ? 0.5 : 0;
      }
    }
  }

  let plan: SessionPlan = calculateSessionPlan({
    mode,
    restMinutes,
    bufferMinutes,
    includeCoffeePrep,
  });

  let elapsedSeconds = 0;
  let targetEndMs = 0;
  let pausedRemainingMs = plan.totalSeconds * 1000;
  let tickTimerId: number | null = null;
  let wakeRampStarted = false;

  const nsdrPlayer = new NsdrPlayer(nsdrId, audio, ({ stage }) => {
    const stageEl = root.querySelector<HTMLElement>('[data-nsdr-stage]');
    const cueEl = root.querySelector<HTMLElement>('[data-nsdr-cue]');
    if (stageEl) stageEl.textContent = `Stage: ${stage.label}`;
    if (cueEl) cueEl.textContent = stage.cue;
  });
  nsdrPlayer.setVoiceEnabled(voiceGuidance);

  // DOM helpers
  const clockEl = root.querySelector<HTMLElement>('[data-clock]');
  const wakeTimeEl = root.querySelector<HTMLElement>('[data-wake-time]');
  const phaseBadgeEl = root.querySelector<HTMLElement>('[data-phase-badge]');
  const timelineTrackEl = root.querySelector<HTMLElement>('[data-timeline-track]');
  const timelineFillEl = root.querySelector<HTMLElement>('[data-timeline-fill]');
  const timelineLabelsEl = root.querySelector<HTMLElement>('[data-timeline-labels]');
  const startBtn = root.querySelector<HTMLButtonElement>('[data-start]');
  const pauseBtn = root.querySelector<HTMLButtonElement>('[data-pause]');
  const endBtn = root.querySelector<HTMLButtonElement>('[data-end]');
  const dimBtn = root.querySelector<HTMLButtonElement>('[data-dim]');
  const snoozeBtn = root.querySelector<HTMLButtonElement>('[data-snooze]');
  const restartBtn = root.querySelector<HTMLButtonElement>('[data-restart]');
  const muteBtn = root.querySelector<HTMLButtonElement>('[data-mute-pill]');
  const bufferBtn = root.querySelector<HTMLButtonElement>('[data-open-buffer]');
  const inertiaBanner = root.querySelector<HTMLElement>('[data-inertia-banner]');
  const inertiaMsg = root.querySelector<HTMLElement>('[data-inertia-msg]');
  const lateNotice = root.querySelector<HTMLElement>('[data-late-notice]');
  const napPresetsWrap = root.querySelector<HTMLElement>('[data-nap-presets]');
  const nsdrPresetsWrap = root.querySelector<HTMLElement>('[data-nsdr-presets]');
  const nsdrCueBox = root.querySelector<HTMLElement>('[data-nsdr-box]');
  const coffeePrepRow = root.querySelector<HTMLElement>('[data-coffee-prep-row]');
  const coffeePrepCheck = root.querySelector<HTMLInputElement>('[data-coffee-prep-check]');
  const skipPrepBtn = root.querySelector<HTMLButtonElement>('[data-skip-prep]');
  const voiceToggle = root.querySelector<HTMLInputElement>('[data-voice-toggle]');
  const transcriptBody = root.querySelector<HTMLElement>('[data-nsdr-transcript]');
  const curtain = document.getElementById('rest-curtain');
  const curtainClock = document.getElementById('curtain-clock');
  const curtainSub = document.getElementById('curtain-sub');
  const curtainExit = document.getElementById('curtain-exit');

  // Query parameter override (?m=26&b=5) from Nap Calculator links
  const params = new URLSearchParams(window.location.search);
  const qMins = Number(params.get('m'));
  const qBuf = Number(params.get('b'));
  if (Number.isFinite(qMins) && qMins >= 5 && qMins <= 120) {
    restMinutes = Math.round(qMins);
  }
  if (Number.isFinite(qBuf) && qBuf >= 0 && qBuf <= 30) {
    bufferMinutes = Math.round(qBuf);
  }

  function persistPrefs(): void {
    savePreferences({
      volumes,
      wakeTone,
      wakeVolume,
      voiceGuidance,
      wakeLockEnabled: true,
    });
  }

  function rebuildPlan(): void {
    plan = calculateSessionPlan({
      mode,
      restMinutes,
      bufferMinutes,
      includeCoffeePrep,
    });
    if (status === 'idle') {
      elapsedSeconds = 0;
      pausedRemainingMs = plan.totalSeconds * 1000;
    }
    renderAll();
  }

  function activeSoundSummary(): string {
    const active = SOUND_CHANNELS.filter((c) => (volumes[c.id] ?? 0) > 0.02);
    if (active.length === 0) return 'Sound: Off';
    if (audio.isMuted()) return 'Sound: Muted';
    if (active.length === 1) {
      return `${active[0].shortLabel} · ${Math.round(volumes[active[0].id] * 100)}%`;
    }
    return `${active.length} layers`;
  }

  function renderTimeline(): void {
    if (!timelineTrackEl || !timelineLabelsEl) return;
    if (mode === 'nsdr') {
      const protocol = NSDR_PROTOCOLS.find((p) => p.id === nsdrId) ?? NSDR_PROTOCOLS[1];
      timelineTrackEl.innerHTML = protocol.stages
        .map((st, idx) => {
          const next = protocol.stages[idx + 1]?.startRatio ?? 1;
          const pct = Math.max(4, Math.round((next - st.startRatio) * 100));
          return `<div class="timeline-seg" style="width:${pct}%;background:${st.colorVar}" title="${st.label}"></div>`;
        })
        .join('');
      timelineLabelsEl.innerHTML = `<span>${protocol.stages[0].label}</span><span>${protocol.stages[2].label}</span><span>${protocol.stages[4].label}</span>`;
      return;
    }

    const total = Math.max(1, plan.totalSeconds);
    const segs: { label: string; pct: number; color: string }[] = [];
    if (plan.prepSeconds > 0) {
      segs.push({
        label: 'Prep',
        pct: Math.max(5, Math.round((plan.prepSeconds / total) * 100)),
        color: 'var(--timeline-read)',
      });
    }
    if (plan.bufferSeconds > 0) {
      segs.push({
        label: 'Settle',
        pct: Math.max(6, Math.round((plan.bufferSeconds / total) * 100)),
        color: 'var(--timeline-thinking)',
      });
    }
    const wakePct = Math.max(5, Math.round((plan.wakeRampSeconds / total) * 100));
    const used = segs.reduce((acc, s) => acc + s.pct, 0) + wakePct;
    const restPct = Math.max(10, 100 - used);
    segs.push({ label: 'Active Rest', pct: restPct, color: 'var(--timeline-edit)' });
    segs.push({ label: 'Wake', pct: wakePct, color: 'var(--timeline-done)' });

    timelineTrackEl.innerHTML = segs
      .map(
        (s) =>
          `<div class="timeline-seg" style="width:${s.pct}%;background:${s.color}" title="${s.label}"></div>`
      )
      .join('');
    timelineLabelsEl.innerHTML = `<span>${segs[0].label}</span><span>Active Rest</span><span>Gentle Wake</span>`;
  }

  function renderTranscript(): void {
    if (!transcriptBody) return;
    const protocol = NSDR_PROTOCOLS.find((p) => p.id === nsdrId) ?? NSDR_PROTOCOLS[1];
    transcriptBody.innerHTML = protocol.stages
      .map(
        (st) =>
          `<p style="margin:0 0 8px;"><strong>${st.label}:</strong> ${st.guidance}</p>`
      )
      .join('');
  }

  function renderAll(): void {
    root.dataset.state = status;

    // Mode tabs
    root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.mode === mode));
    });

    // Preset visibility
    if (napPresetsWrap) napPresetsWrap.hidden = mode === 'nsdr';
    if (nsdrPresetsWrap) nsdrPresetsWrap.hidden = mode !== 'nsdr';
    if (nsdrCueBox) nsdrCueBox.hidden = mode !== 'nsdr';
    if (coffeePrepRow) coffeePrepRow.hidden = mode !== 'coffee';
    if (bufferBtn) bufferBtn.hidden = mode === 'nsdr';

    root.querySelectorAll<HTMLButtonElement>('[data-preset-min]').forEach((btn) => {
      const m = Number(btn.dataset.presetMin);
      btn.setAttribute('aria-pressed', String(mode !== 'nsdr' && m === restMinutes));
    });

    root.querySelectorAll<HTMLButtonElement>('[data-nsdr-id]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.nsdrId === nsdrId));
    });

    // Sound chips
    const activeChannels = SOUND_CHANNELS.filter((c) => (volumes[c.id] ?? 0) > 0.02);
    const singleChannel = activeChannels.length === 1 ? activeChannels[0].id : null;
    root.querySelectorAll<HTMLButtonElement>('[data-sound-preset]').forEach((btn) => {
      const val = btn.dataset.soundPreset;
      const active =
        (val === 'off' && activeChannels.length === 0) ||
        (val !== 'off' && val === singleChannel);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Sync sliders in Mix drawer
    SOUND_CHANNELS.forEach((c) => {
      const input = document.querySelector<HTMLInputElement>(`[data-slider="${c.id}"]`);
      const readout = document.querySelector<HTMLElement>(`[data-slider-val="${c.id}"]`);
      const pct = Math.round((volumes[c.id] ?? 0) * 100);
      if (input) input.value = String(pct);
      if (readout) readout.textContent = `${pct}%`;
    });

    // Snapshots
    const snap = getPhaseSnapshot(plan, elapsedSeconds);
    const formattedClock = formatDuration(snap.remainingSeconds);
    if (clockEl) clockEl.textContent = formattedClock;
    if (curtainClock) curtainClock.textContent = formattedClock;

    const estWakeMs =
      status === 'running'
        ? targetEndMs
        : Date.now() + snap.remainingSeconds * 1000;
    const wakeStr = formatClockTime(estWakeMs);
    if (wakeTimeEl) wakeTimeEl.textContent = `Wake at ${wakeStr}`;
    if (curtainSub) curtainSub.textContent = `${snap.phaseLabel} · Wake at ${wakeStr}`;

    if (phaseBadgeEl) {
      phaseBadgeEl.textContent =
        status === 'idle'
          ? mode === 'nsdr'
            ? 'Guided NSDR'
            : mode === 'coffee'
              ? 'Coffee Nap'
              : 'Ready'
          : status === 'paused'
            ? 'Paused'
            : snap.phaseLabel;
    }

    if (bufferBtn) {
      bufferBtn.textContent =
        bufferMinutes > 0 ? `+${bufferMinutes}m buffer ▾` : '+0m buffer ▾';
    }

    if (timelineFillEl) {
      timelineFillEl.style.width = `${Math.round(snap.progress * 100)}%`;
    }

    if (startBtn) {
      startBtn.textContent =
        mode === 'nsdr'
          ? `Start ${restMinutes}-Min NSDR`
          : mode === 'coffee'
            ? `Start Coffee Nap`
            : `Start ${restMinutes}-Min Nap`;
    }

    if (pauseBtn) {
      pauseBtn.textContent = status === 'paused' ? 'Resume' : 'Pause';
    }

    if (muteBtn) {
      muteBtn.textContent = activeSoundSummary();
    }

    if (skipPrepBtn) {
      skipPrepBtn.hidden = !(status === 'running' && snap.phase === 'prep');
    }

    // Guardrail banner
    if (inertiaBanner && inertiaMsg) {
      if (plan.inertiaWarning && status === 'idle') {
        inertiaBanner.hidden = false;
        inertiaMsg.textContent = plan.inertiaWarning;
      } else {
        inertiaBanner.hidden = true;
      }
    }

    if (lateNotice) {
      lateNotice.hidden = !(mode !== 'nsdr' && isLateAfternoon() && status === 'idle');
    }

    if (mode === 'nsdr') {
      nsdrPlayer.updateProgress(snap.progress, status === 'running');
      renderTranscript();
    }

    renderTimeline();
  }

  function startSession(): void {
    audio.stopWakeAlarm();
    wakeRampStarted = false;
    status = 'running';
    elapsedSeconds = 0;
    targetEndMs = Date.now() + plan.totalSeconds * 1000;
    pausedRemainingMs = plan.totalSeconds * 1000;

    void audio.startAmbient(volumes);
    void wakeLock.acquire();
    updateMediaSession(
      mode === 'nsdr' ? `${restMinutes}-Min Guided NSDR` : `${restMinutes}-Min Power Nap`,
      activeSoundSummary(),
      'playing',
      {
        onPlay: () => resumeSession(),
        onPause: () => pauseSession(),
        onStop: () => resetSession(),
      }
    );

    if (mode === 'nsdr') {
      nsdrPlayer.reset();
      nsdrPlayer.updateProgress(0, true);
    }

    startTickLoop();
    renderAll();
  }

  function pauseSession(): void {
    if (status !== 'running') return;
    pausedRemainingMs = Math.max(0, targetEndMs - Date.now());
    elapsedSeconds = Math.max(0, plan.totalSeconds - pausedRemainingMs / 1000);
    status = 'paused';
    stopTickLoop();
    audio.pauseAmbient();
    nsdrPlayer.cancelSpeech();
    updateMediaSession(
      mode === 'nsdr' ? `${restMinutes}-Min Guided NSDR` : `${restMinutes}-Min Power Nap`,
      'Paused',
      'paused'
    );
    renderAll();
  }

  function resumeSession(): void {
    if (status !== 'paused') return;
    status = 'running';
    targetEndMs = Date.now() + pausedRemainingMs;
    audio.resumeAmbient();
    void wakeLock.acquire();
    updateMediaSession(
      mode === 'nsdr' ? `${restMinutes}-Min Guided NSDR` : `${restMinutes}-Min Power Nap`,
      activeSoundSummary(),
      'playing'
    );
    startTickLoop();
    renderAll();
  }

  function resetSession(): void {
    status = 'idle';
    stopTickLoop();
    audio.stopWakeAlarm();
    audio.pauseAmbient();
    nsdrPlayer.reset();
    void wakeLock.release();
    clearMediaSession();
    closeCurtain();
    wakeRampStarted = false;
    elapsedSeconds = 0;
    pausedRemainingMs = plan.totalSeconds * 1000;
    renderAll();
  }

  function completeSession(): void {
    status = 'completed';
    elapsedSeconds = plan.totalSeconds;
    stopTickLoop();
    nsdrPlayer.cancelSpeech();
    void audio.startWakeRamp(wakeTone, wakeVolume, 20);
    closeCurtain();
    renderAll();
  }

  function startTickLoop(): void {
    stopTickLoop();
    tickTimerId = window.setInterval(() => {
      if (status !== 'running') return;
      const remainingMs = Math.max(0, targetEndMs - Date.now());
      elapsedSeconds = Math.max(0, plan.totalSeconds - remainingMs / 1000);
      const snap = getPhaseSnapshot(plan, elapsedSeconds);

      if (snap.phase === 'wake' && !wakeRampStarted && plan.mode !== 'nsdr') {
        wakeRampStarted = true;
        void audio.startWakeRamp(wakeTone, wakeVolume, plan.wakeRampSeconds);
      }

      if (remainingMs <= 0) {
        completeSession();
        return;
      }
      renderAll();
    }, 250);
  }

  function stopTickLoop(): void {
    if (tickTimerId !== null) {
      window.clearInterval(tickTimerId);
      tickTimerId = null;
    }
  }

  function openCurtain(): void {
    if (!curtain) return;
    curtain.hidden = false;
    curtainExit?.focus();
  }

  function closeCurtain(): void {
    if (!curtain) return;
    curtain.hidden = true;
  }

  function openDrawer(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.hidden = false;
      const firstFocus = el.querySelector<HTMLElement>('button, input, select');
      firstFocus?.focus();
    }
  }

  function closeAllDrawers(): void {
    document.querySelectorAll<HTMLElement>('.drawer-backdrop').forEach((d) => {
      d.hidden = true;
    });
  }

  // Event wiring
  root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (status !== 'idle') return;
      const next = btn.dataset.mode as SessionMode;
      mode = next;
      if (next === 'coffee') {
        restMinutes = 20;
        includeCoffeePrep = true;
        if (coffeePrepCheck) coffeePrepCheck.checked = true;
      } else if (next === 'nsdr') {
        const prot = NSDR_PROTOCOLS.find((p) => p.id === nsdrId) ?? NSDR_PROTOCOLS[1];
        restMinutes = prot.minutes;
        nsdrPlayer.setProtocol(prot.id);
      } else {
        includeCoffeePrep = false;
        if (![10, 15, 20, 26, 90].includes(restMinutes)) {
          restMinutes = 20;
        }
      }
      rebuildPlan();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-preset-min]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (status !== 'idle') return;
      restMinutes = Number(btn.dataset.presetMin);
      rebuildPlan();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-nsdr-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (status !== 'idle') return;
      const id = btn.dataset.nsdrId as NsdrProtocolSpec['id'];
      const prot = nsdrPlayer.setProtocol(id);
      nsdrId = prot.id;
      restMinutes = prot.minutes;
      rebuildPlan();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-sound-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.soundPreset as SoundChannelId | 'off';
      for (const ch of SOUND_CHANNELS) {
        volumes[ch.id] = target !== 'off' && ch.id === target ? 0.5 : 0;
      }
      audio.setMuted(false);
      if (status === 'running') {
        void audio.startAmbient(volumes);
      } else {
        audio.setVolumes(volumes);
      }
      persistPrefs();
      renderAll();
    });
  });

  root.querySelector('[data-open-mix]')?.addEventListener('click', () => openDrawer('mix-drawer'));
  root.querySelector('[data-open-custom]')?.addEventListener('click', () => openDrawer('custom-drawer'));
  bufferBtn?.addEventListener('click', () => openDrawer('buffer-drawer'));

  document.querySelectorAll<HTMLButtonElement>('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', closeAllDrawers);
  });

  document.querySelectorAll<HTMLElement>('.drawer-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeAllDrawers();
    });
  });

  // Mix sliders
  SOUND_CHANNELS.forEach((ch) => {
    const slider = document.querySelector<HTMLInputElement>(`[data-slider="${ch.id}"]`);
    slider?.addEventListener('input', () => {
      const val = Number(slider.value) / 100;
      volumes[ch.id] = val;
      audio.setMuted(false);
      if (status === 'running') {
        void audio.ensureReady().then(() => audio.setChannelVolume(ch.id, val));
      } else {
        audio.setChannelVolume(ch.id, val);
      }
      persistPrefs();
      renderAll();
    });
  });

  // Wake tone select & preview
  const wakeToneSelect = document.getElementById('wake-tone-select') as HTMLSelectElement | null;
  if (wakeToneSelect) {
    wakeToneSelect.value = wakeTone;
    wakeToneSelect.addEventListener('change', () => {
      wakeTone = wakeToneSelect.value as WakeToneId;
      persistPrefs();
    });
  }

  document.getElementById('preview-wake-btn')?.addEventListener('click', () => {
    void audio.previewWakeTone(wakeTone, wakeVolume);
  });

  // Buffer drawer options
  document.querySelectorAll<HTMLButtonElement>('[data-buffer-min]').forEach((btn) => {
    btn.addEventListener('click', () => {
      bufferMinutes = Number(btn.dataset.bufferMin);
      closeAllDrawers();
      rebuildPlan();
    });
  });

  // Custom duration drawer
  const customInput = document.getElementById('custom-minutes-input') as HTMLInputElement | null;
  document.getElementById('apply-custom-btn')?.addEventListener('click', () => {
    if (customInput) {
      const val = Math.max(5, Math.min(120, Number(customInput.value) || 20));
      restMinutes = Math.round(val);
      closeAllDrawers();
      rebuildPlan();
    }
  });

  // Guardrail quick switches
  root.querySelector('[data-switch-26]')?.addEventListener('click', () => {
    restMinutes = 26;
    rebuildPlan();
  });
  root.querySelector('[data-switch-90]')?.addEventListener('click', () => {
    restMinutes = 90;
    rebuildPlan();
  });

  coffeePrepCheck?.addEventListener('change', () => {
    includeCoffeePrep = coffeePrepCheck.checked;
    rebuildPlan();
  });

  skipPrepBtn?.addEventListener('click', () => {
    if (status !== 'running') return;
    targetEndMs -= plan.prepSeconds * 1000;
    includeCoffeePrep = false;
    plan = calculateSessionPlan({
      mode,
      restMinutes,
      bufferMinutes,
      includeCoffeePrep: false,
    });
    renderAll();
  });

  if (voiceToggle) {
    voiceToggle.checked = voiceGuidance;
    voiceToggle.addEventListener('change', () => {
      voiceGuidance = voiceToggle.checked;
      nsdrPlayer.setVoiceEnabled(voiceGuidance);
      persistPrefs();
    });
  }

  startBtn?.addEventListener('click', startSession);
  pauseBtn?.addEventListener('click', () => {
    if (status === 'running') pauseSession();
    else if (status === 'paused') resumeSession();
  });
  endBtn?.addEventListener('click', resetSession);
  restartBtn?.addEventListener('click', resetSession);
  snoozeBtn?.addEventListener('click', () => {
    audio.stopWakeAlarm();
    restMinutes = 5;
    bufferMinutes = 0;
    includeCoffeePrep = false;
    plan = calculateSessionPlan({ mode: 'nap', restMinutes: 5, bufferMinutes: 0 });
    startSession();
  });

  muteBtn?.addEventListener('click', () => {
    audio.setMuted(!audio.isMuted());
    renderAll();
  });

  dimBtn?.addEventListener('click', openCurtain);
  curtain?.addEventListener('click', closeCurtain);
  curtainExit?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeCurtain();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (ev) => {
    const tag = (ev.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    if (ev.key === 'Escape') {
      closeCurtain();
      closeAllDrawers();
    } else if (ev.code === 'Space') {
      ev.preventDefault();
      if (status === 'idle') startSession();
      else if (status === 'running') pauseSession();
      else if (status === 'paused') resumeSession();
    } else if (ev.key.toLowerCase() === 'm') {
      audio.setMuted(!audio.isMuted());
      renderAll();
    } else if (ev.key.toLowerCase() === 'd' && (status === 'running' || status === 'paused')) {
      if (curtain?.hidden) openCurtain();
      else closeCurtain();
    }
  });

  // Initial render
  renderAll();
}
