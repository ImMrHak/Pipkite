import { bitcoinDonation } from './bitcoin';
import { ethereumDonation, solanaDonation } from './payment';

export const donationCoins = [
  { code: 'btc', symbol: 'BTC', payment: bitcoinDonation(import.meta.env.PUBLIC_DONATION_BTC_ADDRESS) },
  { code: 'sol', symbol: 'SOL', payment: solanaDonation(import.meta.env.PUBLIC_DONATION_SOL_ADDRESS) },
  { code: 'eth', symbol: 'ETH', payment: ethereumDonation(import.meta.env.PUBLIC_DONATION_ETH_ADDRESS) },
] as const;
