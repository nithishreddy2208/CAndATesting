# test-data/api-responses/

JSON fixtures for `ApiMocker.mockFromFixture()` (see `utils/api/apiMockUtils.ts`). One file per
endpoint + scenario:

```
customer-getbyemail.success.json
customer-getbyemail.deletion-pending.json
customer-points-history.warning-11003.json
customer-coupons.empty.json
customer-coupons.expired-only.json
```

Keep fixtures minimal — include only the fields the page under test actually reads, not a full
verbatim production payload. This makes it obvious, at a glance, what a test depends on.
