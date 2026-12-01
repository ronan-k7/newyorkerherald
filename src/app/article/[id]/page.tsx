import { notFound, permanentRedirect } from 'next/navigation';
import { getArticleById, getArticleUrl } from '@/data/newsData';

export default async function LegacyArticle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();
  permanentRedirect(getArticleUrl(article));
}
