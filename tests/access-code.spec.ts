import { env } from '../src/config/env';
import { test } from '../src/fixtures/test';

test.describe('Access code gate', () => {
  test.beforeEach(async ({ accessCodePage }) => {
    await accessCodePage.open();
  });

  test('shows the access code form', async ({ accessCodePage }) => {
    await accessCodePage.expectForm();
  });

  test('asks for a code before continuing', async ({ accessCodePage }) => {
    await accessCodePage.submit('');
    await accessCodePage.expectRequired();
  });

  test('rejects a code that is not valid', async ({ accessCodePage }) => {
    await accessCodePage.submit('000000');
    await accessCodePage.expectInvalidCode();
  });

  test('accepts the staging access code and opens sign-in', async ({
    accessCodePage,
    loginPage,
  }) => {
    await accessCodePage.unlock(env.accessCode);
    await loginPage.expectReady();
  });
});
