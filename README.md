# DatumSynq UI tests

Playwright tests for the DatumSynq staging app. This slice covers how a person signs in:

1. Enter the staging access code (`786858`).
2. Sign in with email and password on **Welcome back**.
3. Land in the signed-in app (this account opens **Passport**, with the main menu and user menu).

Specs call page methods such as `loginPage.signIn(...)`. Selectors stay in `src/pages`, so a label change is updated in one class.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Put the account in `.env`:

| Variable | What it is |
| --- | --- |
| `BASE_URL` | App URL. Defaults to `https://app.staging.datumsynq.dev`. |
| `ACCESS_CODE` | Staging gate. Defaults to `786858`. |
| `USER_EMAIL` | Account email. |
| `USER_PASSWORD` | Account password. |

`.env` is gitignored.

## Run

```bash
npm test
```

Access-code checks run on their own. Sign-in checks run when `.env` has an email and password. They run one after another so a wrong-password check cannot trip a lockout.

```bash
npm run test:access
npm run test:login
npm run report
```

A failure saves a screenshot, a video, and a trace under `test-results/`.

## Layout

```
playwright.config.ts     browser, timeouts, reporters
src/config/env.ts        reads .env
src/fixtures/test.ts     builds page objects for each test
src/pages/               one class per screen
tests/                   specs
```

Add the next flow by creating a page class, registering it in `src/fixtures/test.ts`, and writing a spec that only calls page methods.
