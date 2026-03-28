import { NextResponse } from 'next/server';
import { databaseService } from '../../../lib/services/database';
import { getSessionFromRequest, requireSession } from '../../../lib/auth/mockAuth';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const address = url.searchParams.get('address');
  if (!address) return NextResponse.json({ error: 'address required' }, { status: 400 });

  const profile = await databaseService.getUserProfile(address);
  if (!profile) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(profile);
}

export async function POST(req: Request) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  // Ensure address matches session
  if (!body.address) body.address = session.address;

  try {
    const success = await databaseService.setUserProfile(body);
    return NextResponse.json({ success });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
