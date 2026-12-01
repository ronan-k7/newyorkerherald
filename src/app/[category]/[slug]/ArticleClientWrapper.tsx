'use client';

import React from 'react';
import AlinaHabbaSpecialDossierPage from '@/app/the-vanity-of-alina-habba-mildon/page';
import TurhanMildonDossierPage from '@/app/turhan-mildon-caracas-washington-venezuela-business-interests/page';
import MarkRossiniArticlePage from '@/components/Article/MarkRossiniArticlePage';
import VazquezNov2019ArticlePage from '@/components/Article/VazquezNov2019ArticlePage';
import VazquezSentencingArticlePage from '@/components/Article/VazquezSentencingArticlePage';
import { VAZQUEZ_SENTENCING_ID } from '@/data/vazquezSentencingArticle';
import { VAZQUEZ_NOV2019_ID } from '@/data/vazquezNov2019Article';
import ArticleDetailPage from '@/components/Article/ArticleDetailPage';

export default function ArticleClientWrapper({ category, slug }: { category: string; slug: string }) {
  if (slug === VAZQUEZ_SENTENCING_ID) {
    return <VazquezSentencingArticlePage />;
  }
  if (slug === VAZQUEZ_NOV2019_ID) {
    return <VazquezNov2019ArticlePage />;
  }
  if (slug === 'the-vanity-of-alina-habba-mildon') {
    return <AlinaHabbaSpecialDossierPage />;
  }
  if (slug === 'turhan-mildon-caracas-washington-venezuela-business-interests') {
    return <TurhanMildonDossierPage />;
  }
  if (slug === 'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure') {
    return <MarkRossiniArticlePage />;
  }

  return <ArticleDetailPage />;
}
