import { expect, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

const assetTypes = [
  'Personal identity rights (NIL)',
  'Intellectual property',
  'Trademark',
  'Digital content',
  'Patent',
  'Domain name',
  'AI training data license',
];

/** Register-asset wizard at /rights/registry/new. */
export class RightsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openRegister(): Promise<void> {
    await this.goto('/rights/registry/new');
    await expect(this.page.getByRole('heading', { name: 'Register an asset' })).toBeVisible();
  }

  async expectTypeChoices(): Promise<void> {
    await expect(this.page.getByText('Choose an asset type')).toBeVisible();
    for (const type of assetTypes) {
      await expect(this.page.getByText(type, { exact: true })).toBeVisible();
    }
    await expect(this.page.getByRole('button', { name: 'Continue' })).toBeVisible();
  }
}
