import { expect, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** New NIL deal wizard at /nil-deals/new. */
export class NilDealPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openCreate(): Promise<void> {
    await this.goto('/nil-deals/new');
    await expect(this.page.getByRole('heading', { name: 'Create NIL Deal' })).toBeVisible();
  }

  async expectTermsStep(): Promise<void> {
    await expect(this.page.getByText('Step 1: Deal Type & Terms')).toBeVisible();
    for (const step of ['Terms & Info', 'Likeness', 'Parties', 'Contract File', 'Review & Sign']) {
      await expect(this.page.getByText(step, { exact: true })).toBeVisible();
    }
    await expect(this.page.getByText(/Deal Type/).first()).toBeVisible();
    await expect(this.page.getByText(/Brand \/ Counterparty Name/).first()).toBeVisible();
  }
}
