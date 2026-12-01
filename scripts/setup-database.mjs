import { randomBytes, randomUUID, scryptSync } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { query } from '../src/lib/database.mjs';

const schemas = [
  'CREATE TABLE IF NOT EXISTS accounts (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL COLLATE NOCASE, name TEXT NOT NULL, role TEXT NOT NULL, createdAt TEXT NOT NULL, passwordHash TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, accountId TEXT NOT NULL, expiresAt TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, articleId TEXT NOT NULL, payload TEXT NOT NULL, createdAt TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS comments_by_article ON comments(articleId, createdAt)',
  'CREATE TABLE IF NOT EXISTS subscriptions (email TEXT PRIMARY KEY COLLATE NOCASE, frequency TEXT NOT NULL, subscribedAt TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS newsroom_inbox (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, department TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL, receivedAt TEXT NOT NULL)'
];
for (const sql of schemas) await query(sql);
const readLegacy = async name => JSON.parse(await readFile(new URL('../src/data/db/' + name + '.json', import.meta.url), 'utf8'));
for (const item of await readLegacy('subscriptions')) {
  await query('INSERT INTO subscriptions VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING', [item.email.trim().toLowerCase(), item.frequency || 'daily', item.subscribedAt]);
}
for (const [articleId, comments] of Object.entries(await readLegacy('comments'))) {
  for (const item of comments) await query('INSERT INTO comments VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING', [item.id, articleId, JSON.stringify(item), item.createdAt]);
}
const [email, name] = process.argv.slice(2);
if (email || name) {
  if (!email || !name) throw new Error('Supply both email and display name to create a member');
  const password = randomBytes(24).toString('base64url');
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  await query('INSERT INTO accounts VALUES (?, ?, ?, ?, ?, ?)', [randomUUID(), email.trim().toLowerCase(), name, 'Member', new Date().toISOString(), salt + ':' + hash]);
  console.log('New member password (shown once):', password);
}
console.log('Database ready.');
