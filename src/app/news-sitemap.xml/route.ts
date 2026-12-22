import { getAllArticles, getArticleUrl } from '@/data/newsData';
import { SITE_URL } from '@/lib/siteConfig';
import { isNoindexArticle } from '@/lib/editorialPolicyRules';
import { filterRecentNewsEntries } from '@/lib/newsSitemapFilter';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const nowMs = Date.now();
  const seen = new Set<string>();

  const recentArticles = filterRecentNewsEntries(getAllArticles(), {
    nowMs,
    isExcluded: isNoindexArticle,
  })
    .filter(({ article }) => {
      const url = `${SITE_URL}${getArticleUrl(article)}`;
      if (seen.has(url)) return false;
      seen.add(url);
      return true;
    })
    .slice(0, 1000);

  const itemsXml = recentArticles
    .map(({ article, iso }) => {
      const loc = escapeXml(`${SITE_URL}${getArticleUrl(article)}`);
      const title = escapeXml(article.title);
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        '    <news:news>',
        '      <news:publication>',
        '        <news:name>Newyorkerherald</news:name>',
        '        <news:language>en</news:language>',
        '      </news:publication>',
        `      <news:publication_date>${iso}</news:publication_date>`,
        `      <news:title>${title}</news:title>`,
        '    </news:news>',
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...(itemsXml ? [itemsXml] : []),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=60, must-revalidate',
    },
  });
}
