import fs from 'fs';
import type { Page, Route } from '@playwright/test';
import { logger } from '../logger/logger';

export interface MockJsonOptions {
  status?: number;
  headers?: Record<string, string>;
}

export interface CapturedRequest {
  /** Parsed JSON body when the request had one and it was valid JSON; the raw string otherwise
   * (e.g. an empty POST body); `undefined` for a body-less request (typically a GET). */
  postData: unknown;
  headers: Record<string, string>;
}

function readPostData(route: Route): unknown {
  const request = route.request();
  try {
    return request.postDataJSON();
  } catch {
    return request.postData() ?? undefined;
  }
}

/**
 * Generic Playwright route-mocking helper. Bind one instance per `page` — the `mockApi` fixture
 * (see `fixtures/mock.fixture.ts`) does this automatically — and use it from specs/page objects to
 * stub backend responses instead of relying on a live environment. See CLAUDE.md → "API Mocking
 * Strategy" for when to prefer this over hitting the real backend.
 */
export class ApiMocker {
  private readonly registeredPatterns: (string | RegExp)[] = [];

  constructor(private readonly page: Page) {}

  /** Fulfills any request matching `urlPattern` with a JSON body. */
  async mockJson(urlPattern: string | RegExp, body: unknown, options: MockJsonOptions = {}): Promise<void> {
    this.registeredPatterns.push(urlPattern);
    await this.page.route(urlPattern, async (route: Route) => {
      await route.fulfill({
        status: options.status ?? 200,
        contentType: 'application/json',
        headers: options.headers,
        body: JSON.stringify(body),
      });
    });
  }

  /** Same as `mockJson`, but reads the body from a JSON fixture file under `test-data/api-responses/`. */
  async mockFromFixture(urlPattern: string | RegExp, fixturePath: string, options: MockJsonOptions = {}): Promise<void> {
    const raw = fs.readFileSync(fixturePath, 'utf-8');
    await this.mockJson(urlPattern, JSON.parse(raw), options);
  }

  /**
   * Like `mockJson`, but also records the request body/headers of every matching call so a test
   * can assert on what the app actually sent (e.g. "email is lowercased before submit" —
   * TC-LOGIN-10/13 — or "salutation maps to the right gender in the registration payload" —
   * TC-REG-12/13). Returns an accessor for the most recent captured request; call it AFTER
   * triggering the request, not before.
   *
   * Added specifically to support payload-verification test cases that `mockJson` alone can't —
   * see CLAUDE.md → "PART 2" → "Utilities Reused" for why this was judged worth extending the
   * shared `ApiMocker` rather than duplicating `page.route()` calls in individual specs.
   */
  async mockAndCapture(
    urlPattern: string | RegExp,
    body: unknown,
    options: MockJsonOptions = {}
  ): Promise<{ last: () => CapturedRequest | undefined }> {
    let lastCaptured: CapturedRequest | undefined;
    this.registeredPatterns.push(urlPattern);
    await this.page.route(urlPattern, async (route: Route) => {
      lastCaptured = { postData: readPostData(route), headers: route.request().headers() };
      await route.fulfill({
        status: options.status ?? 200,
        contentType: 'application/json',
        headers: options.headers,
        body: JSON.stringify(body),
      });
    });
    return { last: () => lastCaptured };
  }

  /** Simulates a network-level failure (connection reset, DNS failure, etc.) rather than an HTTP
   * error status — use `withStatus` for a normal 4xx/5xx response instead. */
  async abort(urlPattern: string | RegExp, errorCode: Parameters<Route['abort']>[0] = 'failed'): Promise<void> {
    this.registeredPatterns.push(urlPattern);
    await this.page.route(urlPattern, (route) => route.abort(errorCode));
  }

  /** Delays fulfillment of the real response by `delayMs` — useful for testing loading states
   * (e.g. the app's global loader overlay) without mocking the payload itself. */
  async delay(urlPattern: string | RegExp, delayMs: number): Promise<void> {
    this.registeredPatterns.push(urlPattern);
    await this.page.route(urlPattern, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      await route.continue();
    });
  }

  /** Convenience for "return this HTTP status with this (optional) JSON body" — e.g. simulating
   * the app's magic status codes (401, or a `status.code` of 1527/1528/1534 in the response body). */
  async withStatus(urlPattern: string | RegExp, status: number, body: unknown = {}): Promise<void> {
    await this.mockJson(urlPattern, body, { status });
  }

  /** Removes every route this instance registered. Called automatically by the `mockApi` fixture
   * during teardown — call manually only if you need to un-mock mid-test. */
  async clearAll(): Promise<void> {
    await Promise.all(
      this.registeredPatterns.map((pattern) =>
        this.page.unroute(pattern).catch((error) => logger.child('mockApi').debug('unroute failed', error))
      )
    );
    this.registeredPatterns.length = 0;
  }
}
