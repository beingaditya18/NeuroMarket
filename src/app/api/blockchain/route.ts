import { NextResponse } from 'next/server';
import { blockchainService } from '../../../lib/services/blockchain';
import { getSessionFromRequest } from '../../../lib/auth/mockAuth';

export async function POST(req: Request) {
  const body = await req.json();
  const action = body.action;

  // session may be required for some actions
  const session = await getSessionFromRequest(req);

  try {
    if (action === 'connectWallet') {
      const address = body.address;
      const wallet = await blockchainService.connectWallet(address);
      return NextResponse.json({ success: true, wallet });
    }

    if (action === 'disconnectWallet') {
      const address = body.address;
      const ok = await blockchainService.disconnectWallet(address);
      return NextResponse.json({ success: ok });
    }

    if (action === 'submitTransaction') {
      if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      const tx = body.tx;
      const result = await blockchainService.submitTransaction(tx);
      return NextResponse.json(result);
    }

    if (action === 'getTransaction') {
      const hash = body.hash;
      const tx = await blockchainService.getTransaction(hash);
      return NextResponse.json(tx);
    }

    if (action === 'getStats') {
      const stats = await blockchainService.getNetworkStats();
      return NextResponse.json(stats);
    }

    return NextResponse.json({ error: 'unknown action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
