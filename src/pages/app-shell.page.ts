import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Signed-in chrome. This account is sent to Passport after login,
 * with the main navigation and user menu available.
 */
export class AppShellPage extends BasePage {
  readonly userMenu: Locator;
  readonly mainNav: Locator;

  constructor(page: Page) {
    super(page);
    this.userMenu = page.getByRole('button', { name: 'User menu' });
    this.mainNav = page.getByRole('navigation', { name: 'Main' });
  }

  async expectSignedIn(): Promise<void> {
    await expect(this.page).not.toHaveURL(/\/(login|access)(\?|$)/, { timeout: 30_000 });
    await expect(this.page).toHaveURL(/\/(passport|dashboard)/);
    await this.expectVisible(this.userMenu);
    await this.expectVisible(this.mainNav);
    await this.expectVisible(this.page.getByRole('link', { name: 'Passport' }));
  }
}
