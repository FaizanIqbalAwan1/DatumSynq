import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Staging gate shown before any app route, including sign-in. */
export class AccessCodePage extends BasePage {
  readonly heading: Locator;
  readonly codeInput: Locator;
  readonly continueButton: Locator;
  readonly invalidCodeMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Enter access code' });
    this.codeInput = page.locator('#access-code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.invalidCodeMessage = page.getByText(
      'That code is not right. Check it and try again.',
    );
  }

  async open(): Promise<void> {
    await this.goto('/access?next=%2Flogin');
    await this.expectForm();
  }

  async expectForm(): Promise<void> {
    await this.expectVisible(this.heading);
    await this.expectVisible(this.codeInput);
    await this.expectVisible(this.continueButton);
  }

  async submit(code: string): Promise<void> {
    await this.fill(this.codeInput, code);
    await this.continueButton.click();
  }

  /** Pass the gate and land on the page the app was asked to open. */
  async unlock(code: string): Promise<void> {
    await this.submit(code);
    await expect(this.page).not.toHaveURL(/\/access(?:\?|$)/, { timeout: 20_000 });
  }

  async expectInvalidCode(): Promise<void> {
    await expect(this.page).toHaveURL(/error=invalid/);
    await this.expectVisible(this.invalidCodeMessage);
    await this.expectVisible(this.heading);
  }

  async expectRequired(): Promise<void> {
    await expect(this.codeInput).toHaveJSProperty('validity.valueMissing', true);
    await expect(this.page).toHaveURL(/\/access/);
  }
}
