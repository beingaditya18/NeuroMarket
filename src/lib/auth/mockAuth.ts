import crypto from 'crypto';

const SECRET = process.env.NEXTAUTH_SECRET || 'development_secret';

export function createSessionToken(address: string) {
  const ts = Date.now().toString();
  const payload = `${address}:${ts}`;
  const hmac = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
  return Buffer.from(`${payload}:${hmac}`).toString('base64');
}

export function verifySessionToken(token: string): { address: string } | null {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    const parts = decoded.split(':');
    if (parts.length < 3) return null;
    const address = parts[0];
    const ts = parts[1];
    const hmac = parts.slice(2).join(':');
    const payload = `${address}:${ts}`;
    const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(hmac))) return null;
    // Optional: check expiry (e.g., 24h)
    const age = Date.now() - Number(ts);
    if (age > 24 * 3600 * 1000) return null;
    return { address: String(address) };
  } catch (e) {
    return null;
  }
}

export async function getSessionFromRequest(req: Request) {
  // Prefer Authorization header bearer token
  const auth = req.headers.get('authorization') || req.headers.get('Authorization');
  if (auth && auth.startsWith('Bearer ')) {
    const token = auth.slice('Bearer '.length).trim();
    const verified = verifySessionToken(token);
    if (verified) return { address: verified.address };
  }

  // Fallback: simple mock session: read wallet address from header `x-wallet-address`
  const addr = req.headers.get('x-wallet-address');
    if (!addr) return null;
  return { address: String(addr) };
}

export function requireSession(session: any) {
  if (!session || !session.address) {
    const err: any = new Error('Unauthorized');
    err.status = 401;
    throw err;
  }
}
