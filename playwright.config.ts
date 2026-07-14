import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';
import { getBaseUrl, getTestEnvironment } from './constants/environments.constants';
import { TIMEOUTS } from './constants/timeouts.constants';
import { MEMBER_STORAGE_STATE_PATH } from './constants/storage.constants';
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
  // One local retry (2 in CI): the Capillary customer API intermittently returns
  // "Some error occurred" on customer/getbyemail, so a transient blip on a page's data load
  // self-heals on retry instead of failing the run. Genuine failures still fail after retrying.
  retries: CI ? 2 : 1,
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
    // Login-once setup: authenticates the shared member account a single time and writes its
    // session to MEMBER_STORAGE_STATE_PATH (see tests/auth/member.setup.ts). Every browser project
    // depends on it and loads that session as `storageState`, so specs start authenticated without
    // logging in per test. Runs fresh (no storageState) so the login itself is unauthenticated.
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: MEMBER_STORAGE_STATE_PATH },
      dependencies: ['setup'],
    },
    // Firefox is disabled: its Playwright build needs the Microsoft Visual C++ Redistributable
    // (msvcp140_1.dll), which isn't installed on the current machines, so it fails at
    // `browserType.launch`. Re-enable this block once that redistributable is installed
    // (`winget install Microsoft.VCRedist.2015+.x64`).
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'], storageState: MEMBER_STORAGE_STATE_PATH },
    //   dependencies: ['setup'],
    // },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: MEMBER_STORAGE_STATE_PATH },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'], storageState: MEMBER_STORAGE_STATE_PATH },
      dependencies: ['setup'],
    },
  ],

  globalSetup: './utils/env/globalSetup.ts',

  metadata: {
    testEnv: getTestEnvironment(),
  },
});
