import type { TestUser } from '../types';

/**
 * A loyalty-member identity used ONLY against mocked backend responses (see
 * `test-data/api-responses/`) — it is not a real Capillary account and these values are never
 * sent to a live backend in the assigned Home/Routing/Register/Login test suites. Centralized
 * here so login/register specs share one literal instead of duplicating magic strings.
 */
export const mockMember: TestUser = {
  email: 'qa.member@example.test',
  password: 'Demo@1234',
};

/** A syntactically valid but deliberately wrong password, for the "wrong password" (TC-LOGIN-08)
 * scenario — paired with a mocked `password/validate` response carrying `status.code: 1528`. */
export const mockWrongPassword = 'WrongPass@1';

/** An email the mocked `token/generate` response marks as not registered (TC-LOGIN-09). */
export const mockUnregisteredEmail = 'not.registered@example.test';
