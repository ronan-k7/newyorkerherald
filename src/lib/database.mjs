import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

let local;
export async function query(sql, args = []) {
  const remote = process.env.TURSO_DATABASE_URL;
  if (!remote) {
    if (process.env.VERCEL || (process.env.NODE_ENV === 'production' && !process.env.HERALD_DB_PATH)) {
      throw new Error('Configure a durable database before enabling writes');
    }
    if (!local) {
      const { DatabaseSync } = await import('node:sqlite');
      const path = resolve(process.env.HERALD_DB_PATH || '.herald-data/site.sqlite');
      mkdirSync(dirname(path), { recursive: true });
      local = new DatabaseSync(path);
      local.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;');
    }
    return local.prepare(sql).all(...args);
  }

  const url = new URL(remote.replace(/^(?:libsql|turso):/, 'https:'));
  if (url.protocol !== 'https:' || !process.env.TURSO_AUTH_TOKEN) throw new Error('Invalid database configuration');
  const response = await fetch(new URL('/v2/pipeline', url), {
    method: 'POST',
    cache: 'no-store',
    headers: { Authorization: 'Bearer ' + process.env.TURSO_AUTH_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({ requests: [
      { type: 'execute', stmt: { sql, args: args.map(value => ({ type: 'text', value: String(value) })) } },
      { type: 'close' }
    ] }),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('Database unavailable');
  const [reply] = (await response.json()).results;
  if (reply.type !== 'ok') throw new Error('Database statement failed');
  const { cols, rows } = reply.response.result;
  return rows.map(row => Object.fromEntries(cols.map((col, i) => [col.name, row[i].value ?? null])));
}
