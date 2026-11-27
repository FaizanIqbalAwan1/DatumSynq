import { expect, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** Subscription plans and invoices for the signed-in workspace. */
export class BillingPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/billing');
    await expect(this.page.getByRole('heading', { name: 'Billing & your plan' })).toBeVisible();
  }

  async expectPlans(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Find your next plan' })).toBeVisible();
    await expect(this.page.getByText('Creator', { exact: true }).first()).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Invoices', exact: true })).toBeVisible();
  }
}
