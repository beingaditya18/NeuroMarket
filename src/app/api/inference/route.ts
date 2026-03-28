import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionFromRequest } from '../../../lib/auth/mockAuth';

const InferenceSchema = z.object({
  modelId: z.string().min(1),
  input: z.any(),
});

export async function POST(req: Request) {
  try {
    // Require auth
    const session = await getSessionFromRequest(req);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const parsed = InferenceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const { modelId, input } = parsed.data;

    // If HUGGING_FACE_API_KEY is configured, forward to HF Inference API
    const HF_KEY = process.env.HUGGING_FACE_API_KEY;
    if (HF_KEY) {
      try {
        const hfRes = await fetch(`https://api-inference.huggingface.co/models/${encodeURIComponent(
          modelId
        )}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${HF_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ inputs: input }),
        });

        const data = await hfRes.json();
        return NextResponse.json({ success: true, source: 'huggingface', data });
      } catch (err: any) {
        // Fallback to mock on errors
        console.warn('Hugging Face inference failed:', err);
      }
    }

    // Mock inference response
    const mockOutput = {
      output: typeof input === 'string' ? `Echo: ${input}` : { echoed: input },
      confidence: 0.95,
      modelId,
      user: session.address,
    };

    return NextResponse.json({ success: true, source: 'mock', data: mockOutput });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'inference failed' }, { status: 500 });
  }
}
