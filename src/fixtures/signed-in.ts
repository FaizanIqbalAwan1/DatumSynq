import { type BrowserContext, type Page } from '@playwright/test';
import { credentials, env, hasAccount } from '../config/env';
import { waitOutRateLimit } from '../support/rate-limit';
import { AppShellPage } from '../pages/app-shell.page';
import { AccessCodePage } from '../pages/access-code.page';
import { LoginPage } from '../pages/login.page';
import { test as pages } from './test';

/**
 * One sign-in for the selected user tests in this run.
 * Each test then opens its own page, so it does not continue where another test left off.
 */
export const signedInTest = pages.extend<{ page: Page }, { signedInContext: BrowserContext }>({
  signedInContext: [
    async ({ browser }, use) => {
      pages.skip(!hasAccount(), 'Set USER_EMAIL and USER_PASSWORD in .env to run signed-in tests.');

      const context = await browser.newContext({ baseURL: env.userBaseURL });
      const page = await context.newPage();
      const { accessCode, email, password } = credentials();
      const access = new AccessCodePage(page);

      await access.open();
      await access.unlock(accessCode);
      await new LoginPage(page).signIn({ email, password });
      await waitOutRateLimit(page);
      await new AppShellPage(page).expectSignedIn();
      await page.close();

      await use(context);
      await context.close();
    },
    { scope: 'worker' },
  ],
  page: async ({ signedInContext }, use) => {
    const page = await signedInContext.newPage();
    await use(page);
    await page.close();
  },
});

export { expect } from '@playwright/test';
