import { getRegion } from '../utils/env/envUtils';

/**
 * Route templates mirroring `src/routes/AppRoutes.tsx`. `{region}` is substituted by
 * `buildRoute`/`buildHashRoute`. Keep this file in sync if the app's route tree changes — it is
 * the single source of truth every page object and spec should build paths from, instead of each
 * hardcoding strings independently (the #1 source of avoidable merge conflicts in a POM suite).
 */
export const ROUTES = {
  HOME: '/{region}/home',
  LOGIN: '/{region}/login',
  LOGIN_RESET_PASSWORD: '/{region}/login/resetpassword',
  LOGIN_PASSWORD_UPDATE: '/{region}/login/passwordupdate',
  LOGIN_ERROR: '/{region}/login/errorpage',
  REGISTER: '/{region}/register',
  DASHBOARD: '/{region}/dashboard',
  DASHBOARD_POINTS: '/{region}/dashboard/points',
  DASHBOARD_VOUCHERS: '/{region}/dashboard/vouchers',
  DASHBOARD_UNSUBSCRIBE: '/{region}/dashboard/unsubscribepage',
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Builds a concrete path for a given region, e.g. `buildRoute('LOGIN', 'SK')` -> `/SK/login`.
 * Defaults to the framework's configured default region (`DEFAULT_REGION` env var) when omitted. */
export function buildRoute(route: RouteKey, region: string = getRegion()): string {
  return ROUTES[route].replace('{region}', region.toUpperCase());
}

/** The app runs under `HashRouter` (see CLAUDE.md → Architecture), so a fully navigable browser
 * URL needs a leading `#` before the path. Use this when calling `page.goto()` directly; page
 * objects' `goto()` methods should do this internally so specs never juggle the `#` themselves. */
export function buildHashRoute(route: RouteKey, region?: string): string {
  return `/#${buildRoute(route, region)}`;
}
