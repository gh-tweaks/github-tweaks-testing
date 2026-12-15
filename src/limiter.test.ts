import { describe, expect, it } from 'vitest';
import { RateLimiter } from './limiter';

describe('RateLimiter', () => {
  it('allows a burst, then refuses', () => {
    const limiter = new RateLimiter({ rate: 1, burst: 3, now: () => 0 });
    expect([limiter.take(), limiter.take(), limiter.take(), limiter.take()]).toEqual([true, true, true, false]);
  });

  it('refills at its rate', () => {
    let now = 0;
    const limiter = new RateLimiter({ rate: 2, burst: 1, now: () => now });
    expect(limiter.take()).toBe(true);
    expect(limiter.waitTime()).toBe(500);
    now = 500;
    expect(limiter.take()).toBe(true);
  });

  it('rejects a rate of zero', () => {
    expect(() => new RateLimiter({ rate: 0, burst: 1 })).toThrow(RangeError);
  });
});
