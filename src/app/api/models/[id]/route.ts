import { NextResponse } from 'next/server';
import { databaseService } from '../../../../lib/services/database';
import { getSessionFromRequest } from '../../../../lib/auth/mockAuth';

export async function GET(req: any, { params }: any) {
  const model = await databaseService.getModel(params.id);
  if (!model) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(model);
}

export async function PUT(req: any, { params }: any) {
  const session = await getSessionFromRequest(req as Request);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const existing = await databaseService.getModel(params.id);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (existing.creator !== session.address) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const updated = { ...existing, ...body, id: existing.id };
  try {
    const success = await databaseService.setModel(updated as any);
    return NextResponse.json({ success });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(req: any, { params }: any) {
  const session = await getSessionFromRequest(req as Request);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const model = await databaseService.getModel(params.id);
  if (!model) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (model.creator !== session.address) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  // Soft-delete by marking inactive
  model.isActive = false;
  const success = await databaseService.setModel(model);
  return NextResponse.json({ success });
}
