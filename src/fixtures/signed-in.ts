import { type Page } from '@playwright/test';
import { credentials, env } from '../config/env';
import { waitOutRateLimit } from '../support/rate-limit';
import { AppShellPage } from '../pages/app-shell.page';
import { AccessCodePage } from '../pages/access-code.page';
import { LoginPage } from '../pages/login.page';
import { test as pages } from './test';

/**
 * One signed-in browser for every test in the run.
 * A new worker signs in again, because staging does not keep a copied session alive.
 */
export const signedInTest = pages.extend<{}, { signedInPage: Page }>({
  signedInPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: env.userBaseURL });
      const page = await context.newPage();
      const { accessCode, email, password } = credentials();
      const access = new AccessCodePage(page);
      const login = new LoginPage(page);
      const shell = new AppShellPage(page);

      await access.open();
      await access.unlock(accessCode);
      await login.signIn({ email, password });
      await waitOutRateLimit(page);
      await shell.expectSignedIn();

      await use(page);
      await context.close();
    },
    { scope: 'worker' },
  ],
  page: async ({ signedInPage }, use) => {
    await use(signedInPage);
  },
});

export { expect } from '@playwright/test';
