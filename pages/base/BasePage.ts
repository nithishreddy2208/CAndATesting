import type { Page } from '@playwright/test';
import { buildHashRoute, type RouteKey } from '../../constants/routes.constants';
import { APP_STORAGE_KEYS } from '../../constants/storage.constants';
import { waitForGlobalLoaderToDisappear, waitForRouteChunkToLoad } from '../../utils/wait/waitHelpers';

/**
 * Shared foundation every page object extends (see CLAUDE.md → "Page Object Model Strategy").
 * Owns navigation and the one truly universal cross-page concern (seeding an authenticated
 * session for route-guard testing). Locators/actions specific to one page belong on that page's
 * own class, not here.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigates to one of the app's route templates for a given (or default) region, then waits
   * for the lazy-loaded route chunk (`data-testid="route-loading"`) and the global loader overlay
   * to clear. Every page object's own `goto()` should call this instead of `page.goto()`
   * directly, so navigation timing is handled consistently everywhere. */
  protected async gotoRoute(route: RouteKey, region?: string): Promise<void> {
    await this.page.goto(buildHashRoute(route, region));
    await waitForRouteChunkToLoad(this.page);
    await waitForGlobalLoaderToDisappear(this.page);
  }

  /**
   * Seeds a fake authenticated session into `localStorage` before the app boots (via
   * `addInitScript`), so `AuthContext.isAuthenticated` is already `true` on first render —
   * without driving a real login through the UI. This is for testing client-side
   * navigation/guarding behavior only (e.g. `ProtectedRoute` in the "Routing & Region Guards"
   * module): the backend will not recognize this token, so any API call the destination page
   * makes must be mocked separately (via the `mockApi` fixture) or it will 401 and the app's own
   * global interceptor will bounce the session straight back to `/login` — see
   * `src/services/apiClient.ts`'s `onUnauthorized` handler.
   */
  async seedAuthenticatedSession(
    token = 'e2e-fake-token',
    email = 'e2e-fake-user@example.test'
  ): Promise<void> {
    await this.page.addInitScript(
      ([tokenKey, emailKey, loggedInKey, tokenValue, emailValue]) => {
        window.localStorage.setItem(tokenKey, tokenValue);
        window.localStorage.setItem(emailKey, emailValue);
        window.localStorage.setItem(loggedInKey, 'true');
      },
      [APP_STORAGE_KEYS.ROtoken, APP_STORAGE_KEYS.ROemail, APP_STORAGE_KEYS.loggedIn, token, email]
    );
  }

  currentUrl(): string {
    return this.page.url();
  }
}
