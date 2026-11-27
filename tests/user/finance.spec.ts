import { signedInTest as test } from '../../src/fixtures/signed-in';

const payoutSections = ['Earnings', 'Amounts owed', 'Payment setup', 'Agreements'] as const;

test.describe('Payouts and billing', () => {
  for (const name of payoutSections) {
    test(`shows ${name}`, async ({ finance }) => {
      await finance.open();
      await finance.openSection(name);
    });
  }

  test('shows the current plan and the plan catalog', async ({ billing }) => {
    await billing.open();
    await billing.expectPlans();
  });
});
