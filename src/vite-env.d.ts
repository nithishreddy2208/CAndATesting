/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_MOBILE_WRAPPER_URL: string;
  readonly VITE_APPLE_WALLET_URL: string;
  readonly VITE_NEO_BASE_URL: string;
  readonly VITE_BRAND: string;
  readonly VITE_DEVICE_ID: string;
  readonly VITE_KEY_SECRET: string;
  readonly VITE_OPENOBSERVE_ENDPOINT: string;
  readonly VITE_OPENOBSERVE_USERNAME: string;
  readonly VITE_OPENOBSERVE_PASSWORD: string;
  readonly VITE_OPENOBSERVE_ORG: string;
  readonly VITE_OPENOBSERVE_STREAM: string;
  readonly VITE_ENABLE_PERF_LOGGING: string;
  readonly VITE_ENABLE_JOURNEY_LOGGING: string;
  readonly VITE_SHOW_FACEBOOK: string;
  readonly VITE_SHOW_APPLE: string;
  readonly VITE_SHOW_GOOGLE: string;
  readonly VITE_SHOW_INSTAGRAM: string;
  readonly VITE_SHOW_X: string;
  readonly VITE_SHOW_TIKTOK: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
