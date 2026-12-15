import { RateLimiter, type LimiterOptions } from './limiter';

export type Handler = (request: Request) => Promise<Response>;

/** Answers 429, with Retry-After, once a client has used up its burst. */
export function rateLimit(handler: Handler, options: LimiterOptions = { rate: 5, burst: 20 }): Handler {
  const limiters = new Map<string, RateLimiter>();
  return async (request) => {
    const client = request.headers.get('x-forwarded-for') ?? 'local';
    let limiter = limiters.get(client);
    if (limiter === undefined) {
      limiter = new RateLimiter(options);
      limiters.set(client, limiter);
    }
    if (!limiter.take()) {
      const seconds = Math.ceil(limiter.waitTime() / 1000);
      return new Response('Too many requests', { status: 429, headers: { 'Retry-After': String(seconds) } });
    }
    return handler(request);
  };
}
