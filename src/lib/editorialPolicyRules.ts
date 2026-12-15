export const CLIENT_ARTICLE_IDS = new Set<string>([
  'the-vanity-of-alina-habba-mildon',
  'turhan-mildon-caracas-washington-venezuela-business-interests',
  'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure',
  'wanda-vazquez-challenged-federal-prosecutors-over-disputed-allegations-at-sentencing',
  'the-november-2019-decision-that-drives-the-lawfare-argument-in-the-vazquez-case',
  'anuel-aa-pardon-and-court-record-behind-lawfare-debate',
]);

/**
 * Unsubstantiated or high-risk articles unpublished with HTTP 410 Gone pending primary verification.
 */
export const REMOVED_UNVERIFIED_ARTICLE_IDS = new Set<string>([
  'audit-reveals-410m-misallocated-in-nyc-emergency-shelter-contracts-as-comptroller-demands-clawback',
  'doj-prosecutor-overseeing-trump-foes-probe-abruptly-resigns',
  'the-ai-power-crunch-how-surging-data-center-demand-and-grid-congestion-are-testing-america-s-energy-capacity',
  'investigation-trump-directs-doj-to-probe-incoming-democrats',
  'wall-street-braces-as-sec-finalizes-stringent-liquidity-rules-for-1-7t-private-credit-funds',
  'governor-hochul-and-legislative-leaders-unveil-emergency-3-2b-transit-bailout-and-subway-safety-pact',
  'nyc-city-council-passes-landmark-commercial-rent-stabilization-bill-small-business-protections',
  'new-york-state-launches-empire-ai-supercomputing-cluster-at-suny-buffalo-open-to-public-researchers',
  'anthropic-debuts-on-new-york-stock-exchange-in-historic-1-5-trillion-ipo',
  'why-new-yorks-affordability-crisis-requires-bold-action-on-commercial-rent-and-housing-supply',
  'deadly-brooklyn-building-collapse-sparks-massive-rescue-operation',
  'nyc-orders-emergency-sweeps-160-construction-sites-fatal-flatbush-collapse',
  'seven-states-pass-major-constitutional-ballot-amendments',
  'university-engineering-co-op-students-earn-record-99-5m-as-tech-employers-compete-for-applied-talent',
]);

/**
 * Optional holdout set for pages kept live temporarily with `noindex, nofollow` and excluded from sitemaps.
 */
export const QUARANTINED_NOINDEX_IDS = new Set<string>([]);

/**
 * Off-topic or unverified categories paused from navigation, homepage, sitemaps, and public crawl (HTTP 410 Gone).
 */
export const PAUSED_CATEGORY_SLUGS = new Set<string>([
  'entertainment',
  'sports',
  'science',
  'health-science',
  'investigation',
]);

export const PAUSED_CATEGORY_NAMES = new Set<string>([
  'Entertainment',
  'Sports',
  'Science',
  'Health & Science',
  'Investigation',
]);

/**
 * Trust-first canonical categories aligned with New York business, policy, courts, and commentary.
 */
export const ACTIVE_CATEGORY_SLUGS = [
  'us',
  'politics',
  'business',
  'courts',
  'opinion',
] as const;

/**
 * Existing verified judicial, constitutional, and enforcement dockets surfaced in Courts & Accountability (/courts).
 */
export const COURTS_CURATED_IDS = new Set<string>([
  'solicitor-general-urges-supreme-court-pause-venezuelan-tps-ruling',
  'doj-sdny-launch-health-care-fraud-task-force-dec-2026',
  'divided-supreme-court-weighs-third-country-deportations-in-dhs-v-dvd',
  'ninth-circuit-reaffirms-ruling-blocking-end-of-venezuelan-tps-protections',
  'supreme-court-hears-second-amendment-arguments-on-ar-15-bans',
  'supreme-court-weighs-title-ix-workplace-protections-in-crowther-arguments',
  'first-amendment-shield-holds-why-judge-alikhan-injunction-protects-every-newsroom',
  'section-241-and-executive-order-14438-why-curbing-congressional-oversight-invites-constitutional-crisis',
  'us-caribbean-boat-strikes-legal-and-constitutional-reckoning-at-248-deaths',
  'federal-appeals-court-revives-trump-effort-to-transfer-manhattan-criminal-case-to-federal-court',
  'supreme-court-rejects-emergency-challenge-over-20-000-california-ballots-as-judge-bars-federal-election-interference',
  'brooklyn-appeals-court-clears-500m-pied-a-terre-luxury-tax-backed-by-hochul-and-mamdani',
  'why-the-supreme-court-must-preserve-state-authority-in-khaya-v-cook-county',
  'why-court-decision-on-reporter-records-protects-press-freedom',
]);

export function isClientArticle(id: string | undefined | null): boolean {
  return Boolean(id && CLIENT_ARTICLE_IDS.has(id));
}

export function isArticleRemovedOrPaused(
  article: { id?: string; category?: string } | undefined | null
): boolean {
  if (!article?.id) return true;
  if (CLIENT_ARTICLE_IDS.has(article.id)) return false;
  if (REMOVED_UNVERIFIED_ARTICLE_IDS.has(article.id)) return true;
  if (article.category && PAUSED_CATEGORY_NAMES.has(article.category)) return true;
  return false;
}

export function isNoindexArticle(id: string | undefined | null): boolean {
  if (!id || CLIENT_ARTICLE_IDS.has(id)) return false;
  return QUARANTINED_NOINDEX_IDS.has(id);
}
