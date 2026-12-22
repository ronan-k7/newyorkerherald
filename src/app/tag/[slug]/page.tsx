import type { Metadata } from 'next';
import { getAllArticles } from '@/data/newsData';
import { SITE_URL } from '@/lib/siteConfig';
import {
  getArticlesForTag,
  getTagDisplayName,
  isTagExcludedFromSearch,
} from '@/lib/tagRules';
import TagClientView from './TagClientView';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tagName = getTagDisplayName(slug);
  const matchingArticles = getArticlesForTag(getAllArticles(), slug);
  const excludeFromSearch = isTagExcludedFromSearch(slug, matchingArticles.length);
  const canonicalUrl = `${SITE_URL}/tag/${slug}`;
  const description =
    matchingArticles.length > 0
      ? `Browse ${matchingArticles.length} Newyorkerherald ${matchingArticles.length === 1 ? 'dispatch' : 'dispatches'} tagged ${tagName}.`
      : `Topic archive for ${tagName} on Newyorkerherald.`;

  return {
    title: `${tagName} — Topic Archive`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !excludeFromSearch,
      follow: true,
    },
    openGraph: {
      title: `${tagName} — Topic Archive | Newyorkerherald`,
      description,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      type: 'website',
    },
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tagName = getTagDisplayName(slug);
  const matchingArticles = getArticlesForTag(getAllArticles(), slug);

  return (
    <TagClientView
      slug={slug}
      tagName={tagName}
      articles={matchingArticles}
    />
  );
}
