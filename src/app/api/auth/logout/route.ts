import { NextResponse } from 'next/server';
import { cookieName, endSession } from '@/lib/memberSession';

export async function POST() {
  try {
    await endSession();
    const response = NextResponse.json({ success: true });
    response.cookies.delete(cookieName);
    response.cookies.delete('aura_session');
    return response;
  } catch {
    return NextResponse.json({ success: false }, { status: 503 });
  }
}
