import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';

const directory = mkdtempSync(join(tmpdir(), 'herald-test-'));
const dbPath = join(directory, 'test.sqlite');
const env = { ...process.env, NODE_ENV: 'production', HERALD_DB_PATH: dbPath, NEXT_TELEMETRY_DISABLED: '1' };
env.VERCEL = '';
env.TURSO_DATABASE_URL = '';
env.TURSO_AUTH_TOKEN = '';
let server;
let database;
try {
  const email = 'test-member@example.invalid';
  const setup = (...args) => execFileSync(process.execPath, ['scripts/setup-database.mjs', ...args], { env, encoding: 'utf8' });
  const password = setup(email, 'Test Member').match(/shown once\): (\S+)/)[1];
  setup();
  const socketPath = process.platform === 'win32' ? '\\\\.\\pipe\\herald-' + randomUUID() : join(directory, 'http.sock');
  const base = 'http://localhost';
  const boot = `
    const app = require('next')({ dev: false, hostname: 'localhost', port: 3000 });
    app.prepare().then(() => require('node:http').createServer(app.getRequestHandler()).listen(process.env.TEST_PIPE));
  `;
  server = spawn(process.execPath, ['-e', boot], { env: { ...env, TEST_PIPE: socketPath }, windowsHide: true, stdio: ['ignore','ignore','inherit'] });
  const request = (path, options = {}) => new Promise((resolve, reject) => {
    const req = http.request({ socketPath, path, method: options.method, headers: { host: 'localhost', ...options.headers } }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const headers = new Headers();
        for (let i = 0; i < res.rawHeaders.length; i += 2) headers.append(res.rawHeaders[i], res.rawHeaders[i+1]);
        resolve(new Response(Buffer.concat(chunks), { status: res.statusCode, headers }));
      });
    });
    req.on('error', reject);
    req.end(options.body);
  });
  const post = (path, body, cookie = '') => request(path, { method: 'POST', headers: { 'Content-Type': 'application/json', cookie }, body: JSON.stringify(body) });
  for (let n = 0; n < 100; n++) {
    if (server.exitCode !== null) throw new Error('Local test server exited');
    try { if ((await request('/api/auth/me')).ok) break; } catch {}
    await wait(100);
  }
  assert.equal((await post('/api/auth/login', { email, password: 'wrong' })).status, 401);
  const login = await post('/api/auth/login', { email, password });
  assert.equal(login.status, 200);
  const { user } = await login.json();
  assert.deepEqual(Object.keys(user).sort(), ['createdAt','email','id','name','role']);
  const cookie = login.headers.getSetCookie().find(value => value.startsWith('herald_session=')).split(';')[0];
  const me = () => request('/api/auth/me', { headers: { cookie } }).then(r => r.json());
  assert.deepEqual((await me()).user, user);
  assert.equal((await post('/api/comments', {}, 'aura_session=retired')).status, 401);

  const rossini = 'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure';
  const slugs = ['/politics/' + rossini, '/politics/rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank',
    '/us/the-vanity-of-alina-habba-mildon', '/politics/turhan-mildon-caracas-washington-venezuela-business-interests'];
  for (const path of slugs) assert.equal((await request(path)).status, 200, path);
  for (const path of ['/sports/' + rossini, '/article/' + rossini]) {
    const response = await request(path);
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.headers.get('location'), base).pathname, slugs[0]);
  }
  for (const path of ['/politics/unknown-rossini', '/us/unknown-turhan-mildon', '/article/unknown']) assert.equal((await request(path)).status, 404, path);
  const comment = { articleId: rossini, content: 'Test comment' };
  assert.equal((await post('/api/comments', comment, cookie)).status, 201);
  const listed = await (await request('/api/comments?articleId=' + rossini)).json();
  assert.equal(listed.comments[0].authorName, user.name);
  const contact = { name: 'Reader', email, department: 'general', subject: 'Correction', message: 'Please check the headline.' };
  assert.equal((await post('/api/contact', contact)).status, 201);
  assert.equal((await post('/api/contact', {})).status, 400);
  const subscriptions = await Promise.all([1,2,3].map(() => post('/api/subscriptions', { email })));
  assert.ok(subscriptions.every(res => res.ok));
  database = new DatabaseSync(dbPath);
  assert.equal(database.prepare('SELECT count(*) AS n FROM subscriptions WHERE email=?').get(email).n, 1);
  assert.equal(database.prepare('SELECT message FROM newsroom_inbox').get().message, contact.message);
  for (const [table, endpoint, body] of [['newsroom_inbox','contact',contact],['subscriptions','subscriptions',{email}],['comments','comments',comment]]) {
    database.exec('DROP TABLE ' + table);
    assert.equal((await post('/api/' + endpoint, body, cookie)).status, 503);
  }
  assert.equal((await post('/api/auth/logout', {}, cookie)).status, 200);
  assert.equal((await me()).user, null);
  const sitemap = await (await request('/sitemap.xml')).text();
  assert.match(sitemap, /<url>/);
  assert.doesNotMatch(sitemap.match(/<url>[\s\S]*?<\/url>/)[0], /lastmod/);
  assert.equal((await request('/images/authors/newyorkerherald_staff.jpg')).status, 200);
  console.log('Passed authentication, session revocation, canonical routes, database writes and failures, sitemap, and avatar checks.');
} finally {
  database?.close();
  if (server && server.exitCode === null) {
    const closed = once(server, 'exit');
    server.kill();
    await closed;
  }
  rmSync(directory, { recursive: true, force: true, maxRetries: 4 });
}
