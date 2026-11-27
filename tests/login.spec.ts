import { credentials, hasAccount } from '../src/config/env';
import { test } from '../src/fixtures/test';

test.describe('Sign in', () => {
  test.describe.configure({ mode: 'serial' });

  test.skip(!hasAccount(), 'Set USER_EMAIL and USER_PASSWORD in .env to run sign-in.');

  test.beforeEach(async ({ accessCodePage, loginPage }) => {
    const { accessCode } = credentials();
    await accessCodePage.open();
    await accessCodePage.unlock(accessCode);
    await loginPage.expectReady();
  });

  test('shows the sign-in form after the access code', async ({ loginPage }) => {
    await loginPage.expectReady();
  });

  test('signs in and opens the app', async ({ loginPage, appShell }) => {
    const { email, password } = credentials();
    await loginPage.signIn({ email, password });
    await appShell.expectSignedIn();
  });

  test('rejects an unknown password', async ({ loginPage }) => {
    const { email } = credentials();
    await loginPage.signIn({ email, password: 'not-the-password' });
    await loginPage.expectCredentialsRejected();
  });

  test('requires an email address', async ({ loginPage }) => {
    const { password } = credentials();
    await loginPage.signIn({ email: '', password });
    await loginPage.expectFieldError('Enter your email address.');
  });

  test('requires a password', async ({ loginPage }) => {
    const { email } = credentials();
    await loginPage.signIn({ email, password: '' });
    await loginPage.expectFieldError('Enter your password.');
  });

  test('rejects an email that is not valid', async ({ loginPage }) => {
    await loginPage.signIn({ email: 'not-an-email', password: 'anything' });
    await loginPage.expectFieldError('Enter a valid email address.');
  });
});
