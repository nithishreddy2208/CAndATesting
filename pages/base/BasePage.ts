import type { Page } from '@playwright/test';
import { buildHashRoute, type RouteKey } from '../../constants/routes.constants';
import { waitForGlobalLoaderToDisappear, waitForRouteChunkToLoad } from '../../utils/wait/waitHelpers';

/**
 * Shared navigation/wait behavior every page object extends. Kept intentionally minimal — see
 * CLAUDE.md → "Page Object Model Strategy" for why cross-page composition (Header/Footer) is done
 * via held references instead of further subclassing this.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigates via a hash route (the app runs under `HashRouter`) and waits for the lazy route
   * chunk and any in-flight request's global loader to clear before returning control to the
   * caller, so the first locator interaction never races page bootstrap. */
  async goto(route: RouteKey, region?: string): Promise<void> {
    await this.page.goto(buildHashRoute(route, region));
    // The app runs under HashRouter: navigating to a URL that differs only in the hash fragment
    // does NOT reload the document, so a re-`open()` after leaving a sub-view would keep the
    // DashboardPage's in-memory `subpage` state and never return to the base view. Force a real
    // reload so the SPA re-bootstraps to a clean base view (localStorage/auth token survive reload).
    await this.page.reload();
    await waitForRouteChunkToLoad(this.page);
    await waitForGlobalLoaderToDisappear(this.page);
  }
}
