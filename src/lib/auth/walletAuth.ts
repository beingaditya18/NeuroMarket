import { createSessionToken } from '../auth/mockAuth';
import { verifyMessage } from 'ethers';

type NonceEntry = { nonce: string; expires: number };

const nonces: Map<string, NonceEntry> = new Map();

function genNonce() {
  return Math.floor(Math.random() * 1e9).toString(36);
}

export function buildSignMessage(address: string, nonce: string) {
  const issuedAt = new Date().toISOString();
  // Minimal EIP-4361-like message for demo use
  return `NeuroMarket wants you to sign in\nAddress: ${address}\nNonce: ${nonce}\nIssued At: ${issuedAt}`;
}

export function createNonceForAddress(address: string) {
  const nonce = genNonce();
  const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
  nonces.set(address.toLowerCase(), { nonce, expires });
  const message = buildSignMessage(address, nonce);
  return { nonce, message, expires };
}

export function verifySignedMessage(address: string, message: string, signature: string) {
  try {
    const recovered = verifyMessage(message, signature);
    if (recovered.toLowerCase() !== address.toLowerCase()) return null;
    const entry = nonces.get(address.toLowerCase());
    if (!entry) return null;
    if (Date.now() > entry.expires) {
      nonces.delete(address.toLowerCase());
      return null;
    }
    // ensure nonce is present in message
    if (!message.includes(entry.nonce)) return null;
    // consume nonce
    nonces.delete(address.toLowerCase());
    // issue session token
    const token = createSessionToken(address);
    return { address, token };
  } catch (e) {
    return null;
  }
}

export function getPendingNonce(address: string) {
  const entry = nonces.get(address.toLowerCase());
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    nonces.delete(address.toLowerCase());
    return null;
  }
  return entry.nonce;
}

export function clearNonce(address: string) {
  nonces.delete(address.toLowerCase());
}

export default {
  createNonceForAddress,
  verifySignedMessage,
  getPendingNonce,
  clearNonce,
  buildSignMessage,
};
