import assert from 'node:assert/strict';
import test from 'node:test';
import { base58 } from '@scure/base';
import { bitcoinDonation } from '../src/donations/bitcoin.ts';
import { ethereumDonation, solanaDonation } from '../src/donations/payment.ts';

// BIP 350 uses these addresses as checksum and witness program test vectors.
const nativeSegwit = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
const testnetSegwit = 'tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sl5k7';
const taproot = 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0';
const legacy = '1BoatSLRHtKNngkdXEeobR76b53LETtpyT';

test('leaves donations disabled when the address is missing or blank', () => {
  for (const payment of [bitcoinDonation, solanaDonation, ethereumDonation]) {
    assert.equal(payment(undefined), undefined);
    assert.equal(payment('  '), undefined);
  }
});

test('produces an amount-free URI from the validated mainnet address', () => {
  for (const address of [nativeSegwit, nativeSegwit.toUpperCase(), taproot, legacy]) {
    assert.deepEqual(bitcoinDonation(` ${address} `), { address, uri: `bitcoin:${address}` });
  }
});

test('rejects invalid checksums and non-address settings', () => {
  for (const address of [`${nativeSegwit.slice(0, -1)}q`, `${legacy.slice(0, -1)}X`, `bitcoin:${nativeSegwit}`, 'https://example.test']) {
    assert.throws(() => bitcoinDonation(address), /valid Bitcoin mainnet receiving address/);
  }
});

test('rejects Bitcoin testnet addresses', () => {
  assert.throws(() => bitcoinDonation(testnetSegwit), /valid Bitcoin mainnet receiving address/);
});

test('requires a 32-byte Solana address and builds a native SOL payment URI', () => {
  const address = base58.encode(new Uint8Array(32).fill(7));
  assert.deepEqual(solanaDonation(` ${address} `), { address, uri: `solana:${address}` });
  assert.throws(() => solanaDonation(base58.encode(new Uint8Array(31).fill(7))), /valid Solana receiving address/);
  assert.throws(() => solanaDonation('1'.repeat(32)), /valid Solana receiving address/);
  assert.throws(() => solanaDonation(`solana:${address}`), /valid Solana receiving address/);
});

test('checks Ethereum address case and encodes mainnet chain ID', () => {
  // ERC-55 checksum test vector.
  const address = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed';
  const payment = { address, uri: `ethereum:${address}@1` };
  assert.deepEqual(ethereumDonation(address), payment);
  assert.deepEqual(ethereumDonation(address.toLowerCase()), payment);
  assert.throws(() => ethereumDonation(address.replace('5aA', '5AA')), /invalid Ethereum address checksum/);
  assert.throws(() => ethereumDonation(`0x${'0'.repeat(40)}`), /valid Ethereum receiving address/);
  assert.throws(() => ethereumDonation(testnetSegwit), /valid Ethereum receiving address/);
});
