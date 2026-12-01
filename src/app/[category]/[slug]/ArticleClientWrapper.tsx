'use client';

import React from 'react';
import AlinaHabbaSpecialDossierPage from '@/app/the-vanity-of-alina-habba-mildon/page';
import TurhanMildonDossierPage from '@/app/turhan-mildon-caracas-washington-venezuela-business-interests/page';
import MarkRossiniArticlePage from '@/components/Article/MarkRossiniArticlePage';
import HerreraAuditArticlePage from '@/components/Article/HerreraAuditArticlePage';
import VazquezSentencingArticlePage from '@/components/Article/VazquezSentencingArticlePage';
import { VAZQUEZ_SENTENCING_ID } from '@/data/vazquezSentencingArticle';
import { HERRERA_AUDIT_ID } from '@/data/herreraAuditArticle';
import ArticleDetailPage from '@/components/Article/ArticleDetailPage';

export default function ArticleClientWrapper({ category, slug }: { category: string; slug: string }) {
  if (slug === VAZQUEZ_SENTENCING_ID) {
    return <VazquezSentencingArticlePage />;
  }
  if (slug === HERRERA_AUDIT_ID) {
    return <HerreraAuditArticlePage />;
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
