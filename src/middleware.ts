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

export function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split('/').filter(Boolean);

  // /tech or /tech-ai consolidated into Business, Labor & Technology (/business)
  if (segments.length === 1 && (segments[0] === 'tech' || segments[0] === 'tech-ai')) {
    return NextResponse.redirect(new URL('/business', request.url), 308);
  }

  // /category/<paused> -> 410 Gone cleanly
  if (segments.length === 2 && segments[0] === 'category' && PAUSED_CATEGORY_SLUGS.has(segments[1])) {
    return goneResponse();
  }

  // Single-segment paused category hubs (/sports, /entertainment, /science, /health-science, /investigation) -> 410 Gone
  if (segments.length === 1 && PAUSED_CATEGORY_SLUGS.has(segments[0])) {
    return goneResponse();
  }

  // Two-segment category/slug paths
  if (segments.length === 2 && segments[0] !== 'category') {
    const [category, slug] = segments;

    // Protect client articles & active articles on wrong category prefix (e.g. /sports/mark-rossini-... -> 308 /politics/...)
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
    if (REMOVED_UNVERIFIED_ARTICLE_IDS.has(slug) || PAUSED_CATEGORY_SLUGS.has(category)) {
      return goneResponse();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/us/:slug',
    '/politics/:slug',
    '/business/:slug',
    '/courts/:slug',
    '/opinion/:slug',
    '/tech',
    '/tech/:slug',
    '/tech-ai',
    '/tech-ai/:slug',
    '/entertainment',
    '/entertainment/:slug',
    '/sports',
    '/sports/:slug',
    '/science',
    '/science/:slug',
    '/health-science',
    '/health-science/:slug',
    '/investigation',
    '/investigation/:slug',
    '/category/:slug',
  ],
};
