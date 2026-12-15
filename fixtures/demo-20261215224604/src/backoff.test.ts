import { expect, it } from 'vitest';
import { backoff } from './backoff';

it('never waits longer than 30 seconds', () => {
  for (let attempt = 0; attempt < 40; attempt += 1) expect(backoff(attempt)).toBeLessThanOrEqual(30_000);
});
