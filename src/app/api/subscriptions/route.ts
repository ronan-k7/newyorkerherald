import { query } from '@/lib/database.mjs';

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ success: false, message: 'Invalid email' }, { status: 400 });
  }
  try {
    await query('INSERT INTO subscriptions VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING', [email, 'daily', new Date().toISOString()]);
    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false }, { status: 503 });
  }
}
