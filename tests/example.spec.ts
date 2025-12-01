import { test } from '@applitools/eyes-playwright/fixture';

test('my test', async ({ page, eyes, baseURL }) => {
  await page.goto('/');
  await eyes.check()
});
