import { MetadataRoute } from 'next';
import { getAllArticles, CATEGORIES_META, AUTHORS_DATA, getArticleUrl } from '@/data/newsData';
import { SITE_URL, parsePublishedTimeToIso } from '@/lib/siteConfig';
import { isNoindexArticle } from '@/lib/editorialPolicyRules';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  // 1. Core Institutional & Static Pages (unique canonical URLs only)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'always',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/corrections`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // 2. Canonical Category Hub Pages (avoid duplicate /category/* entries)
  const categoryRoutes: MetadataRoute.Sitemap = Object.keys(CATEGORIES_META).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    changeFrequency: 'hourly',
    priority: 0.9,
  }));

  // 3. Author / Editorial Profile Hubs (canonical /author/editorial-board only; /author/staff 308 redirects)
  const authorRoutes: MetadataRoute.Sitemap = Object.keys(AUTHORS_DATA)
    .filter((slug) => slug !== 'staff')
    .map((slug) => ({
      url: `${baseUrl}/author/${slug}`,
      changeFrequency: 'weekly',
      priority: 0.6,
    }));

  // 4. All Published News & Investigative Articles (Unique Canonical URLs)
  const articles = getAllArticles();
  const seenUrls = new Set<string>();
  const articleRoutes: MetadataRoute.Sitemap = [];

  for (const article of articles) {
    if (!article.id || isNoindexArticle(article.id)) continue;
    const articleUrlPath = getArticleUrl(article);
    const fullUrl = `${baseUrl}${articleUrlPath}`;
    if (seenUrls.has(fullUrl)) continue;
    seenUrls.add(fullUrl);

    const rawDate = article.modifiedTime || article.publishedTime || article.publishedAt;
    const articleDate = rawDate
      ? new Date(parsePublishedTimeToIso(rawDate))
      : undefined;

    articleRoutes.push({
      url: fullUrl,
      lastModified: articleDate,
      changeFrequency: 'daily',
      priority:
        article.id === 'the-vanity-of-alina-habba-mildon' ||
        article.id === 'the-november-2019-decision-that-drives-the-lawfare-argument-in-the-vazquez-case'
          ? 0.95
          : 0.8,
    });
  }

  return [...staticRoutes, ...categoryRoutes, ...authorRoutes, ...articleRoutes];
}
