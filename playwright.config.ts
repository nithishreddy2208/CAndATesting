import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';
import { getBaseUrl, getTestEnvironment } from './constants/environments.constants';
import { TIMEOUTS } from './constants/timeouts.constants';
import { isCI } from './utils/env/envUtils';

// package.json has "type": "module", so this file has no CommonJS __dirname — derive an
// equivalent from import.meta.url instead.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Automation-specific environment file — separate from the application's own `.env` (which
 * configures the Vite dev server / React app, not the test runner). Silently no-ops if the file
 * doesn't exist, so this works unmodified in CI where vars are exported by the pipeline instead.
 */
dotenv.config({ path: path.resolve(__dirname, '.env.automation') });

const CI = isCI();
const REPORTS_DIR = 'reports';

const reporters: PlaywrightTestConfig['reporter'] = [
  ['list'],
  ['html', { outputFolder: `${REPORTS_DIR}/html-report`, open: 'never' }],
  ['json', { outputFile: `${REPORTS_DIR}/results/results.json` }],
  ['junit', { outputFile: `${REPORTS_DIR}/results/results.xml` }],
];
if (CI) reporters.push(['github']);

export default defineConfig({
  testDir: './tests',
  outputDir: `${REPORTS_DIR}/test-results`,

  timeout: TIMEOUTS.TEST,
  expect: {
    timeout: TIMEOUTS.EXPECT,
  },

  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 2 : 0,
  workers: CI ? 4 : undefined,

  reporter: reporters,

  use: {
    baseURL: getBaseUrl(),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: TIMEOUTS.ACTION,
    navigationTimeout: TIMEOUTS.NAVIGATION,
    ignoreHTTPSErrors: true,

    // Storage-state support: point STORAGE_STATE_PATH at a saved session (see
    // constants/storage.constants.ts → STORAGE_STATE_DIR) to start every test already
    // authenticated. Left unset by default since no login-based setup project exists yet — see
    // README-AUTOMATION.md → "Storage state / auth setup pattern" for how to wire one up.
    storageState: process.env.STORAGE_STATE_PATH || undefined,
  },

  projects: [
    // -----------------------------------------------------------------------------------------
    // Example of the standard Playwright "setup project" pattern for storage-state-based auth.
    // Uncomment and point `testMatch` at a real `*.setup.ts` once one exists, then add
    // `dependencies: ['setup']` to the browser projects below so they reuse its storageState.
    // -----------------------------------------------------------------------------------------
    // {
    //   name: 'setup',
    //   testMatch: /.*\.setup\.ts/,
    // },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      // dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      // dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
      // dependencies: ['setup'],
    },
  ],

  globalSetup: './utils/env/globalSetup.ts',

  metadata: {
    testEnv: getTestEnvironment(),
  },
});
