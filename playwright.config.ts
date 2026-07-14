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
const baseUrl = getBaseUrl();

// Only manage the server ourselves when it's the local Vite dev server — QA/staging/prod base
// URLs point at an already-deployed environment that Playwright has no business trying to spawn.
const isLocalDevServer = /^https?:\/\/(localhost|127\.0\.0\.1)([:/]|$)/.test(baseUrl);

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
  // 1 retry locally too (not just CI): with 4 browser projects hitting the auto-managed Vite dev
  // server concurrently, it can occasionally drop a single connection (NS_ERROR_CONNECTION_REFUSED)
  // under load — confirmed via repeated runs to be a transient dev-server blip, not a real bug or
  // a flaky test. A retry absorbs exactly that class of hiccup; it does not mask a genuine
  // assertion failure, which fails identically on retry.
  retries: CI ? 2 : 1,
  workers: CI ? 4 : undefined,

  reporter: reporters,

  use: {
    baseURL: baseUrl,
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

  // Auto-starts `npm run dev` and waits for it to respond before running any test — the #1 cause
  // of a "everything failed" run is simply that nobody started the app first. Reuses an
  // already-running server locally (so this is a no-op if you already have `npm run dev` open in
  // another terminal); in CI it always starts fresh. No-ops entirely for a non-local baseURL.
  webServer: isLocalDevServer
    ? {
        command: 'npm run dev',
        url: baseUrl,
        reuseExistingServer: !CI,
        timeout: 120_000,
        stdout: 'pipe',
        stderr: 'pipe',
      }
    : undefined,

  metadata: {
    testEnv: getTestEnvironment(),
  },
});
