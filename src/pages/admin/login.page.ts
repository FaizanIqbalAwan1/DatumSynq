import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** Platform admin sign-in at manage.staging. */
export class AdminLoginPage extends BasePage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Admin Sign In' });
    this.emailInput = page.getByLabel(/administrator email/i);
    this.passwordInput = page.getByLabel(/^password$/i);
    this.submitButton = page.getByRole('button', { name: 'Sign In as Admin' });
  }

  async open(): Promise<void> {
    await this.goto('/login');
    await this.expectReady();
  }

  async expectReady(): Promise<void> {
    await this.expectVisible(this.heading);
    await this.expectVisible(this.emailInput);
    await this.expectVisible(this.submitButton);
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.submitButton.click();
  }
}
