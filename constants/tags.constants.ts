/**
 * Standard tags for grouping tests across the whole suite. Prefer these over ad-hoc strings so
 * `npx playwright test --grep @smoke` style filtering stays consistent between both developers.
 *
 * Usage:
 *   test('member can view their points balance', { tag: [TAGS.SMOKE, TAGS.REGRESSION] }, async () => { ... });
 */
export const TAGS = {
  SMOKE: '@smoke',
  REGRESSION: '@regression',
  SANITY: '@sanity',
  E2E: '@e2e',
  API: '@api',
  UI: '@ui',
} as const;

export type Tag = (typeof TAGS)[keyof typeof TAGS];
