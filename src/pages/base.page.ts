import { expect, type Locator, type Page } from '@playwright/test';
import { waitOutRateLimit } from '../support/rate-limit';

/**
 * Shared page behaviour. Feature pages extend this and expose
 * the actions a test should call, not raw locators.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await waitOutRateLimit(this.page);
  }

  protected async fill(locator: Locator, value: string): Promise<void> {
    await locator.click();
    await locator.fill(value);
  }

  protected async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }
}
