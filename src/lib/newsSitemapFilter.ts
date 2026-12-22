export const NEWS_SITEMAP_WINDOW_MS = 48 * 60 * 60 * 1000;

const MONTHS: Record<string, string> = {
  jan: '01',
  feb: '02',
  mar: '03',
  apr: '04',
  may: '05',
  jun: '06',
  jul: '07',
  aug: '08',
  sep: '09',
  oct: '10',
  nov: '11',
  dec: '12',
};

/**
 * Strictly parses an article publication timestamp into a UTC ISO string.
 * Returns null for missing, relative ("today"), or invalid date strings so
 * invalid entries never leak into /news-sitemap.xml.
 */
export function parseStrictPublishedIso(rawDate?: string | null): string | null {
  if (!rawDate || typeof rawDate !== 'string') return null;
  const trimmed = rawDate.trim();
  if (!trimmed) return null;

  // Reject vague relative strings that do not carry an explicit publication date.
  const lower = trimmed.toLowerCase();
  if (lower === 'today' || lower === 'yesterday') return null;

  // Explicit ISO timestamp with timezone offset (Z or +/-HH:MM)
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.test(trimmed)) {
    const ms = Date.parse(trimmed);
    if (!Number.isFinite(ms)) return null;
    return new Date(ms).toISOString();
  }

  // Editorial display date like "Dec 20, 2026"
  const match = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (match) {
    const mStr = match[1].slice(0, 3).toLowerCase();
    const mm = MONTHS[mStr];
    if (!mm) return null;
    const dayNum = Number(match[2]);
    const yearNum = Number(match[3]);
    if (dayNum < 1 || dayNum > 31 || yearNum < 1990 || yearNum > 2100) return null;
    const iso = `${yearNum}-${mm}-${String(dayNum).padStart(2, '0')}T05:00:00.000Z`;
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return null;
    const check = new Date(ms);
    if (
      check.getUTCFullYear() !== yearNum ||
      check.getUTCMonth() + 1 !== Number(mm) ||
      check.getUTCDate() !== dayNum
    ) {
      return null;
    }
    return iso;
  }

  return null;
}

export interface NewsSitemapCandidate {
  id?: string;
  publishedTime?: string;
  publishedAt?: string;
}

export interface FilteredNewsEntry<T extends NewsSitemapCandidate> {
  article: T;
  iso: string;
  publishedMs: number;
}

/**
 * Returns only entries published within the trailing 48 hours relative to `nowMs`,
 * strictly excluding stories older than 48 hours, future-dated stories, and invalid dates.
 */
export function filterRecentNewsEntries<T extends NewsSitemapCandidate>(
  articles: T[],
  options: {
    nowMs?: number;
    isExcluded?: (id: string) => boolean;
  } = {}
): FilteredNewsEntry<T>[] {
  const nowMs = options.nowMs ?? Date.now();
  const cutoffMs = nowMs - NEWS_SITEMAP_WINDOW_MS;
  const isExcluded = options.isExcluded ?? (() => false);

  return articles
    .map((article) => {
      if (!article?.id || isExcluded(article.id)) return null;
      const iso = parseStrictPublishedIso(article.publishedTime || article.publishedAt);
      if (!iso) return null;
      const publishedMs = Date.parse(iso);
      if (!Number.isFinite(publishedMs) || publishedMs < cutoffMs || publishedMs > nowMs) {
        return null;
      }
      return { article, iso, publishedMs };
    })
    .filter((entry): entry is FilteredNewsEntry<T> => entry !== null)
    .sort((a, b) => b.publishedMs - a.publishedMs);
}
