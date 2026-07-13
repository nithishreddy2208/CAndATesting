import type { AxiosRequestConfig } from 'axios';
import { mobileApi } from './apiClient';
import { env } from '../config/env';

const CUSTOMER_GET_QS =
  'subscriptions=true&mlp=true&user_id=true&optin_status=true&slab_history=true&expired_points=true&points_summary=true&membership_retention_criteria=true';

interface ExtraConfig {
  attachAuth?: boolean;
  attachCustomer?: { email: string };
}

function authConfig(email: string, extra?: AxiosRequestConfig): AxiosRequestConfig & ExtraConfig {
  return {
    ...(extra ?? {}),
    attachAuth: true,
    attachCustomer: { email },
  };
}

export const customerService = {
  async getByEmail(email: string) {
    const { data } = await mobileApi.get(
      `customer/getbyemail?${CUSTOMER_GET_QS}`,
      authConfig(email)
    );
    return data;
  },

  async lookupStatus(email: string) {
    const { data } = await mobileApi.get('lookup/customerDetails', authConfig(email));
    return data;
  },

  async neoCustomerAdd(token: string, email: string, body: unknown) {
    const cfg: AxiosRequestConfig = {
      headers: {
        cap_authorization: token,
        cap_identifier_type: 'EMAIL',
        cap_identifier_value: email,
        cap_brand: env.brand,
        'Content-Type': 'application/json',
      },
    };
    const { data } = await mobileApi.post('registration/nootp', body, cfg);
    return data;
  },

  async updateCustomer(email: string, body: unknown) {
    const { data } = await mobileApi.post('customer/update', body, authConfig(email));
    return data;
  },

  async customerDelete(email: string, body: unknown) {
    const { data } = await mobileApi.post('delete', body, authConfig(email));
    return data;
  },

  async getSubscription(email: string) {
    const { data } = await mobileApi.get(
      `customer/get/subscription?email=${encodeURIComponent(email)}&format=json`,
      authConfig(email)
    );
    return data;
  },

  async sendEmailCommunication(email: string, body: unknown) {
    const { data } = await mobileApi.post('reset/email', body, authConfig(email));
    return data;
  },

  async sendEmailOtp(email: string, body: unknown) {
    const { data } = await mobileApi.post('otp/generate', body, authConfig(email));
    return data;
  },

  async emailOtpValidate(oldEmail: string, newEmail: string, body: unknown) {
    const { data } = await mobileApi.post(
      `update/identify?new_email=${encodeURIComponent(newEmail)}&old_email=${encodeURIComponent(oldEmail)}`,
      body,
      authConfig(oldEmail)
    );
    return data;
  },

  async getCustomerTransactions(email: string) {
    const { data } = await mobileApi.get(
      `customers/transactions/get?email=${encodeURIComponent(email)}&sort=trans_date&type=ALL&limit=100`,
      authConfig(email)
    );
    return data;
  },

  async getCoupons(email: string) {
    const { data } = await mobileApi.get(
      `customer/coupons?email=${encodeURIComponent(email)}`,
      authConfig(email)
    );
    return data;
  },

  async getCouponSeries(email: string) {
    const { data } = await mobileApi.get('coupon/series', authConfig(email));
    return data;
  },

  async getPointsHistory(email: string, offset: number) {
    const { data } = await mobileApi.get(
      `customer/points/history?email=${encodeURIComponent(email)}&offset=${offset}`,
      authConfig(email)
    );
    return data;
  },

  async getRewardsTxt(email: string) {
    const { data } = await mobileApi.get(
      'user/reward/brand?label=&sortBy=&orderBy=&filterBy=&language=en',
      authConfig(email)
    );
    return data;
  },
};
