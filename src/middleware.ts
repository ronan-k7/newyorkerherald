import { NextRequest, NextResponse } from 'next/server';
import { getArticleById, getArticleUrl } from '@/data/newsData';
import {
  CLIENT_ARTICLE_IDS,
  PAUSED_CATEGORY_SLUGS,
  REMOVED_UNVERIFIED_ARTICLE_IDS,
} from '@/lib/editorialPolicyRules';

function goneResponse() {
  return new NextResponse('410 Gone — This section or unverified article has been retired.', {
    status: 410,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

const CANONICAL_SINGLE_SEGMENTS = new Set([
  'us',
  'politics',
  'business',
  'courts',
  'opinion',
  'about',
  'contact',
  'corrections',
  'editorial-policy',
  'privacy',
  'privacy-policy',
  'terms',
  'terms-and-conditions',
]);

export function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split('/').filter(Boolean);
  const seg0 = segments[0]?.toLowerCase() ?? '';
  const seg1 = segments[1]?.toLowerCase() ?? '';

  // /author/staff consolidated into canonical /author/editorial-board
  if (segments.length === 2 && seg0 === 'author' && seg1 === 'staff') {
    return NextResponse.redirect(new URL('/author/editorial-board', request.url), 308);
  }

  // /tech or /tech-ai consolidated into Business, Labor & Technology (/business)
  if (segments.length === 1 && (seg0 === 'tech' || seg0 === 'tech-ai')) {
    return NextResponse.redirect(new URL('/business', request.url), 308);
  }

  // /category/<paused> -> 410 Gone cleanly
  if (segments.length === 2 && seg0 === 'category' && PAUSED_CATEGORY_SLUGS.has(seg1)) {
    return goneResponse();
  }

  // Single-segment paused category hubs (/sports, /entertainment, /science, /health-science, /investigation) -> 410 Gone
  if (segments.length === 1 && PAUSED_CATEGORY_SLUGS.has(seg0)) {
    return goneResponse();
  }

  // Canonicalize uppercase single-segment category/policy hubs (/Politics -> /politics, /POLITICS -> /politics)
  if (segments.length === 1 && CANONICAL_SINGLE_SEGMENTS.has(seg0) && segments[0] !== seg0) {
    return NextResponse.redirect(new URL(`/${seg0}`, request.url), 308);
  }

  // Two-segment category/slug paths
  if (segments.length === 2 && seg0 !== 'category') {
    const [category, slug] = segments;

    // Protect client articles & active articles on wrong or uppercase category prefix (e.g. /sports/..., /Politics/... -> 308)
    const article = getArticleById(slug);
    if (article) {
      const canonicalPath = getArticleUrl(article);
      if (`/${category}/${slug}` !== canonicalPath) {
        return NextResponse.redirect(new URL(canonicalPath, request.url), 308);
      }
      return NextResponse.next();
    }

    // Never 410 client articles
    if (CLIENT_ARTICLE_IDS.has(slug)) {
      return NextResponse.next();
    }

    // Removed unsubstantiated investigations or articles inside paused categories -> 410 Gone
    if (REMOVED_UNVERIFIED_ARTICLE_IDS.has(slug) || PAUSED_CATEGORY_SLUGS.has(seg0)) {
      return goneResponse();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/|images/|api/|favicon\\.ico|robots\\.txt|sitemap\\.xml|news-sitemap\\.xml|apple-icon\\.png|icon\\.png).*)',
  ],
};
