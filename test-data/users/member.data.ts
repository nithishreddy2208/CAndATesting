import type { TestUser } from '../types';
import { requireEnvVar } from '../../utils/env/envUtils';

/** A registered loyalty member account, seeded once per environment. Required for every spec in
 * `tests/dashboard/`, `tests/points/`, `tests/vouchers/` (all behind the auth gate) — set
 * `TEST_MEMBER_EMAIL` / `TEST_MEMBER_PASSWORD` in `.env.automation` (or CI secrets) before running
 * them; see `test-data/users/README.md`. */
export const memberUser: TestUser = {
  email: requireEnvVar('TEST_MEMBER_EMAIL'),
  password: requireEnvVar('TEST_MEMBER_PASSWORD'),
};
