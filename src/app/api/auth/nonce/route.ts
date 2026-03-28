import { NextResponse } from 'next/server';
import walletAuth from '../../../../lib/auth/walletAuth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const address = body?.address;
    if (!address || typeof address !== 'string') {
      return NextResponse.json({ error: 'address required' }, { status: 400 });
    }
    const { nonce, message, expires } = walletAuth.createNonceForAddress(address);
    return NextResponse.json({ nonce, message, expires });
  } catch (e) {
    return NextResponse.json({ error: 'invalid request' }, { status: 400 });
  }
}
