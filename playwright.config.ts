import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import * as dotenv from 'dotenv';

dotenv.config();

const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: [
    'steps/*.steps.ts',
    'fixtures/index.ts',
  ],
});

export default defineConfig({
  testDir,
  reporter: [['html', { open: 'never' }]],
  fullyParallel: true,
  workers: undefined,
  timeout: 50 * 1000,

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      grepInvert: /@mobile-only/,
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
      grepInvert: /@web-only/,
    },
  ],
});