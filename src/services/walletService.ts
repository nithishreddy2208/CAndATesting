import { walletApi } from './apiClient';

export const walletService = {
  async appleWallet(extId: string) {
    const { data } = await walletApi.get(
      `wallet?barcodeText=${extId}&barcodeFullText=${extId}&cardType=APPLE&type=LOYALTY&memberId=${extId}`
    );
    return data;
  },

  async googleWallet(extId: string) {
    const { data } = await walletApi.get(
      `wallet?barcodeText=${extId}&barcodeFullText=${extId}&cardType=GOOGLE&type=LOYALTY&memberId=${extId}`
    );
    return data;
  },
};
