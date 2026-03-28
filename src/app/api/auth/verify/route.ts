import { NextResponse } from 'next/server';
import walletAuth from '../../../../lib/auth/walletAuth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const address = body?.address;
    const signature = body?.signature;
    if (!address || !signature) {
      return NextResponse.json({ error: 'address and signature required' }, { status: 400 });
    }

    // Recreate the message from the stored nonce
    const pending = walletAuth.getPendingNonce(address);
    if (!pending) {
      return NextResponse.json({ error: 'no pending nonce for address' }, { status: 400 });
    }
    const message = walletAuth.buildSignMessage(address, pending);
    const result = walletAuth.verifySignedMessage(address, message, signature);
    if (!result) {
      return NextResponse.json({ error: 'invalid signature' }, { status: 401 });
    }
    return NextResponse.json({ token: result.token, address: result.address });
  } catch (e) {
    return NextResponse.json({ error: 'invalid request' }, { status: 400 });
  }
}
