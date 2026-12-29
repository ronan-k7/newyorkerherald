import { getAllArticles, getArticleUrl } from '@/data/newsData';
import { SITE_URL } from '@/lib/siteConfig';
import { isNoindexArticle } from '@/lib/editorialPolicyRules';
import { filterRecentNewsEntries, parseStrictPublishedIso } from '@/lib/newsSitemapFilter';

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
  const allArticles = getAllArticles();

  let entries = filterRecentNewsEntries(allArticles, {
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

  // Prevent Google Search Console "Missing XML tag: url (Parent tag: urlset)"
  // errors if more than 48 hours pass between publication batches.
  if (entries.length === 0) {
    entries = allArticles
      .map((article) => {
        if (!article?.id || isNoindexArticle(article.id)) return null;
        const iso = parseStrictPublishedIso(article.publishedTime || article.publishedAt);
        if (!iso) return null;
        const publishedMs = Date.parse(iso);
        if (!Number.isFinite(publishedMs) || publishedMs > nowMs) return null;
        return { article, iso, publishedMs };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
      .sort((a, b) => b.publishedMs - a.publishedMs)
      .slice(0, 1);
  }

  const itemsXml = entries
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
