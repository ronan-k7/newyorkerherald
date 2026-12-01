import { NextResponse } from 'next/server';
import { authenticate, cookieName, sessionSeconds } from '@/lib/memberSession';

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (typeof data?.email !== 'string' || typeof data.password !== 'string' || !data.password || data.password.length > 1024) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
  try {
    const session = await authenticate(data.email.trim().toLowerCase(), data.password);
    if (!session) return NextResponse.json({ success: false }, { status: 401 });
    const response = NextResponse.json({ success: true, user: session.user });
    response.cookies.set(cookieName, session.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: sessionSeconds });
    response.cookies.delete('aura_session');
    return response;
  } catch {
    return NextResponse.json({ success: false }, { status: 503 });
  }
}
