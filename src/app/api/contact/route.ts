import { randomUUID } from 'node:crypto';
import { query } from '@/lib/database.mjs';

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const fields = ['name', 'email', 'department', 'subject', 'message'];
  const limits = [200, 254, 80, 300, 10000];
  if (!fields.every((key, i) => typeof data?.[key] === 'string' && data[key].trim() && data[key].length <= limits[i]) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    return Response.json({ success: false, message: 'Check the contact fields and message length.' }, { status: 400 });
  }
  try {
    await query('INSERT INTO newsroom_inbox VALUES (?, ?, ?, ?, ?, ?, ?)', [randomUUID(), ...fields.map(key => data[key].trim()), new Date().toISOString()]);
    return Response.json({ success: true }, { status: 201 });
  } catch {
    return Response.json({ success: false }, { status: 503 });
  }
}
