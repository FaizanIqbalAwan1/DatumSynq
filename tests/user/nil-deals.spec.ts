import { signedInTest as test } from '../../src/fixtures/signed-in';

test.describe('NIL deals', () => {
  test('opens the create-deal wizard on terms', async ({ nilDeal }) => {
    await nilDeal.openCreate();
    await nilDeal.expectTermsStep();
  });
});
