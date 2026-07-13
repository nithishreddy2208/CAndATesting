# utils/

Reusable, application-agnostic helpers. Every function here should be usable by *any* future page
object or spec without modification — if a helper needs to know about a specific page's markup or
a specific business rule, it belongs in `pages/` or a spec instead.

| Folder | Contents |
|---|---|
| `env/` | `envUtils.ts` (region/base-URL/CI getters), `globalSetup.ts` (Playwright `globalSetup` hook — environment validation only, no feature logic) |
| `logger/` | `logger.ts` — minimal leveled console logger used by fixtures and global setup |
| `common/` | `helpers.ts` (retry/sleep/random data), `dateUtils.ts` (ISO/display date formatting matching the app's own conventions) |
| `assertions/` | `customAssertions.ts` — expectations for shared UI (toasts, region-in-URL, enabled/disabled state) |
| `wait/` | `waitHelpers.ts` — waiting for the app's global loader / lazy-route fallback to clear |
| `actions/` | `uiActions.ts` — reusable interaction patterns (type-slowly, radio-by-value, dismiss-if-visible) |
| `api/` | `apiClient.ts` (raw API request wrapper), `apiMockUtils.ts` (`ApiMocker` — route interception/mocking) |

**Adding a new helper:** put it in the most specific existing folder, or create a new one if it's
a genuinely new category. Export named functions/classes (no default exports) and add a one-line
JSDoc explaining *when* to reach for it, not just what it does.
