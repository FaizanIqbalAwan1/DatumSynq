DatumSynq – Staging Automation Testing Framework

Playwright | TypeScript | Chromium | Page Object Model (POM)

Automated testing framework for validating the DatumSynq web application and its administration console in the staging environment.

Project clarification: DatumSynq is the application under test. This repository contains its Playwright automation testing framework, not the DatumSynq product itself. The current framework uses scripted browser automation, not AI-powered autonomous testing.
1. Project Overview

DatumSynq Staging Automation is a Playwright-based testing framework designed to validate the accessibility, navigation, authentication, and expected interface content of the DatumSynq staging applications.

The framework opens the live staging websites in Chromium and executes predefined test scenarios against the application.

It follows the Page Object Model (POM), separating test scenarios from page selectors, browser interactions, configuration, and reusable fixtures.

Applications Under Test
Application	Default URL	Authentication
User Application	https://app.staging.datumsynq.dev	User email and password
Admin Console	https://manage.staging.datumsynq.dev	Admin email, password, and authenticator code

Both applications use the same staging access-code gate.

Technology Stack
Playwright – Browser automation and testing.
TypeScript – Test implementation and type safety.
Chromium – Browser execution.
Node.js – Runtime environment.
Page Object Model (POM) – Maintainable test architecture.
GitHub – Source control and collaboration.
GitHub Actions – Potential CI/CD integration.
2. AI-Related Application Functionality

DatumSynq includes several application areas related to AI-powered capabilities. These are features of the application being tested, not AI components used to execute the current automation scripts.

The current automation suite covers access to the following AI-related areas:

Feature	Application Area	Current Coverage
AI Fraud Checks	/fraud-checks	Screen accessibility; currently displays Coming soon
Video Monitoring	/monitoring	Screen accessibility
Likeness Protection	/athlete-protection	Screen accessibility
AI Training Data Licensing	Rights Registry	Asset type validation
Important Distinction

The existing framework does not currently implement:

AI-powered autonomous browser agents.
LLM-based test generation.
AI-based visual testing.
Intelligent self-healing selectors.
AI-driven test execution.
Automated AI model accuracy evaluation.

These may be considered future enhancements, but they are not part of the current implementation.

3. Automation Architecture

The framework follows the Page Object Model architecture.

Main Components

Page Objects

Selectors and browser interactions are maintained under src/pages.

Dynamic Test Configuration

src/config/areas.ts defines the application screens that generate independent accessibility and heading-validation tests.

Reusable Fixtures

Shared fixtures provide page objects for authentication, navigation, user application screens, NIL workflows, asset registration, finance, billing, and admin authentication.

Session Management

User authentication is shared across selected user tests.
Admin authentication is shared across selected admin tests.
Each individual test opens its own browser page.

Execution Stability

Chromium browser.
One worker.
Retry handling.
Rate-limit recovery.
Configurable execution.
Failure screenshots, videos, and traces.
4. Authentication Strategy
4.1 Access-Code Gate

Every route, including /login, initially requires the staging access code.

The gate is available at:

/access?next=%2Flogin

Test scenarios include:

Access-code form visibility.
Empty access-code validation.
Invalid access code.
Successful staging access-code submission.

Expected invalid-code message:

That code is not right. Check it and try again.

4.2 User Authentication

The user login page is expected to display:

Welcome back.
Email.
Password.
Keep me logged in.
Recover Password.
Sign up now.

Test scenarios include:

Login form loading.
Empty email and password validation.
Invalid email validation.
Incorrect password handling.
Successful authentication.
Dashboard or Passport redirection.
Main navigation and user menu visibility.

The shared staging user account has two-factor authentication disabled.

The tests do not change this account configuration.

4.3 Admin Authentication

The admin console requires:

Staging access code.
Admin email.
Admin password.
Six-digit authenticator code.

A valid admin password reaches the Admin 2FA Challenge.

If ADMIN_TOTP contains a current authenticator code, the selected protected admin tests can continue.

If the variable is blank, the authenticator-dependent tests are skipped.

5. Test Execution Structure
Project	Test Location	Application	Command
Gate	tests/access-code.spec.ts	User App	npm run test:access
Sign-in	tests/login.spec.ts	User App	npm run test:login
User	tests/user/**	User App	npm run test:user
Admin	tests/admin/**	Admin Console	npm run test:admin
Test Execution Commands

Run all tests:

bash
npm test


Run individual test groups:

bash
npm run test:access
npm run test:login
npm run test:user
npm run test:admin


List numbered test cases:

bash
npm run cases


Run selected tests:

bash
npm run cases -- run 1
npm run cases -- run 1,4
npm run cases -- run --project gate
npm run cases -- run access code


Open the interactive test selection interface:

bash
npm run ui


The interface runs locally at:

http://127.0.0.1:4173

It provides:

Numbered test selection.
Project-based test execution.
Browser visibility controls.
Live execution logs.
Test command selection.

Show the browser during terminal execution:

bash
npm run cases -- run 1 --headed

Execution Configuration
Browser: Chromium.
Workers: 1.
Test timeout: 3 minutes.
Assertion timeout: 15 seconds.
CI retries: 1.
User and admin sessions: Shared across their respective selected tests.
Browser pages: Fresh page for each test.
6. Application Coverage
6.1 Access Code and Authentication
Access-code form.
Missing access-code validation.
Incorrect access-code validation.
Successful access-code submission.
User login form.
User credential validation.
Invalid email validation.
Incorrect password handling.
Admin login.
Admin 2FA challenge.
6.2 User Application
Feature	Route	Expected Heading
Branding & NIL	/nil-deals	Branding & NIL
Video Monitoring	/monitoring	Monitoring
Athlete Protection	/athlete-protection	Athlete protection
AI Fraud Checks	/fraud-checks	AI fraud checks
Asset Registry	/rights/registry	Assets
Rights Marketplace	/rights/marketplace	Rights marketplace
Licence Requests	/rights/usage-requests	Licence requests
Grants & Agreements	/rights/grants	Grants & agreements
Finance	/finance	Payments & earnings
Billing	/billing	Billing & your plan
Data Provenance	/data-provenance	Data provenance
Activity & Proofs	/activity	Activity & Proofs
Account Audit	/settings/audit	Account Audit Trail
6.3 NIL Deal Wizard

Route:

/nil-deals/new

Expected elements:

Create NIL Deal.
Step 1: Deal Type & Terms.
Terms & Info.
Likeness.
Parties.
Contract File.
Review & Sign.
Deal type selection.
Brand / counterparty name.

Current coverage validates the initial wizard step and its expected elements.

6.4 Rights Registry

Route:

/rights/registry/new

The registration wizard must display the following seven asset types:

Personal identity rights (NIL).
Intellectual property.
Trademark.
Digital content.
Patent.
Domain name.
AI training data license.

Current coverage validates the available registration types, not completed asset registration.

6.5 Finance and Payments

Covered areas:

Payments & Earnings.
Earnings.
Amounts Owed.
Payment Setup.
Agreements.

The finance page must indicate that Stripe is in test mode.

6.6 Billing

Covered areas:

Billing Overview.
Current Plan.
Plan Catalog.
Creator Plan.
Invoices.

Expected interface content includes:

Billing & your plan.
Find your next plan.
Creator plan availability.
Invoices control.
6.7 Admin Console

The following protected routes are included:

Feature	Route
Sales	/sales
Custom Plans	/billing/custom-plans
NIL Administration	/nil
Rights Administration	/rights
Finance Administration	/finance
Billing Administration	/billing
Audit	/audit
Cases	/cases

These tests verify that the protected routes load and do not display Page not found.

They require successful admin authentication, including MFA.

Admin heading assertions have not yet been implemented.

7. What the Current Tests Do Not Perform

The existing automation framework primarily validates screen accessibility, navigation, and expected interface content.

It does not currently complete the following business operations:

Create, submit, approve, sign, or activate NIL deals.
Register and publish assets.
Submit and approve licensing requests.
Execute AI likeness scans or verify fraud detection results.
Generate actual payouts.
Calculate and verify royalties.
Complete Stripe checkout.
Pay invoices.
Create and activate custom plans.
Complete sales-assisted onboarding.
Generate blockchain proofs.
Verify blockchain transactions.
Validate persistent business records.

The staging environment uses Stripe test mode. A test card such as 4242 4242 4242 4242 may be used in a future approved checkout test.

The shared user account does not have a second brand party, so NIL deal execution and signing remain outside the current test coverage.

8. Known Limitations
Authentication Stability

Some valid user login attempts have remained on the login page instead of redirecting to the expected dashboard or Passport.

Incorrect-password validation has also shown inconsistent behavior.

MFA / 2FA

The admin console reaches the Admin 2FA Challenge successfully.

However, protected admin screens cannot be tested without a valid current authenticator code.

Staging Rate Limits

The staging application may return:

Too many attempts. Try again in 1 minute.

The framework handles this by waiting, clicking Try again when available, or reloading.

It performs up to two recovery attempts before giving up.

AI Fraud Checks

The AI fraud checks screen currently displays Coming soon.

The automation confirms screen accessibility but does not validate AI fraud detection functionality or model accuracy.

Transaction Validation

No persistent transactions or external financial operations are currently performed.

9. Environment Configuration

Create a local .env file using .env.example.

bash
npm install
npx playwright install chromium
cp .env.example .env

Environment Variables
Variable	Purpose
BASE_URL	User application URL
ADMIN_BASE_URL	Admin console URL
ACCESS_CODE	Staging access code
USER_EMAIL	User account email
USER_PASSWORD	User account password
ADMIN_EMAIL	Admin account email
ADMIN_PASSWORD	Admin account password
ADMIN_TOTP	Current six-digit authenticator code

Default URLs:

env
BASE_URL=https://app.staging.datumsynq.dev
ADMIN_BASE_URL=https://manage.staging.datumsynq.dev
ACCESS_CODE=786858

USER_EMAIL=
USER_PASSWORD=

ADMIN_EMAIL=
ADMIN_PASSWORD=

ADMIN_TOTP=


Security notes:

Never commit .env.
Never commit real passwords or authentication tokens.
Never commit authenticator secrets or saved browser sessions.
Keep .env.example free of actual credentials.
Use approved staging-only accounts and authentication mechanisms.
10. Reports and Debugging

The framework saves failure artifacts under:

test-results/

Available debugging artifacts:

Screenshots.
Browser videos.
Playwright traces.
HTML execution reports.

Open the HTML report:

bash
npm run report


The report is not opened automatically after execution.

These artifacts help identify:

Failed selectors.
Navigation problems.
Authentication failures.
Browser errors.
Unexpected application behavior.
Staging environment instability.

Generated reports and browser artifacts should not be committed to the repository.

They can instead be retained locally or uploaded as CI workflow artifacts.

11. Project Directory Structure
text
DatumSynq/
│
├── .github/
│   └── workflows/
│
├── src/
│   ├── config/
│   │   ├── env.ts
│   │   └── areas.ts
│   │
│   ├── fixtures/
│   │   ├── test.ts
│   │   ├── signed-in.ts
│   │   └── admin-session.ts
│   │
│   ├── support/
│   │   └── rate-limit.ts
│   │
│   └── pages/
│       ├── user/
│       └── admin/
│
├── tests/
│   ├── access-code.spec.ts
│   ├── login.spec.ts
│   │
│   ├── user/
│   │
│   └── admin/
│       └── login.spec.ts
│
├── docs/
│
├── scripts/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md

Important Files
File	Responsibility
playwright.config.ts	Projects, browser, workers, retries, and reporting
src/config/env.ts	Environment variable management
src/config/areas.ts	Application screen definitions
src/support/rate-limit.ts	Staging rate-limit recovery
src/fixtures/test.ts	Shared page-object fixtures
src/fixtures/signed-in.ts	Shared user authentication
src/fixtures/admin-session.ts	Shared admin authentication
src/pages/	Page objects and browser interactions
tests/	Automated test scenarios
12. Historical Test Execution Results

Execution Date: 27 November 2026

Environment: Staging

Result	Count
Passed	33
Failed	5
Skipped	1
Total	39

Execution Time: 4.8 minutes

These are the reported results from the 27 November execution, not a claim of current test status.

The initial execution and subsequent reruns established substantial screen-level coverage across the user application.

An earlier admin execution incorrectly reported eight protected screens as passing in approximately zero milliseconds. These were identified as false positives and excluded from valid coverage.

A subsequent admin rerun reported one passed and eight skipped.

13. Recommended Development Roadmap

The next phase should extend the existing screen-level framework into complete end-to-end business validation.

Phase 1 – Authentication Stability
Fix user login redirect inconsistencies.
Validate incorrect-password messages.
Establish approved staging-only admin MFA automation.
Improve session handling.
Phase 2 – Core Business Workflows
NIL deal creation.
Asset registration.
Rights publishing.
Licensing requests and approvals.
Agreement generation and signing.
Phase 3 – Financial Automation
Stripe test checkout.
Invoice payments.
Payout setup.
Royalty calculations.
Transaction verification.
Phase 4 – AI and Monitoring Validation
AI fraud checks when available.
Likeness monitoring.
Deepfake scan workflows.
Alert generation.
Violation review.
Phase 5 – Admin Automation
Custom plan creation.
Sales-assisted onboarding.
Customer acknowledgement.
Administrative audit validation.
Phase 6 – Blockchain and Audit Validation
Proof generation.
Blockchain verification.
Provenance validation.
Account audit trail.
Admin audit verification.
Phase 7 – CI/CD and Reporting
GitHub Actions integration.
Automated regression execution.
Playwright trace retention.
Failure screenshots and videos.
Browser console error reporting.
Execution summaries.
Transaction reference tracking.
Future AI-Assisted Testing Opportunities

AI can potentially enhance this framework in a later phase through:

AI-assisted test case generation.
Intelligent failure analysis.
Automated test maintenance.
AI-generated execution summaries.
Smart regression test selection.

These are proposed enhancements, not existing capabilities.

14. Overall Project Status

Current Status: Core screen-level automation established. End-to-end business workflow coverage remains in progress.

The existing framework provides a maintainable foundation for testing the DatumSynq staging user application and admin console.

It validates a significant number of application screens and provides reusable page objects, fixtures, authentication handling, and browser execution infrastructure.

The next development stage focuses on stabilizing authentication, enabling approved admin MFA automation, implementing transaction-level testing, and validating complete business workflows.

Project: DatumSynq Web Application Automation Testing
Application: DatumSynq Staging Environment
Automation Framework: Playwright + TypeScript
Browser: Chromium
Architecture: Page Object Model (POM)
Report Reference: 27 November 2026
Prepared by: Faizan Iqbal
