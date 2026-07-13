# test-data/.auth/

Output directory for Playwright `storageState` JSON files (saved login sessions), e.g.
`member.json`. Written by a future `*.setup.ts` project, read by `fixtures/auth.fixture.ts`'s
`storageStatePathFor(role)`.

**Everything in this directory except this README is gitignored** (see root `.gitignore`) —
these files contain live session tokens/cookies and must never be committed.
