import { expect, test } from '@playwright/test';

test('a client past its burst is told when to retry', async ({ request }) => {
  const answers = await Promise.all(Array.from({ length: 25 }, () => request.get('/api/health')));
  const refused = answers.filter((answer) => answer.status() === 429);
  expect(refused.length).toBeGreaterThan(0);
  expect(Number(refused[0]?.headers()['retry-after'])).toBeGreaterThan(0);
});
