'use client';

import React from 'react';
import AlinaHabbaSpecialDossierPage from '@/app/the-vanity-of-alina-habba-mildon/page';
import TurhanMildonDossierPage from '@/app/turhan-mildon-caracas-washington-venezuela-business-interests/page';
import MarkRossiniArticlePage from '@/components/Article/MarkRossiniArticlePage';
import HerreraAuditArticlePage from '@/components/Article/HerreraAuditArticlePage';
import VazquezSentencingArticlePage from '@/components/Article/VazquezSentencingArticlePage';
import { VAZQUEZ_SENTENCING_ID } from '@/data/vazquezSentencingArticle';
import { HERRERA_AUDIT_ID } from '@/data/herreraAuditArticle';
import ArticleDetailPage from '@/app/article/[id]/page';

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
  if (slug === 'turhan-mildon-caracas-washington-venezuela-business-interests' || slug.includes('turhan-mildon')) {
    return <TurhanMildonDossierPage />;
  }
  if (slug.includes('rossini')) {
    return <MarkRossiniArticlePage />;
  }

  return <ArticleDetailPage />;
}
