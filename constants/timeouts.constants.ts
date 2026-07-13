/** Central timeout values (ms). Import these instead of hardcoding numbers in specs/page objects
 * so a single tuning change (e.g. a slower staging environment) doesn't require a repo-wide find/
 * replace. */
export const TIMEOUTS = {
  /** Per-test timeout ceiling (mirrors `playwright.config.ts`'s `timeout`). */
  TEST: 30_000,
  /** Default `expect()` polling timeout. */
  EXPECT: 10_000,
  /** Default action timeout (click/fill/etc.). */
  ACTION: 15_000,
  /** Default navigation timeout. */
  NAVIGATION: 30_000,
  /** Short-lived waits, e.g. "assert something did NOT appear". */
  SHORT_WAIT: 3_000,
  /** Direct API calls via `apiContext`. */
  API: 15_000,
  /** Waiting for the app's global loading overlay to clear (see utils/wait/waitHelpers.ts). */
  GLOBAL_LOADER: 20_000,
} as const;
