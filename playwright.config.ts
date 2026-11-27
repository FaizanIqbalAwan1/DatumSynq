import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { env } from './src/config/env';

dotenv.config();

const chromium = { ...devices['Desktop Chrome'] };
const watch = process.env.WATCH === '1';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 180_000,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    ...(watch ? { launchOptions: { slowMo: 250 } } : {}),
  },
  projects: [
    {
      name: 'gate',
      testMatch: /access-code\.spec\.ts/,
      use: { ...chromium, baseURL: env.userBaseURL },
    },
    {
      name: 'sign-in',
      testMatch: /tests\/login\.spec\.ts/,
      use: { ...chromium, baseURL: env.userBaseURL },
    },
    {
      name: 'user',
      testMatch: /user\/.*\.spec\.ts/,
      use: { ...chromium, baseURL: env.userBaseURL },
    },
    {
      name: 'admin',
      testMatch: /admin\/.*\.spec\.ts/,
      use: { ...chromium, baseURL: env.adminBaseURL },
    },
  ],
});
