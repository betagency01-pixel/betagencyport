import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Called once a day by Vercel (see vercel.json). Supabase pauses free databases that go
// unused for about a week, which takes the dashboard down. Returns no data.
export async function GET() {
  try {
    await db().query('select 1');
    return Response.json({ ok: true });
  } catch (e) {
    console.error('keepalive failed', e.message);
    return Response.json({ ok: false }, { status: 503 });
  }
}
