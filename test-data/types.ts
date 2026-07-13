/**
 * Shared TypeScript contracts for test data. Add feature-specific interfaces next to their own
 * data file instead (e.g. a `TestCoupon` interface belongs in `test-data/vouchers/*.data.ts` once
 * that file exists) — this file is only for shapes genuinely used across more than one domain.
 */

/** A test-environment loyalty member account. Never hold real secrets in a literal — read
 * `password` from an env var at the call site (see `utils/env/envUtils.ts` → `requireEnvVar`). */
export interface TestUser {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

/** A single mocked-endpoint fixture, for use with `ApiMocker.mockJson` / `mockFromFixture`. */
export interface ApiMockFixture<T = unknown> {
  urlPattern: string;
  body: T;
  status?: number;
}
