import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { env } from '../config/env';
import { storage, STORAGE_KEYS } from '../utils/storage';

type RequestConfig = InternalAxiosRequestConfig & {
  attachAuth?: boolean;
  attachCustomer?: { email: string };
};

function buildHeaders(config: RequestConfig): AxiosHeaders {
  const headers = AxiosHeaders.from(config.headers);
  headers.set('Content-Type', 'application/json');

  if (config.attachAuth) {
    const token = storage.get<string>(STORAGE_KEYS.ROtoken);
    if (token) headers.set('cap_authorization', token);
  }

  if (config.attachCustomer) {
    headers.set('cap_identifier_type', 'EMAIL');
    headers.set('cap_identifier_value', config.attachCustomer.email);
    headers.set('cap_brand', env.brand);
    if (storage.get<string>(STORAGE_KEYS.nodeviceid) !== 'nodeviceid') {
      headers.set('cap_device_id', env.deviceId);
    }
  }

  return headers;
}

let onUnauthorized: () => void = () => {
  window.location.hash = '/login';
};

export function setUnauthorizedHandler(fn: () => void): void {
  onUnauthorized = fn;
}

let onLoaderShow: () => void = () => {};
let onLoaderHide: () => void = () => {};

export function setLoaderHandlers(show: () => void, hide: () => void): void {
  onLoaderShow = show;
  onLoaderHide = hide;
}

let pendingCount = 0;

function makeClient(baseURL: string): AxiosInstance {
  const instance = axios.create({ baseURL });

  instance.interceptors.request.use((config) => {
    const c = config as RequestConfig;
    c.headers = buildHeaders(c);
    pendingCount += 1;
    if (pendingCount === 1) onLoaderShow();
    return c;
  });

  instance.interceptors.response.use(
    (response) => {
      pendingCount = Math.max(0, pendingCount - 1);
      if (pendingCount === 0) onLoaderHide();
      return response;
    },
    (error: AxiosError) => {
      pendingCount = Math.max(0, pendingCount - 1);
      if (pendingCount === 0) onLoaderHide();
      if (error.response?.status === 401) {
        storage.remove(STORAGE_KEYS.ROtoken);
        storage.remove(STORAGE_KEYS.ROemail);
        onUnauthorized();
      }
      return Promise.reject(error);
    }
  );

  return instance;
}

export const authApi = makeClient(env.apiBaseUrl);
export const mobileApi = makeClient(env.mobileWrapperUrl);
export const walletApi = makeClient(env.appleWalletUrl);
export const neoApi = makeClient(env.neoBaseUrl);
