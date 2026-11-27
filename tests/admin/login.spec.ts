import { adminAreas } from '../../src/config/areas';
import { adminCredentials, env, hasAdminAccount } from '../../src/config/env';
import { adminSessionTest } from '../../src/fixtures/admin-session';
import { test } from '../../src/fixtures/test';

test.describe('Admin sign-in', () => {
  test.skip(!hasAdminAccount(), 'Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.');

  test('reaches the authenticator challenge', async ({ accessCodePage, adminLogin, adminMfa }) => {
    const { accessCode, email, password } = adminCredentials();
    await accessCodePage.open();
    await accessCodePage.unlock(accessCode);
    await adminLogin.expectReady();
    await adminLogin.signIn(email, password);
    await adminMfa.expectChallenge();
  });
});

adminSessionTest.describe('Admin console', () => {
  adminSessionTest.skip(
    !hasAdminAccount() || !env.adminTotp,
    'Set ADMIN_EMAIL, ADMIN_PASSWORD, and a current ADMIN_TOTP to open the console.',
  );

  for (const area of adminAreas) {
    adminSessionTest(`${area.brief}: ${area.heading} opens`, async ({ section }) => {
      await section.expectPath(area.path);
    });
  }
});
