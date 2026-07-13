/** Generic, framework-level helpers with no application-specific knowledge. Anything that knows
 * about a specific page, field, or business rule belongs in `pages/` or `test-data/`, not here. */

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface RetryOptions {
  retries?: number;
  delayMs?: number;
}

/** Retries an async operation with linear backoff. Prefer Playwright's own auto-retrying
 * `expect()`/locator actions wherever possible — reach for this only for non-Playwright async
 * work (e.g. a plain API call) that has no built-in retry. */
export async function retry<T>(fn: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
  const { retries = 3, delayMs = 500 } = options;
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < retries) await sleep(delayMs * attempt);
    }
  }
  throw lastError;
}

/** Generates a unique, obviously-fake email for throwaway test accounts, e.g.
 * `qa.1731000000000.482913@example.test`. Never resolves to a real mailbox. */
export function randomEmail(prefix = 'qa'): string {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 1_000_000)}@example.test`;
}

export function randomString(length = 8): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

/** Redacts a secret/token down to its first and last 2 characters — use before logging anything
 * derived from `cap_authorization` or similar. */
export function maskSecret(value: string): string {
  if (value.length <= 4) return '***';
  return `${value.slice(0, 2)}***${value.slice(-2)}`;
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
