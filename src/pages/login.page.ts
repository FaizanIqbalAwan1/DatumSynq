import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export type SignInInput = {
  email: string;
  password: string;
};

/** Email and password form at /login. */
export class LoginPage extends BasePage {
  readonly heading: Locator;
  readonly description: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMe: Locator;
  readonly submitButton: Locator;
  readonly recoverLink: Locator;
  readonly signUpLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /welcome back/i });
    this.description = page.getByText('Please sign in to your account below.');
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.rememberMe = page.getByRole('checkbox', { name: 'Keep me logged in' });
    this.submitButton = page.getByRole('button', { name: 'Login to Dashboard' });
    this.recoverLink = page.getByRole('link', { name: 'Recover Password' });
    this.signUpLink = page.getByRole('link', { name: 'Sign up now' });
  }

  async open(): Promise<void> {
    await this.goto('/login');
    await this.expectReady();
  }

  async expectReady(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/);
    await this.expectVisible(this.heading);
    await this.expectVisible(this.description);
    await this.expectVisible(this.emailInput);
    await this.expectVisible(this.passwordInput);
    await this.expectVisible(this.rememberMe);
    await this.expectVisible(this.submitButton);
    await this.expectVisible(this.recoverLink);
    await this.expectVisible(this.signUpLink);
  }

  async signIn({ email, password }: SignInInput): Promise<void> {
    await this.submit(email, password);
    // A click before the page script is ready sends the form as a normal request
    // and leaves the fields in the address. Submit once more from a clean login page.
    if (/[?&]password=/.test(this.page.url())) {
      await this.open();
      await this.submit(email, password);
    }
  }

  private async submit(email: string, password: string): Promise<void> {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.page.waitForLoadState('networkidle');
    await this.submitButton.click();
  }

  async expectFieldError(message: string): Promise<void> {
    await expect(this.page.getByText(message, { exact: true })).toBeVisible();
    await expect(this.page).toHaveURL(/\/login/);
  }

  async expectCredentialsRejected(): Promise<void> {
    await expect(this.page.getByText('Email or password is incorrect')).toBeVisible();
    await expect(this.page).toHaveURL(/\/login/);
  }
}
