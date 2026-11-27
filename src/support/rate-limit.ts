import { type Page } from '@playwright/test';

/** Staging shows this instead of the page when requests arrive too quickly. */
export async function waitOutRateLimit(page: Page): Promise<void> {
  const limited = page.getByText('Too many attempts. Try again in 1 minute.');
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const visible = await limited
      .waitFor({ state: 'visible', timeout: 1_500 })
      .then(() => true)
      .catch(() => false);
    if (!visible) return;

    await page.waitForTimeout(65_000);
    const retry = page.getByRole('button', { name: 'Try again' });
    if (await retry.isVisible().catch(() => false)) {
      await retry.click();
    } else {
      await page.reload({ waitUntil: 'domcontentloaded' });
    }
  }
}
