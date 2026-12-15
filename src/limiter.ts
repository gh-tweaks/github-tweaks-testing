export interface LimiterOptions {
  /** Tokens added per second. */
  readonly rate: number;
  /** Most tokens the bucket holds: the largest burst allowed. */
  readonly burst: number;
  readonly now?: () => number;
}

/** A token bucket: take() spends a token if one is left; tokens refill at rate per second, up to burst. */
export class RateLimiter {
  private tokens: number;
  private last: number;
  private readonly now: () => number;

  constructor(private readonly options: LimiterOptions) {
    if (options.rate <= 0) throw new RangeError('rate must be positive');
    if (options.burst < 1) throw new RangeError('burst must be at least 1');
    this.now = options.now ?? Date.now;
    this.tokens = options.burst;
    this.last = this.now();
  }

  take(cost = 1): boolean {
    this.refill();
    if (this.tokens < cost) return false;
    this.tokens -= cost;
    return true;
  }

  /** Milliseconds until cost tokens are available. */
  waitTime(cost = 1): number {
    this.refill();
    const missing = cost - this.tokens;
    return missing <= 0 ? 0 : Math.ceil((missing / this.options.rate) * 1000);
  }

  private refill(): void {
    const now = this.now();
    this.tokens = Math.min(this.options.burst, this.tokens + ((now - this.last) / 1000) * this.options.rate);
    this.last = now;
  }
}
