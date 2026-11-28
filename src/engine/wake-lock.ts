export type WakeLockStatus = 'inactive' | 'active' | 'unsupported' | 'blocked';

export class WakeLockController {
  private sentinel: WakeLockSentinel | null = null;
  private shouldHold = false;
  private onChange?: (status: WakeLockStatus) => void;

  constructor(onChange?: (status: WakeLockStatus) => void) {
    this.onChange = onChange;
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibility);
    }
  }

  public isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  }

  public async acquire(): Promise<WakeLockStatus> {
    this.shouldHold = true;
    if (!this.isSupported()) {
      this.onChange?.('unsupported');
      return 'unsupported';
    }
    try {
      if (this.sentinel && !this.sentinel.released) {
        this.onChange?.('active');
        return 'active';
      }
      this.sentinel = await navigator.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => {
        if (!this.shouldHold) {
          this.onChange?.('inactive');
        }
      });
      this.onChange?.('active');
      return 'active';
    } catch {
      this.onChange?.('blocked');
      return 'blocked';
    }
  }

  public async release(): Promise<void> {
    this.shouldHold = false;
    if (this.sentinel && !this.sentinel.released) {
      try {
        await this.sentinel.release();
      } catch {
        // Ignore already-released sentinel errors
      }
    }
    this.sentinel = null;
    this.onChange?.(this.isSupported() ? 'inactive' : 'unsupported');
  }

  public destroy(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibility);
    }
    void this.release();
  }

  private handleVisibility = (): void => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible' && this.shouldHold) {
      void this.acquire();
    }
  };
}
