import { signedInTest as test } from '../../src/fixtures/signed-in';

test.describe('Rights registry', () => {
  test('offers every asset type before the details step', async ({ rights }) => {
    await rights.openRegister();
    await rights.expectTypeChoices();
  });
});
