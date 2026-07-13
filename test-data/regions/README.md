# test-data/regions/

Region/locale-specific test fixtures — e.g. expected currency symbol per region, or expected
outbound footer URLs — if a spec needs to assert on more than one market (see root `CLAUDE.md` →
"User Roles" / region matrix for the full list of supported region codes: SK, EN, SI, HR, HU, CZ,
PT, LU, RO).

No data files exist yet. When adding one, name it `<region-code>.data.ts` or a single
`regions.data.ts` exporting a map — pick whichever a given spec's parametrization needs.
