import { expect, type Page } from '@playwright/test';
import { BasePage } from '../base.page';

/** Any signed-in screen identified by its path and heading. */
export class SectionPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(path: string, heading: string): Promise<void> {
    await this.goto(path);
    await this.expectOn(path);
    await expect(this.page.getByRole('heading', { name: heading, exact: true }).first()).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'User menu' })).toBeVisible();
  }

  /** Used for the admin console, whose headings are confirmed after the authenticator step. */
  async expectPath(path: string): Promise<void> {
    await this.goto(path);
    await this.expectOn(path);
  }

  private async expectOn(path: string): Promise<void> {
    const pattern = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(this.page).toHaveURL(new RegExp(`${pattern}(?:\\?|$)`));
    await expect(this.page.getByText('Page not found')).toHaveCount(0);
  }
}
