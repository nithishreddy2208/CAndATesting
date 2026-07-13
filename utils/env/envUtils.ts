import { getBaseUrl as resolveBaseUrl, getTestEnvironment } from '../../constants/environments.constants';

/** Generic runtime-environment getters. Combines `.env.automation` (loaded once in
 * `playwright.config.ts`) with plain `process.env` so this works identically locally and in CI,
 * where env vars are usually exported by the pipeline instead of read from a file. */

export function getTestEnv(): string {
  return getTestEnvironment();
}

export function getBaseUrl(): string {
  return resolveBaseUrl();
}

export const DEFAULT_REGION = 'SK';

/** The market/region code to use when a test doesn't specify one explicitly. Matches one of the
 * `RegionCode`s in `src/i18n/regions.ts` (SK, EN, SI, HR, HU, CZ, PT, LU, RO). */
export function getRegion(): string {
  return (process.env.DEFAULT_REGION || DEFAULT_REGION).toUpperCase();
}

export function isCI(): boolean {
  return Boolean(process.env.CI);
}

export function getEnvVar(name: string, fallback = ''): string {
  return process.env[name] ?? fallback;
}

/** Use for values a test genuinely cannot proceed without (e.g. a seeded test-account password
 * supplied only via CI secret). Fails fast with a clear message instead of a confusing downstream
 * assertion failure. */
export function requireEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
