/**
 * Mirrors `STORAGE_KEYS` in `src/utils/storage.ts`. Kept here (rather than importing from `src/`)
 * so the automation framework never depends on the application's build graph. If the app renames
 * or adds a key, update both places.
 */
export const APP_STORAGE_KEYS = {
  ROtoken: 'ROtoken',
  ROemail: 'ROemail',
  alphnumb: 'alphnumb',
  nodeviceid: 'nodeviceid',
  notregerror: 'notregerror',
  errormismatch: 'errormismatch',
  psederror: 'psederror',
  deleterror: 'deleterror',
  loggedIn: 'loggedIn',
  pathname: 'pathname',
} as const;

/** Directory where Playwright `storageState` JSON files (saved login sessions) are written/read.
 * Gitignored — see `test-data/.auth/README.md`. */
export const STORAGE_STATE_DIR = 'test-data/.auth';
