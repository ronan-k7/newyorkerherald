import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { cookies } from 'next/headers';
import { query } from './database.mjs';
import type { UserAccount } from '@/types/news';

const derive = promisify(scrypt);
export const cookieName = 'herald_session';
export const sessionSeconds = 7 * 86400;
const digest = (token: string) => createHash('sha256').update(token).digest('hex');
const publicFields = 'id, email, name, role, createdAt';

export async function authenticate(email: string, password: string) {
  const [record] = await query('SELECT ' + publicFields + ', passwordHash FROM accounts WHERE email = ?', [email]);
  const [salt, hash] = (record?.passwordHash ?? 'unregistered:').split(':');
  const derived = await derive(password, salt, 64) as Buffer;
  const expected = Buffer.from(hash, 'hex');
  if (expected.length !== derived.length || !timingSafeEqual(expected, derived)) return null;
  const { id, name, role, createdAt } = record;
  const user: UserAccount = { id, email: record.email, name, role, createdAt };
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + sessionSeconds * 1000).toISOString();
  await query('DELETE FROM sessions WHERE expiresAt <= ?', [new Date().toISOString()]);
  await query('INSERT INTO sessions VALUES (?, ?, ?)', [digest(token), id, expires]);
  return { user, token };
}

export async function sessionUser(): Promise<UserAccount | null> {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const [user] = await query('SELECT ' + publicFields + ' FROM accounts JOIN sessions ON accounts.id = sessions.accountId WHERE digest = ? AND expiresAt > ?', [digest(token), new Date().toISOString()]);
  return user as UserAccount || null;
}

export async function endSession() {
  const token = (await cookies()).get(cookieName)?.value;
  if (token) await query('DELETE FROM sessions WHERE digest = ?', [digest(token)]);
}
