import { keccak_256 } from '@noble/hashes/sha3.js';
import { base58, hex } from '@scure/base';

export function solanaDonation(value: string | undefined) {
  const address = value?.trim();
  if (!address) return undefined;

  const key = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address) ? base58.decode(address) : undefined;
  if (key?.length !== 32 || !key.some((byte: number) => byte !== 0)) {
    throw new Error('PUBLIC_DONATION_SOL_ADDRESS must be a valid Solana receiving address.');
  }

  return { address, uri: `solana:${address}` };
}

export function ethereumDonation(value: string | undefined) {
  const input = value?.trim();
  if (!input) return undefined;

  if (!/^0x[0-9a-fA-F]{40}$/.test(input) || /^0x0{40}$/.test(input)) {
    throw new Error('PUBLIC_DONATION_ETH_ADDRESS must be a valid Ethereum receiving address.');
  }

  const digits = input.slice(2);
  const lower = digits.toLowerCase();
  const hash = hex.encode(keccak_256(new TextEncoder().encode(lower)));
  const checksum = Array.from(lower, (digit, index) =>
    Number.parseInt(hash[index], 16) >= 8 ? digit.toUpperCase() : digit).join('');
  if (digits !== lower && digits !== digits.toUpperCase() && digits !== checksum) {
    throw new Error('PUBLIC_DONATION_ETH_ADDRESS has an invalid Ethereum address checksum.');
  }

  const address = `0x${checksum}`;
  return { address, uri: `ethereum:${address}@1` };
}
