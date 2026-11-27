import { adminAreas } from '../../src/config/areas';
import { adminCredentials, env, hasAdminAccount } from '../../src/config/env';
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

  test('enters the console when a current authenticator code is set', async ({
    accessCodePage,
    adminLogin,
    adminMfa,
    section,
  }) => {
    test.skip(!env.adminTotp, 'Set ADMIN_TOTP to the current 6-digit authenticator code.');
    const { accessCode, email, password } = adminCredentials();
    await accessCodePage.open();
    await accessCodePage.unlock(accessCode);
    await adminLogin.signIn(email, password);
    await adminMfa.submitCode(env.adminTotp);

    for (const area of adminAreas) {
      await section.expectPath(area.path);
    }
  });
});
