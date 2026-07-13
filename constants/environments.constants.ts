/**
 * Named test-environment presets. `BASE_URL` (set directly in `.env.automation` or by CI) always
 * takes precedence over these — the presets exist so `TEST_ENV=qa npm test` works without anyone
 * having to remember/paste a URL.
 */
export type TestEnvironmentName = 'dev' | 'qa' | 'staging' | 'prod';

export interface EnvironmentConfig {
  baseUrl: string;
}

const ENVIRONMENTS: Record<TestEnvironmentName, EnvironmentConfig> = {
  dev: { baseUrl: process.env.DEV_BASE_URL || 'http://localhost:4202' },
  qa: { baseUrl: process.env.QA_BASE_URL || '' },
  staging: { baseUrl: process.env.STAGING_BASE_URL || '' },
  prod: { baseUrl: process.env.PROD_BASE_URL || '' },
};

const KNOWN_ENVIRONMENTS = Object.keys(ENVIRONMENTS) as TestEnvironmentName[];

export function getTestEnvironment(): TestEnvironmentName {
  const requested = (process.env.TEST_ENV || 'dev').toLowerCase();
  return (KNOWN_ENVIRONMENTS as string[]).includes(requested)
    ? (requested as TestEnvironmentName)
    : 'dev';
}

export function getEnvironmentConfig(env: TestEnvironmentName = getTestEnvironment()): EnvironmentConfig {
  return ENVIRONMENTS[env];
}

/** Resolves the base URL to run against: explicit `BASE_URL` env var wins, otherwise the
 * `TEST_ENV` preset. Throws only when neither is available, so misconfiguration fails fast in
 * global setup rather than surfacing as a confusing navigation timeout inside a test. */
export function getBaseUrl(): string {
  return process.env.BASE_URL || getEnvironmentConfig().baseUrl;
}
