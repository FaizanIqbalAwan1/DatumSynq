import { signedInTest as test } from '../../src/fixtures/signed-in';

test.describe('Payouts and billing', () => {
  test('shows Stripe test mode and the payout sections', async ({ finance }) => {
    await finance.open();
    for (const name of ['Earnings', 'Amounts owed', 'Payment setup', 'Agreements'] as const) {
      await finance.openSection(name);
    }
  });

  test('shows the current plan and the plan catalog', async ({ billing }) => {
    await billing.open();
    await billing.expectPlans();
  });
});
