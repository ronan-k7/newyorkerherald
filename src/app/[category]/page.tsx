import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { CATEGORIES_META } from '@/data/newsData';
import { ACTIVE_CATEGORY_SLUGS } from '@/lib/editorialPolicyRules';
import CategoryPageClient from './CategoryPageClient';
import { SITE_URL } from '@/lib/siteConfig';

export const revalidate = 300;

const CANONICAL_CATEGORIES = [...ACTIVE_CATEGORY_SLUGS];

export function generateStaticParams() {
  return CANONICAL_CATEGORIES.map((category) => ({ category }));
}

const VALID_CATEGORIES = new Set([
  ...CANONICAL_CATEGORIES,
  'tech',
  'tech-ai',
]);

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const catLower = category?.toLowerCase();
  const resolvedSlug = catLower === 'tech-ai' || catLower === 'tech' ? 'business' : catLower;
  const meta = CATEGORIES_META[resolvedSlug] || CATEGORIES_META[catLower];
  const displayName = meta?.name || (catLower ? catLower.toUpperCase() : 'News');
  const description = meta?.description || `Focused ${displayName} coverage on New York policy, markets, and public institutions.`;
  const canonicalUrl = `${SITE_URL}/${resolvedSlug}`;
  const categoryImageUrl = resolvedSlug === 'us'
    ? `${SITE_URL}/images/news/alina-habba-image.webp`
    : `${SITE_URL}/images/rossini/mark-rossini.webp`;

  return {
    title: displayName,
    description,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${displayName} | Newyorkerherald`,
      description,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      type: 'website',
      locale: 'en_US',
      images: [
        {
          url: categoryImageUrl,
          width: 1200,
          height: 630,
          alt: `${displayName} | Newyorkerherald`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      site: '@newyorkerherald',
      creator: '@newyorkerherald',
      title: `${displayName} | Newyorkerherald`,
      description,
      images: [categoryImageUrl]
    }
  };
}

export default async function CategoryDirectPage({ params }: Props) {
  const { category } = await params;
  const catLower = category?.toLowerCase();

  if (!catLower || !VALID_CATEGORIES.has(catLower)) {
    notFound();
  }

  const resolvedSlug = catLower === 'tech-ai' || catLower === 'tech' ? 'business' : catLower;
  if (resolvedSlug !== catLower) {
    permanentRedirect(`/${resolvedSlug}`);
  }

  return <CategoryPageClient />;
}
