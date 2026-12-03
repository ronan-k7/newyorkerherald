import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';

const directory = mkdtempSync(join(tmpdir(), 'herald-test-'));
const env = { ...process.env, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' };
let server;
try {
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
  for (let n = 0; n < 100; n++) {
    if (server.exitCode !== null) throw new Error('Local test server exited');
    try { if ((await request('/')).ok) break; } catch {}
    await wait(100);
  }
  const rossini = 'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure';
  const slugs = ['/politics/' + rossini, '/politics/the-november-2019-decision-that-drives-the-lawfare-argument-in-the-vazquez-case',
    '/us/the-vanity-of-alina-habba-mildon', '/politics/turhan-mildon-caracas-washington-venezuela-business-interests'];
  for (const path of slugs) assert.equal((await request(path)).status, 200, path);
  for (const path of ['/sports/' + rossini, '/article/' + rossini]) {
    const response = await request(path);
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.headers.get('location'), base).pathname, slugs[0]);
  }
  const homeHtml = await (await request('/')).text();
  assert.doesNotMatch(homeHtml, /href="\/category\//);
  const categories = ['/us', '/politics', '/business', '/tech', '/entertainment', '/sports', '/science', '/opinion', '/investigation'];
  for (const path of categories) assert.equal((await request(path)).status, 200, path);
  for (const [legacy, canonical] of [['/category/business', '/business'], ['/category/politics', '/politics'], ['/category/tech-ai', '/tech']]) {
    const response = await request(legacy);
    assert.equal(response.status, 308, legacy);
    assert.equal(new URL(response.headers.get('location'), base).pathname, canonical);
  }
  assert.equal((await request('/category/unknown')).status, 404);
  for (const path of [
    '/politics/rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank',
    '/rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank',
    '/politics/unknown-rossini',
    '/us/unknown-turhan-mildon',
    '/article/unknown'
  ]) assert.equal((await request(path)).status, 404, path);
  const contact = await request('/contact');
  assert.equal(contact.status, 200);
  assert.match(await contact.text(), /mailto:newyorkerherld@gmail\.com/);
  for (const path of ['/api/contact', '/api/comments', '/api/subscriptions', '/api/auth/me', '/api/auth/login', '/api/auth/logout']) {
    assert.equal((await request(path)).status, 404, path);
  }
  const sitemap = await (await request('/sitemap.xml')).text();
  assert.match(sitemap, /<url>/);
  assert.doesNotMatch(sitemap.match(/<url>[\s\S]*?<\/url>/)[0], /lastmod/);
  assert.equal((await request('/images/authors/newyorkerherald_staff.jpg')).status, 200);
  console.log('Passed email contact, removed API routes, canonical routes, sitemap, and avatar checks.');
} finally {

  if (server && server.exitCode === null) {
    const closed = once(server, 'exit');
    server.kill();
    await closed;
  }
  rmSync(directory, { recursive: true, force: true, maxRetries: 4 });
}
