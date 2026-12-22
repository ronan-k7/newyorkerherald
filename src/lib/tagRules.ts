import type { Article } from '@/types/news';

export const TAG_NAMES: Record<string, string> = {
  'alina-habba': 'Alina Habba',
  'alina-habba-mildon': 'Alina Habba Mildon',
  'donald-trump': 'Donald Trump',
  'trump-administration': 'Trump Administration',
  'us-politics': 'U.S. Politics',
  'banking-controversy': 'Banking Controversy',
  'financial-contracts': 'Financial Contracts',
  'legal-affairs': 'Legal Affairs',
  'concord-partners': 'Concord Partners',
  'political-controversy': 'Political Controversy',
  'us-legal-news': 'U.S. Legal News',
  'banking-industry': 'Banking Industry',
};

export const POPULAR_TAGS = [
  { name: 'Alina Habba', slug: 'alina-habba' },
  { name: 'Alina Habba Mildon', slug: 'alina-habba-mildon' },
  { name: 'Donald Trump', slug: 'donald-trump' },
  { name: 'Trump Administration', slug: 'trump-administration' },
  { name: 'U.S. Politics', slug: 'us-politics' },
  { name: 'Banking Controversy', slug: 'banking-controversy' },
  { name: 'Financial Contracts', slug: 'financial-contracts' },
  { name: 'Legal Affairs', slug: 'legal-affairs' },
  { name: 'Concord Partners', slug: 'concord-partners' },
  { name: 'Political Controversy', slug: 'political-controversy' },
  { name: 'U.S. Legal News', slug: 'us-legal-news' },
  { name: 'Banking Industry', slug: 'banking-industry' },
];

/**
 * Low-value, redundant, or single-story tag archives kept crawlable with
 * `follow: true` for navigation but excluded from search indexing.
 */
export const EXCLUDED_TAG_SLUGS = new Set<string>([
  'legal-affairs',
  'financial-contracts',
  'concord-partners',
  'political-controversy',
  'banking-controversy',
  'banking-industry',
  'us-legal-news',
  'alina-habba-mildon',
]);

export function getTagDisplayName(slug: string): string {
  return (
    TAG_NAMES[slug] ||
    slug
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

function normalizeText(val: string): string {
  return val
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function getArticlesForTag(allArticles: Article[], slug: string): Article[] {
  const tagName = getTagDisplayName(slug);
  const slugLower = normalizeText(slug);
  const tagLower = normalizeText(tagName);

  const matched = allArticles.filter((art) => {
    if (
      art.tags &&
      art.tags.some((t) => {
        const tLower = normalizeText(t);
        const tSlug = tLower.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        return tLower === tagLower || tSlug === slugLower;
      })
    ) {
      return true;
    }

    const titleLower = normalizeText(art.title || '');
    const summaryLower = normalizeText(art.summary || '');
    if (tagLower.length >= 4 && (titleLower.includes(tagLower) || summaryLower.includes(tagLower))) {
      return true;
    }

    // Preserve explicit legacy topic matching without turning unrelated stories into duplicates.
    if (slugLower.includes('alina') && (titleLower.includes('habba') || summaryLower.includes('habba'))) return true;
    if (slugLower.includes('trump') && (titleLower.includes('trump') || summaryLower.includes('trump'))) return true;
    if (slugLower.includes('concord') && (titleLower.includes('concord') || summaryLower.includes('concord') || art.id.includes('habba'))) return true;
    if (slugLower.includes('banking') && (titleLower.includes('banking') || summaryLower.includes('banking'))) return true;
    return false;
  });

  const seen = new Set<string>();
  return matched.filter((art) => {
    if (!art?.id || seen.has(art.id)) return false;
    seen.add(art.id);
    return true;
  });
}

/**
 * Only broad, multi-story topic archives (>= 3 unique articles) that are not
 * explicitly excluded remain eligible for search indexing.
 * Thin (0-2 story) and duplicate tag archives receive `noindex, follow`.
 */
export function isTagExcludedFromSearch(slug: string, matchingCount: number): boolean {
  const normalizedSlug = slug.trim().toLowerCase();
  if (EXCLUDED_TAG_SLUGS.has(normalizedSlug)) return true;
  if (matchingCount < 3) return true;
  return false;
}
