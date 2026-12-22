import type { Metadata } from 'next';
import { AUTHORS, AUTHORS_DATA, getAllArticles } from '@/data/newsData';
import { SITE_URL } from '@/lib/siteConfig';
import AuthorProfileClient from './AuthorProfileClient';

type Props = {
  params: Promise<{ slug: string }>;
};

function getAuthorArticles(slug: string, authorName?: string) {
  const allArticles = getAllArticles();
  if (!authorName) return [];

  return allArticles.filter((art) => {
    if (slug === 'editorial-board' || slug === 'staff') return true;
    if (slug === 'new-york-metro-desk') return art.category === 'US' || art.category === 'U.S. News';
    if (slug === 'washington-bureau') return art.category === 'Politics' || art.category === 'U.S. Politics';
    if (slug === 'markets-economy-desk') return art.category === 'Business';
    if (slug === 'technology-security-desk') return art.category === 'Tech' || art.category === 'Tech & AI';
    if (slug === 'courts-legal-desk') return art.category === 'Courts & Accountability';
    return (
      art.author.name.toLowerCase().includes(authorName.toLowerCase()) ||
      authorName.toLowerCase().includes(art.author.name.toLowerCase())
    );
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = AUTHORS_DATA[slug] || AUTHORS[slug] || null;
  const canonicalUrl = `${SITE_URL}/author/${slug}`;

  if (!author) {
    return {
      title: 'Journalist Profile Not Found',
      description: 'The requested author or desk profile could not be found.',
      robots: { index: false, follow: true },
    };
  }

  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${author.name} | Newyorkerherald`,
      description: author.bio,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      type: 'profile',
    },
  };
}

export default async function AuthorProfilePage({ params }: Props) {
  const { slug } = await params;
  const author = AUTHORS_DATA[slug] || AUTHORS[slug] || null;
  const articles = getAuthorArticles(slug, author?.name);

  return (
    <AuthorProfileClient
      slug={slug}
      author={author}
      articles={articles}
    />
  );
}
