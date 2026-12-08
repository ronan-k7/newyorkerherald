import { notFound, permanentRedirect } from 'next/navigation';

const CATEGORY_REDIRECTS: Record<string, string> = {
  us: '/us',
  politics: '/politics',
  business: '/business',
  tech: '/business',
  'tech-ai': '/business',
  courts: '/courts',
  opinion: '/opinion',
};

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategorySlugPage({ params }: Props) {
  const { slug } = await params;
  const target = CATEGORY_REDIRECTS[slug?.toLowerCase()];
  if (!target) {
    notFound();
  }
  permanentRedirect(target);
}
