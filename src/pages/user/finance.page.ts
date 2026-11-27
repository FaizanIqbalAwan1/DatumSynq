import { expect, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** Payments, statements and payout setup. */
export class FinancePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/finance');
    await expect(this.page.getByRole('heading', { name: 'Payments & earnings' })).toBeVisible();
    await expect(this.page.getByText(/Stripe test mode/i)).toBeVisible();
  }

  async openSection(name: 'Earnings' | 'Amounts owed' | 'Payment setup' | 'Agreements'): Promise<void> {
    const tab = this.page
      .getByRole('link', { name, exact: true })
      .or(this.page.getByRole('tab', { name, exact: true }))
      .or(this.page.getByRole('button', { name, exact: true }));
    await tab.first().click();
    await expect(this.page).toHaveURL(/\/finance/);
  }
}
