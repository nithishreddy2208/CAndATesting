import { authApi } from './apiClient';
import { env } from '../config/env';

export interface ApiStatus {
  success?: boolean;
  code?: number;
  message?: string;
}

export interface TokenGenerateResponse {
  status: ApiStatus;
  user?: { sessionId?: string; [k: string]: unknown };
  auth?: { token?: string; key?: string };
  [k: string]: unknown;
}

export interface OtpResponse {
  status: ApiStatus;
  auth?: { token?: string };
  [k: string]: unknown;
}

export const authService = {
  async tokenGenerate(email: string, password: string): Promise<TokenGenerateResponse> {
    const body = {
      identifierType: 'EMAIL',
      identifierValue: email,
      brand: env.brand,
      password,
      confirmPassword: password,
    };
    const { data } = await authApi.post<TokenGenerateResponse>('v1/web/token/generate', body);
    return data;
  },

  async passwordValidate(
    email: string,
    sessionId: string,
    password: string
  ): Promise<TokenGenerateResponse> {
    const body = {
      identifierType: 'EMAIL',
      identifierValue: email,
      brand: env.brand,
      sessionId,
      password,
    };
    const { data } = await authApi.post<TokenGenerateResponse>('v1/web/password/validate', body);
    return data;
  },

  async resetPassword(
    email: string,
    sessionId: string,
    password: string
  ): Promise<TokenGenerateResponse> {
    const body = {
      identifierType: 'EMAIL',
      identifierValue: email,
      brand: env.brand,
      password,
      confirmPassword: password,
      sessionId,
    };
    const { data } = await authApi.post<TokenGenerateResponse>('v1/web/password/forget', body);
    return data;
  },

  async otpGenerate(email: string, sessionId: string): Promise<OtpResponse> {
    const body = {
      identifierType: 'EMAIL',
      identifierValue: email,
      brand: env.brand,
      sessionId,
    };
    const { data } = await authApi.post<OtpResponse>('v1/web/otp/generate', body);
    return data;
  },

  async otpValidate(email: string, sessionId: string, otp: string): Promise<OtpResponse> {
    const body = {
      identifierType: 'EMAIL',
      identifierValue: email,
      brand: env.brand,
      sessionId,
      otp,
    };
    const { data } = await authApi.post<OtpResponse>('v1/web/otp/validate', body);
    return data;
  },
};
