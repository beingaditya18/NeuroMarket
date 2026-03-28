import { NextResponse } from 'next/server';
import { createSessionToken } from '../../../../lib/auth/mockAuth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const address = body?.address;
    if (!address) return NextResponse.json({ error: 'address required' }, { status: 400 });

    const token = createSessionToken(address);
    return NextResponse.json({ token });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'failed' }, { status: 500 });
  }
}
