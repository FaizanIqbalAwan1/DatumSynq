import { test as base } from '@playwright/test';
import { AccessCodePage } from '../pages/access-code.page';
import { AdminLoginPage } from '../pages/admin/login.page';
import { AdminMfaPage } from '../pages/admin/mfa.page';
import { AppShellPage } from '../pages/app-shell.page';
import { LoginPage } from '../pages/login.page';
import { BillingPage } from '../pages/user/billing.page';
import { FinancePage } from '../pages/user/finance.page';
import { NilDealPage } from '../pages/user/nil-deal.page';
import { RightsPage } from '../pages/user/rights.page';
import { SectionPage } from '../pages/user/section.page';

type AppPages = {
  accessCodePage: AccessCodePage;
  loginPage: LoginPage;
  appShell: AppShellPage;
  section: SectionPage;
  nilDeal: NilDealPage;
  rights: RightsPage;
  finance: FinancePage;
  billing: BillingPage;
  adminLogin: AdminLoginPage;
  adminMfa: AdminMfaPage;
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
  section: async ({ page }, use) => {
    await use(new SectionPage(page));
  },
  nilDeal: async ({ page }, use) => {
    await use(new NilDealPage(page));
  },
  rights: async ({ page }, use) => {
    await use(new RightsPage(page));
  },
  finance: async ({ page }, use) => {
    await use(new FinancePage(page));
  },
  billing: async ({ page }, use) => {
    await use(new BillingPage(page));
  },
  adminLogin: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
  adminMfa: async ({ page }, use) => {
    await use(new AdminMfaPage(page));
  },
});

export { expect } from '@playwright/test';
