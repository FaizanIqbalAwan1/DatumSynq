import { type BrowserContext, type Page } from '@playwright/test';
import { adminCredentials, env } from '../config/env';
import { waitOutRateLimit } from '../support/rate-limit';
import { AccessCodePage } from '../pages/access-code.page';
import { AdminLoginPage } from '../pages/admin/login.page';
import { AdminMfaPage } from '../pages/admin/mfa.page';
import { test as pages } from './test';

/**
 * One admin sign-in for the selected console tests in this run.
 * Each test opens its own page in that session.
 */
export const adminSessionTest = pages.extend<{ page: Page }, { adminContext: BrowserContext }>({
  adminContext: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: env.adminBaseURL });
      const page = await context.newPage();
      const { accessCode, email, password } = adminCredentials();
      const access = new AccessCodePage(page);

      await access.open();
      await access.unlock(accessCode);
      await new AdminLoginPage(page).signIn(email, password);
      await waitOutRateLimit(page);
      await new AdminMfaPage(page).submitCode(env.adminTotp);
      await page.close();

      await use(context);
      await context.close();
    },
    { scope: 'worker' },
  ],
  page: async ({ adminContext }, use) => {
    const page = await adminContext.newPage();
    await use(page);
    await page.close();
  },
});
