import { getAllArticles, getArticleUrl } from '@/data/newsData';
import { SITE_URL, parsePublishedTimeToIso } from '@/lib/siteConfig';
import { isNoindexArticle } from '@/lib/editorialPolicyRules';

export const revalidate = 300;

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const cutoffMs = Date.now() - TWO_DAYS_MS;
  const seen = new Set<string>();

  const recentArticles = getAllArticles()
    .map((article) => {
      const iso = parsePublishedTimeToIso(article.publishedTime || article.publishedAt);
      const publishedMs = Date.parse(iso);
      return { article, iso, publishedMs };
    })
    .filter(({ article, publishedMs }) => Boolean(article?.id) && !isNoindexArticle(article.id) && Number.isFinite(publishedMs) && publishedMs >= cutoffMs)
    .sort((a, b) => b.publishedMs - a.publishedMs)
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
    itemsXml,
    '</urlset>',
  ]
    .filter(Boolean)
    .join('\n');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
