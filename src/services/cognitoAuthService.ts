/**
 * Thin wrapper around AWS Cognito's hosted-UI OAuth flow. Reading the four
 * `VITE_COGNITO_*` env vars and redirecting the browser is all there is to
 * the "log in via Cognito" entry point — the actual identity-provider
 * choice (Facebook, Google, …) happens on the Cognito side once the user
 * lands there.
 */

export class CognitoConfigError extends Error {
  constructor() {
    super(
      'Cognito configuration missing: set VITE_COGNITO_DOMAIN, VITE_COGNITO_CLIENT_ID and VITE_COGNITO_REDIRECT_URI in .env',
    );
    this.name = 'CognitoConfigError';
  }
}

export interface CognitoLoginOptions {
  /**
   * Optional `identity_provider` query param (e.g. `Facebook`, `Google`).
   * When omitted the user lands on the generic Cognito hosted UI and picks
   * a provider there.
   */
  identityProvider?: string;
}

/**
 * Builds the Cognito hosted-UI URL from environment variables. Throws a
 * `CognitoConfigError` if any of the required pieces are missing.
 */
export function buildCognitoLoginUrl(options: CognitoLoginOptions = {}): string {
  const domain = import.meta.env.VITE_COGNITO_DOMAIN;
  const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_COGNITO_REDIRECT_URI;
  const responseType = import.meta.env.VITE_COGNITO_RESPONSE_TYPE ?? 'code';
  const scope = import.meta.env.VITE_COGNITO_SCOPE ?? 'email+openid+profile';

  if (!domain || !clientId || !redirectUri) {
    throw new CognitoConfigError();
  }

  const params = new URLSearchParams();
  params.set('client_id', clientId);
  params.set('response_type', responseType);
  params.set('redirect_uri', redirectUri);
  if (options.identityProvider) {
    params.set('identity_provider', options.identityProvider);
  }

  // Cognito expects `scope` to keep its `+` separators, so it's appended
  // verbatim instead of going through `URLSearchParams` (which would
  // percent-encode the `+`).
  return `${domain.replace(/\/$/, '')}/login?${params.toString()}&scope=${scope}`;
}

/**
 * Redirects the browser to the Cognito hosted UI. Returns nothing useful
 * because navigation tears the page down — the calling component just
 * needs to make sure it doesn't keep its busy/loading state hanging.
 */
export function redirectToCognitoLogin(options: CognitoLoginOptions = {}): void {
  window.location.href = buildCognitoLoginUrl(options);
}

export const cognitoAuthService = {
  buildLoginUrl: buildCognitoLoginUrl,
  signInRedirect: redirectToCognitoLogin,
};
