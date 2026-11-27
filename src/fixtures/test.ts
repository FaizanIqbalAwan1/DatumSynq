import { test as base } from '@playwright/test';
import { AccessCodePage } from '../pages/access-code.page';
import { AppShellPage } from '../pages/app-shell.page';
import { LoginPage } from '../pages/login.page';

type AppPages = {
  accessCodePage: AccessCodePage;
  loginPage: LoginPage;
  appShell: AppShellPage;
};

export const test = base.extend<AppPages>({
  accessCodePage: async ({ page }, use) => {
    await use(new AccessCodePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  appShell: async ({ page }, use) => {
    await use(new AppShellPage(page));
  },
});

export { expect } from '@playwright/test';
