import { NextResponse } from 'next/server';
import { databaseService } from '../../../lib/services/database';
import { ipfsService } from '../../../lib/services/ipfs';
import { getSessionFromRequest } from '../../../lib/auth/mockAuth';

export async function GET(req: Request) {
  // Return recent models with minimal detail
  const ids = await databaseService.getRecentModels(50);
  const items = await Promise.all(ids.map(id => databaseService.getModel(id)));
  return NextResponse.json(items.filter(Boolean));
}

export async function POST(req: Request) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();

  try {
    // If package present, upload to IPFS first
    if (body.package) {
      const upload = await ipfsService.uploadModel(body.package);
      if (!upload.success) throw new Error(upload.error || 'IPFS upload failed');
      body.ipfsHash = upload.ipfsHash;
      body.modelSize = upload.size || body.modelSize || 0;
    }

    // Attach creator
    if (!body.creator) body.creator = session.address;

    const success = await databaseService.setModel(body);
    return NextResponse.json({ success });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
