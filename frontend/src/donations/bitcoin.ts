import { createHash } from 'node:crypto';
import { bech32, bech32m, createBase58check } from '@scure/base';

const base58check = createBase58check((bytes: Uint8Array) => createHash('sha256').update(bytes).digest());

function isBitcoinAddress(address: string): boolean {
  if (address.length > 90) return false;

  try {
    if (/^bc1/i.test(address)) {
      const segwit = bech32.decodeUnsafe(address);
      if (segwit) {
        const [version, ...words] = segwit.words;
        const length = bech32.fromWords(words).length;
        return segwit.prefix === 'bc' && version === 0 && (length === 20 || length === 32);
      }

      const taproot = bech32m.decode(address);
      const [version, ...words] = taproot.words;
      return taproot.prefix === 'bc' && version === 1 && bech32m.fromWords(words).length === 32;
    }

    const [version, ...hash] = base58check.decode(address);
    return hash.length === 20 && (version === 0x00 || version === 0x05);
  } catch {
    return false;
  }
}

export function bitcoinDonation(value: string | undefined) {
  const address = value?.trim();
  if (!address) return undefined;

  if (!isBitcoinAddress(address)) {
    throw new Error('PUBLIC_DONATION_BTC_ADDRESS must be a valid Bitcoin mainnet receiving address.');
  }

  return { address, uri: `bitcoin:${address}` };
}
