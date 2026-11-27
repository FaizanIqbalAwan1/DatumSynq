import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** Authenticator step shown after a valid admin password. */
export class AdminMfaPage extends BasePage {
  readonly heading: Locator;
  readonly codeInput: Locator;
  readonly verifyButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Admin 2FA Challenge' });
    this.codeInput = page.getByLabel(/6-digit totp code/i);
    this.verifyButton = page.getByRole('button', { name: 'Verify & Enter Console' });
  }

  async expectChallenge(): Promise<void> {
    await this.expectVisible(this.heading);
    await this.expectVisible(this.codeInput);
    await this.expectVisible(this.verifyButton);
  }

  async submitCode(code: string): Promise<void> {
    await this.fill(this.codeInput, code);
    await this.verifyButton.click();
    await expect(this.page).not.toHaveURL(/\/login/, { timeout: 20_000 });
  }
}
