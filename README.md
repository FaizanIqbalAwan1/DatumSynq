# DatumSynq staging tests

Playwright tests for the DatumSynq staging user app and admin console. Specs call page methods. Selectors live in `src/pages`.

Sign-in is the same on both apps: the access code `786858`, then email and password. The admin account then asks for an authenticator code.

## What is covered

| Brief | What the tests open |
| --- | --- |
| NIL deals | Deal list and the create wizard (terms, likeness, parties, contract, review) |
| AI monitoring | Video monitoring, likeness protection, and AI fraud checks |
| Rights registry | Asset list and the seven registration types |
| Licences | Marketplace, licence requests, and licences |
| Payouts and royalties | Earnings, amounts owed, payment setup, and agreements. Stripe test mode is checked. |
| Billing | Current plan, plan catalog, and invoices |
| Custom plans | Admin `/billing/custom-plans`, after the authenticator code |
| Sales-assisted flow | Admin `/sales`, after the authenticator code |
| Provenance and ledger | Data provenance, activity and proofs, and the account audit trail |

The user account does not have a second brand party, so the tests do not send, sign, or activate a deal. They also do not start a Stripe checkout. Staging payments are test mode; a card such as `4242 4242 4242 4242` is for a later checkout test.

AI fraud checks currently show **Coming soon**. The test still opens that screen.

The platform admin password reaches **Admin 2FA Challenge**. Set `ADMIN_TOTP` to a current 6-digit authenticator code to continue into custom plans and sales. The shared user account has two-factor authentication turned off. Turning it on changes every later sign-in, so these tests leave it off.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Fill in `USER_EMAIL`, `USER_PASSWORD`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.

## Run

```bash
npm test
npm run test:user
npm run test:admin
npm run report
```

Tests run one at a time so staging does not answer with "Too many attempts". A failure saves a screenshot, a video, and a trace under `test-results/`.

## Layout

```
playwright.config.ts     user app and admin app
src/config/areas.ts      one entry per screen in the test brief
src/fixtures/signed-in.ts  signs in once, then reuses that browser
src/pages/user           screens in the user app
src/pages/admin          admin sign-in and the authenticator step
tests/user               signed-in user journeys
tests/admin              admin sign-in
```
