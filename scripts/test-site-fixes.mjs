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
    '/opinion/wanda-vazquez-challenged-federal-prosecutors-over-disputed-allegations-at-sentencing',
    '/opinion/anuel-aa-pardon-and-court-record-behind-lawfare-debate',
    '/us/the-vanity-of-alina-habba-mildon', '/politics/turhan-mildon-caracas-washington-venezuela-business-interests'];
  for (const path of slugs) assert.equal((await request(path)).status, 200, path);
  const ed4Html = await (await request('/opinion/anuel-aa-pardon-and-court-record-behind-lawfare-debate')).text();
  assert.doesNotMatch(ed4Html, /docket/i);
  assert.doesNotMatch(ed4Html, /https:\/\/en\.wikipedia\.org\/wiki\/Anuel_AA/);
  assert.match(ed4Html, /https:\/\/en\.wikipedia\.org\/wiki\/Julio_Herrera_Velutini/);
  assert.match(ed4Html, /https:\/\/en\.wikipedia\.org\/wiki\/Wanda_V%C3%A1zquez_Garced/);
  assert.match(ed4Html, /3:25-cr-00297/);
  assert.match(ed4Html, /3:25-cr-00296/);
  assert.match(ed4Html, /\/images\/news\/editorial4-julio-herrera-velutini\.webp/);
  assert.match(ed4Html, /\/images\/news\/editorial4-wanda-vazquez-garced\.webp/);
  const ed4Main = ed4Html.match(/<main[\s\S]*<\/main>/)?.[0] || '';
  assert.doesNotMatch(ed4Main, /anuel-aa-pardon-court-record/);
  assert.equal((await request('/images/news/editorial4-julio-herrera-velutini.webp')).status, 200);
  assert.equal((await request('/images/news/editorial4-wanda-vazquez-garced.webp')).status, 200);
  assert.equal((await request('/images/news/anuel-aa-pardon-court-record.webp')).status, 200);
  const ed4InternalHrefs = [...new Set([...ed4Html.matchAll(/href="(\/[^"#]*)"/g)].map(m => m[1]))].filter(p => !p.startsWith('/_next/'));
  for (const href of ed4InternalHrefs) {
    assert.equal((await request(href)).status, 200, `Editorial 4 internal href ${href}`);
  }
  const breadcrumbHtml = ed4Html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0] || '';
  assert.doesNotMatch(breadcrumbHtml, /Courts &amp; Accountability/);
  const courtsHtml = await (await request('/courts')).text();
  assert.doesNotMatch(courtsHtml, /anuel-aa-pardon-and-court-record-behind-lawfare-debate/);
  const opinionHtml = await (await request('/opinion')).text();
  assert.match(opinionHtml, /anuel-aa-pardon-and-court-record-behind-lawfare-debate/);
  assert.match(opinionHtml, /\/images\/news\/anuel-aa-pardon-court-record\.webp/);
  for (const path of ['/sports/' + rossini, '/article/' + rossini]) {
    const response = await request(path);
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.headers.get('location'), base).pathname, slugs[0]);
  }
  const homeHtml = await (await request('/')).text();
  assert.match(homeHtml, /\/images\/news\/anuel-aa-pardon-court-record\.webp/);
  assert.doesNotMatch(homeHtml, /href="\/category\//);
  assert.doesNotMatch(homeHtml, /href="\/(sports|entertainment|science|investigation|tech)(\/|")/);
  assert.doesNotMatch(homeHtml, /sovereign compute clusters/);
  const categories = ['/us', '/politics', '/business', '/courts', '/opinion'];
  for (const path of categories) assert.equal((await request(path)).status, 200, path);
  for (const [legacy, canonical] of [['/category/business', '/business'], ['/category/politics', '/politics'], ['/tech', '/business'], ['/category/tech-ai', '/business']]) {
    const response = await request(legacy);
    assert.equal(response.status, 308, legacy);
    assert.equal(new URL(response.headers.get('location'), base).pathname, canonical);
  }
  for (const retired of [
    '/sports',
    '/entertainment',
    '/science',
    '/investigation',
    '/investigation/audit-reveals-410m-misallocated-in-nyc-emergency-shelter-contracts-as-comptroller-demands-clawback',
    '/investigation/doj-prosecutor-overseeing-trump-foes-probe-abruptly-resigns',
    '/investigation/the-ai-power-crunch-how-surging-data-center-demand-and-grid-congestion-are-testing-america-s-energy-capacity',
    '/investigation/investigation-trump-directs-doj-to-probe-incoming-democrats',
  ]) assert.equal((await request(retired)).status, 410, retired);
  assert.equal((await request('/category/unknown')).status, 404);
  for (const path of [
    '/politics/rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank',
    '/rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank',
    '/politics/unknown-rossini',
    '/us/unknown-turhan-mildon',
    '/article/unknown'
  ]) assert.equal((await request(path)).status, 404, path);
  const stdHtml = await (await request('/politics/chuck-schumer-announces-2028-retirement-at-world-trade-center')).text();
  assert.doesNotMatch(stdHtml, /Congressional testimony scheduled for later this month/);
  assert.doesNotMatch(stdHtml, /Newyorkerherald Photojournalism Syndicate/);
  const scotusHtml = await (await request('/politics/supreme-court-weighs-title-ix-workplace-protections-in-crowther-arguments')).text();
  assert.match(scotusHtml, /Primary Records/);
  assert.match(scotusHtml, /https:\/\/www\.supremecourt\.gov\/docket\/docketfiles\/html\/public\/25-183\.html/);
  const contact = await request('/contact');
  assert.equal(contact.status, 200);
  assert.match(await contact.text(), /mailto:newyorkerherald@gmail\.com/);
  for (const path of ['/api/contact', '/api/comments', '/api/subscriptions', '/api/auth/me', '/api/auth/login', '/api/auth/logout']) {
    assert.equal((await request(path)).status, 404, path);
  }
  const sitemap = await (await request('/sitemap.xml')).text();
  assert.match(sitemap, /<url>/);
  assert.doesNotMatch(sitemap.match(/<url>[\s\S]*?<\/url>/)[0], /lastmod/);
  assert.doesNotMatch(sitemap, /\/(sports|entertainment|science|investigation)\//);
  const newsSitemap = await (await request('/news-sitemap.xml')).text();
  assert.doesNotMatch(newsSitemap, /\/(sports|entertainment|science|investigation)\//);
  assert.doesNotMatch(newsSitemap, /audit-reveals-410m-misallocated/);
  assert.equal((await request('/images/authors/newyorkerherald_staff.jpg')).status, 200);
  // Dec 15 transparency, consolidation, source separation, timestamp & crawlability fixes
  for (const [upper, lower] of [['/Politics', '/politics'], ['/POLITICS', '/politics'], ['/author/staff', '/author/editorial-board']]) {
    const res = await request(upper);
    assert.equal(res.status, 308, upper);
    assert.equal(new URL(res.headers.get('location'), base).pathname, lower);
  }
  const authorHtml = await (await request('/author/editorial-board')).text();
  assert.doesNotMatch(authorHtml, /250\+ Dispatches/);
  assert.doesNotMatch(authorHtml, /National Press Club/);
  assert.doesNotMatch(authorHtml, /Columbia School of Journalism/);
  assert.match(authorHtml, /Courts &amp; Politics/);
  const potomacHtml = await (await request('/courts/judge-keeps-east-potomac-park-golf-course-open')).text();
  assert.match(potomacHtml, /Primary Records &amp; Official Sources/);
  assert.match(potomacHtml, /clearinghouse-umich-production\.s3\.amazonaws\.com\/media\/doc\/175239\.pdf/);
  assert.match(potomacHtml, /Sources &amp; Further Reading/);
  const milwaukeeHtml = await (await request('/courts/milwaukee-dawah-center-attack-investigation-food-bank')).text();
  assert.match(milwaukeeHtml, /Primary Records &amp; Official Sources/);
  assert.match(milwaukeeHtml, /mkepdpio\.org/);
  const overtonHtml = await (await request('/politics/white-house-withdraws-heidi-overton-nomination-to-lead-fda')).text();
  assert.match(overtonHtml, /Sources &amp; Further Reading/);
  assert.match(overtonHtml, /cbsnews\.com/);
  const raskinHtml = await (await request('/politics/house-democrats-expand-probe-into-donald-trump-jr-1789-capital-venture-fund')).text();
  assert.match(raskinHtml, /Primary Records &amp; Official Sources/);
  assert.match(raskinHtml, /democrats-judiciary\.house\.gov/);
  const khayaHtml = await (await request('/opinion/why-the-supreme-court-must-preserve-state-authority-in-khaya-v-cook-county')).text();
  assert.match(khayaHtml, /Primary Records &amp; Official Sources/);
  assert.match(khayaHtml, /supremecourt\.gov\/docket\/docketfiles\/html\/public\/25-238\.html/);
  assert.match(stdHtml, /Sources &amp; Further Reading/);
  for (const newlyRetired of [
    '/business/wall-street-braces-as-sec-finalizes-stringent-liquidity-rules-for-1-7t-private-credit-funds',
    '/politics/governor-hochul-and-legislative-leaders-unveil-emergency-3-2b-transit-bailout-and-subway-safety-pact',
    '/us/nyc-city-council-passes-landmark-commercial-rent-stabilization-bill-small-business-protections',
    '/tech/new-york-state-launches-empire-ai-supercomputing-cluster-at-suny-buffalo-open-to-public-researchers',
    '/business/anthropic-debuts-on-new-york-stock-exchange-in-historic-1-5-trillion-ipo',
    '/opinion/why-new-yorks-affordability-crisis-requires-bold-action-on-commercial-rent-and-housing-supply',
    '/us/deadly-brooklyn-building-collapse-sparks-massive-rescue-operation',
    '/us/nyc-orders-emergency-sweeps-160-construction-sites-fatal-flatbush-collapse',
    '/us/seven-states-pass-major-constitutional-ballot-amendments',
    '/business/university-engineering-co-op-students-earn-record-99-5m-as-tech-employers-compete-for-applied-talent',
  ]) assert.equal((await request(newlyRetired)).status, 410, newlyRetired);
  assert.doesNotMatch(sitemap, /wall-street-braces-as-sec-finalizes/);
  const louisianaHtml = await (await request('/politics/louisiana-house-runoffs-firment-miguez-win')).text();
  assert.match(louisianaHtml, /Primary Records &amp; Official Sources/);
  assert.match(louisianaHtml, /https:\/\/voterportal\.sos\.la\.gov\/graphical/);
  assert.match(louisianaHtml, /Sources &amp; Further Reading/);
  assert.match(louisianaHtml, /2026-12-13T17:30:00\.000Z/);
  assert.doesNotMatch(louisianaHtml, /2026-12-13T05:00:00\.000Z/);
  const notFoundRes = await request('/nonexistent-page-404-check');
  assert.equal(notFoundRes.status, 404);
  const notFoundHtml = await notFoundRes.text();
  const robotsMetas = [...notFoundHtml.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map(m => m[0]);
  assert.ok(robotsMetas.some(tag => /noindex/i.test(tag)), '404 missing noindex meta');
  assert.ok(robotsMetas.every(tag => !/\bindex\b/i.test(tag)), `404 contains conflicting index directive: ${robotsMetas.join(' | ')}`);
  const correctionsHtml = await (await request('/corrections')).text();
  assert.match(correctionsHtml, /<title>Corrections &amp; Clarifications Log \| Newyorkerherald<\/title>/);
  assert.doesNotMatch(correctionsHtml, /Newyorkerherald \| Newyorkerherald/);
  assert.match(correctionsHtml, /audit-reveals-410m-misallocated/);
  assert.match(correctionsHtml, /wall-street-braces-as-sec-finalizes/);
  assert.match(newsSitemap, /<url>/);
  const aboutHtml = await (await request('/about')).text();
  assert.match(aboutHtml, /id="ownership-funding"/);
  assert.match(aboutHtml, /100% self-funded/i);
  assert.match(aboutHtml, /no affiliation/i);
  assert.doesNotMatch(aboutHtml, /culture and entertainment, sports, health, and frontier science/i);
  const editorialPolicyHtml = await (await request('/editorial-policy')).text();
  assert.match(editorialPolicyHtml, /NYH-ED-2026\.12/);
  assert.match(homeHtml, /"ownershipFundingInfo":"https:\/\/www\.newyorkerherald\.com\/about#ownership-funding"/);
  assert.doesNotMatch(sitemap, /\/author\/staff/);
  assert.doesNotMatch(sitemap, /\/tag\//);
  // News sitemap must automatically expire articles older than 48 hours (e.g. Dec 13)
  assert.doesNotMatch(newsSitemap, /2026-12-13T17:30:00\.000Z/);
  // Step 5: thin / single-story tag archives must emit noindex, follow while useful multi-story tags stay indexable
  for (const thinTag of ['/tag/legal-affairs', '/tag/concord-partners', '/tag/financial-contracts', '/tag/political-controversy']) {
    const tagRes = await request(thinTag);
    assert.equal(tagRes.status, 200, thinTag);
    const tagHtml = await tagRes.text();
    const tagRobots = [...tagHtml.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map(m => m[0]);
    assert.ok(tagRobots.some(t => /noindex/i.test(t) && /follow/i.test(t)), `${thinTag} missing noindex, follow: ${tagRobots.join(' | ')}`);
  }
  const usefulTagRes = await request('/tag/donald-trump');
  assert.equal(usefulTagRes.status, 200, '/tag/donald-trump');
  const usefulTagHtml = await usefulTagRes.text();
  const usefulTagRobots = [...usefulTagHtml.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map(m => m[0]);
  assert.ok(usefulTagRobots.every(t => !/noindex/i.test(t)), `/tag/donald-trump unexpectedly noindex: ${usefulTagRobots.join(' | ')}`);
  // Nonexistent/0-match tag must emit noindex and must NOT inject unrelated fallback articles
  const emptyTagHtml = await (await request('/tag/nonexistent-empty-topic-check')).text();
  assert.match(emptyTagHtml, /noindex/i);
  assert.match(emptyTagHtml, /No published dispatches currently match/i);
  // Step 6: verify Fordham Road & Lutnick direct source URLs (no generic index pages)
  const fordhamHtml = await (await request('/us/nyc-dot-mta-fordham-road-bus-lane-redesign-bronx-dec-2026')).text();
  assert.match(fordhamHtml, /fast-buses--mayor-mamdani-completes-long-delayed-fordham-road-of/);
  assert.doesNotMatch(fordhamHtml, /office-of-the-mayor\/news\.page/);
  const lutnickHtml = await (await request('/politics/senate-banking-grills-lutnick-nvidia-china-exports-dec-2026')).text();
  assert.match(lutnickHtml, /banking\.senate\.gov\/hearings\/oversight-of-u-s-export-controls/);
  assert.doesNotMatch(lutnickHtml, /"https:\/\/www\.cbsnews\.com\/us\/"/);
  // Verify latest Dec 18-21 articles return HTTP 200 with self-canonical and no noindex
  for (const latestPath of [
    '/us/nyc-mamdani-first-year-milestones-2k-fast-buses-dec-2026',
    '/politics/senate-lame-duck-college-sports-nominees-fisa-dec-2026',
    '/business/wall-street-triple-witching-rally-dow-49574-nasdaq-dec-2026',
    '/courts/federal-court-strikes-down-guantanamo-immigrant-detention-dec-2026',
  ]) {
    const r = await request(latestPath);
    assert.equal(r.status, 200, latestPath);
    const html = await r.text();
    assert.match(html, new RegExp(`rel="canonical"[^>]*href="https://www\\.newyorkerherald\\.com${latestPath}"`, 'i'), `${latestPath} canonical mismatch`);
    const metaRobots = [...html.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map(m => m[0]);
    assert.ok(metaRobots.every(t => !/noindex/i.test(t)), `${latestPath} unexpectedly noindex: ${metaRobots.join(' | ')}`);
  }
  console.log('Passed editorial QA, primary sources, 410 retirements, client routes, email contact, API 404, sitemap, avatar, news-sitemap 48h expiry, tag noindex rules, direct source URLs, and latest Dec 18-21 articles.');
} finally {

  if (server && server.exitCode === null) {
    const closed = once(server, 'exit');
    server.kill();
    await closed;
  }
  rmSync(directory, { recursive: true, force: true, maxRetries: 4 });
}
