import { describe, expect, it } from 'vitest';
import {
  assessInertiaRisk,
  calculateSessionPlan,
  computeNapWindows,
  formatDuration,
  getPhaseSnapshot,
} from '../../src/engine/timer-machine';

describe('timer-machine', () => {
  it('calculates a standard 20-minute nap plan with buffer', () => {
    const plan = calculateSessionPlan({
      mode: 'nap',
      restMinutes: 20,
      bufferMinutes: 5,
    });
    expect(plan.bufferSeconds).toBe(300);
    expect(plan.restSeconds).toBe(1200);
    expect(plan.totalSeconds).toBe(1500);
    expect(plan.inertiaRisk).toBe('low');
    expect(plan.inertiaWarning).toBeNull();
  });

  it('includes 2-minute caffeine prep for coffee nap mode', () => {
    const plan = calculateSessionPlan({
      mode: 'coffee',
      restMinutes: 20,
      bufferMinutes: 0,
      includeCoffeePrep: true,
    });
    expect(plan.prepSeconds).toBe(120);
    expect(plan.totalSeconds).toBe(1320);
    expect(getPhaseSnapshot(plan, 30).phase).toBe('prep');
    expect(getPhaseSnapshot(plan, 200).phase).toBe('rest');
    expect(getPhaseSnapshot(plan, 1300).phase).toBe('wake');
  });

  it('flags sleep inertia danger zone (32–70 minutes) for naps but not NSDR', () => {
    const danger = assessInertiaRisk('nap', 45);
    expect(danger.level).toBe('high');
    expect(danger.warning).toContain('32–70 minute');

    const nsdr = assessInertiaRisk('nsdr', 45);
    expect(nsdr.level).toBe('none');
    expect(nsdr.warning).toBeNull();
  });

  it('formats durations cleanly including hours for 90-minute cycles', () => {
    expect(formatDuration(1200)).toBe('20:00');
    expect(formatDuration(5400)).toBe('1:30:00');
    expect(formatDuration(0)).toBe('00:00');
  });

  it('computes nap calculator windows incorporating latency offset', () => {
    const base = new Date('2026-11-28T13:00:00').getTime();
    const windows = computeNapWindows(base, 10);
    expect(windows).toHaveLength(4);
    expect(windows[1].minutes).toBe(20);
    expect(windows[1].wakeTimestampMs).toBe(base + 30 * 60_000);
  });
});
