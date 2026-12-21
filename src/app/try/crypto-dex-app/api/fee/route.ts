import { web } from '../../../../../server/dex-fee.mjs';

// Base Sepolia only. The service checks the request, caps, balance and gift size on the server.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

function refuse(status: number, why: string) {
  return Response.json({ ok: false, why }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function serve(request: Request) {
  try {
    const reply = await web(request);
    // A server failure is not evidence of an empty wallet. Keep signer and RPC details private.
    return reply.status >= 500 ? refuse(502, 'no-answer') : reply;
  } catch {
    return refuse(502, 'no-answer');
  }
}

export const GET = serve;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) {
    return refuse(403, 'origin');
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return refuse(415, 'bad-request');
  }
  const length = Number(request.headers.get('content-length') ?? -1);
  if (!Number.isSafeInteger(length) || length < 1 || length > 2000) return refuse(400, 'bad-request');
  return serve(request);
}
