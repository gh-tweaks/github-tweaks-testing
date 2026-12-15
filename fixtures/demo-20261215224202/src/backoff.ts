const MAX_DELAY_MS = 30_000;

/** Exponential backoff with full jitter, capped at 30 seconds. */
export function backoff(attempt: number, base = 250): number {
  const ceiling = Math.min(MAX_DELAY_MS, base * 2 ** attempt);
  return Math.round(Math.random() * ceiling);
}
