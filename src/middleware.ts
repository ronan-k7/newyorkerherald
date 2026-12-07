import { NextRequest, NextResponse } from 'next/server';
import { getArticleById, getArticleUrl } from '@/data/newsData';

export function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split('/').filter(Boolean);
  if (segments.length === 2) {
    const [category, slug] = segments;
    const article = getArticleById(slug);
    if (article) {
      const canonicalPath = getArticleUrl(article);
      if (`/${category}/${slug}` !== canonicalPath) {
        return NextResponse.redirect(new URL(canonicalPath, request.url), 308);
      }
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/us/:slug',
    '/politics/:slug',
    '/business/:slug',
    '/tech/:slug',
    '/entertainment/:slug',
    '/sports/:slug',
    '/science/:slug',
    '/opinion/:slug',
    '/investigation/:slug',
  ],
};
