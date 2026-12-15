import { expect, it } from 'vitest';
import { rateLimit } from './middleware';

it('answers 429 with Retry-After past the burst', async () => {
  const handler = rateLimit(async () => new Response('ok'), { rate: 1, burst: 1 });
  const request = new Request('http://localhost/');
  expect((await handler(request)).status).toBe(200);
  const refused = await handler(request);
  expect(refused.status).toBe(429);
  expect(Object.fromEntries(refused.headers)).toMatchSnapshot();
});
