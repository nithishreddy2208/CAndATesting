export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  mobileWrapperUrl: import.meta.env.VITE_MOBILE_WRAPPER_URL || '',
  appleWalletUrl: import.meta.env.VITE_APPLE_WALLET_URL || '',
  neoBaseUrl: import.meta.env.VITE_NEO_BASE_URL || '',
  brand: import.meta.env.VITE_BRAND || 'CASLOVAKIA',
  deviceId: import.meta.env.VITE_DEVICE_ID || '',
  keysecret: import.meta.env.VITE_KEY_SECRET || '',
  openObserve: {
    endpoint: import.meta.env.VITE_OPENOBSERVE_ENDPOINT || '',
    username: import.meta.env.VITE_OPENOBSERVE_USERNAME || '',
    password: import.meta.env.VITE_OPENOBSERVE_PASSWORD || '',
    organization: import.meta.env.VITE_OPENOBSERVE_ORG || '',
    stream: import.meta.env.VITE_OPENOBSERVE_STREAM || '',
  },
  enablePerfLogging: import.meta.env.VITE_ENABLE_PERF_LOGGING === 'true',
  enableJourneyLogging: import.meta.env.VITE_ENABLE_JOURNEY_LOGGING === 'true',
};

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const cleaned = path.replace(/^\/+/, '');
  return `${BASE_PATH}/${cleaned}`;
}
