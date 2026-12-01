import { sessionUser } from '@/lib/memberSession';

export async function GET() {
  try {
    return Response.json({ user: await sessionUser() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ user: null }, { status: 503 });
  }
}
