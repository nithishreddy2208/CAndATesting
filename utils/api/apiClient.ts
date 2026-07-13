import type { APIRequestContext } from '@playwright/test';

export interface ApiResponseLike<T = unknown> {
  status: number;
  ok: boolean;
  body: T;
}

/**
 * Thin, generic wrapper around Playwright's `APIRequestContext` for fixtures/tests that need raw
 * backend calls (setup/teardown, contract assertions) without driving the UI. Deliberately
 * app-agnostic — concrete endpoint paths/payloads (see CLAUDE.md → API Summary for the full list
 * against `src/services/*`) belong in feature-level test code or a dedicated API "services" layer
 * added later, not here.
 */
export class ApiClient {
  constructor(
    private readonly context: APIRequestContext,
    private readonly defaultHeaders: Record<string, string> = {}
  ) {}

  async get<T = unknown>(url: string, headers: Record<string, string> = {}): Promise<ApiResponseLike<T>> {
    const response = await this.context.get(url, { headers: { ...this.defaultHeaders, ...headers } });
    return this.toResult<T>(response);
  }

  async post<T = unknown>(
    url: string,
    data: unknown,
    headers: Record<string, string> = {}
  ): Promise<ApiResponseLike<T>> {
    const response = await this.context.post(url, { data, headers: { ...this.defaultHeaders, ...headers } });
    return this.toResult<T>(response);
  }

  private async toResult<T>(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<ApiResponseLike<T>> {
    const body = (await response.json().catch(() => undefined)) as T;
    return { status: response.status(), ok: response.ok(), body };
  }
}
