'use client';

import React from 'react';
import Link from 'next/link';
import { getHomepageDepartmentArticles, getArticlesByCategorySlug, getAuthorSlugFromName, getArticleUrl } from '@/data/newsData';
import { ArrowRight } from 'lucide-react';

export default function CurvedDepartmentPortals() {
  const sections = [
    {
      title: 'New York & Metro',
      href: '/us',
      total: getArticlesByCategorySlug('us').length,
      items: getHomepageDepartmentArticles('us').slice(0, 4),
    },
    {
      title: 'Government & Public Institutions',
      href: '/politics',
      total: getArticlesByCategorySlug('politics').length,
      items: getHomepageDepartmentArticles('politics').slice(0, 4),
    },
    {
      title: 'Business, Labor & Technology',
      href: '/business',
      total: getArticlesByCategorySlug('business').length,
      items: getHomepageDepartmentArticles('business').slice(0, 4),
    },
    {
      title: 'Courts & Accountability',
      href: '/courts',
      total: getArticlesByCategorySlug('courts').length,
      items: getHomepageDepartmentArticles('courts').slice(0, 4),
    },
  ];

  const renderCard = (art: any) => (
    <div
      key={art.id}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      <Link href={getArticleUrl(art)} style={{ display: 'block', textDecoration: 'none' }}>
        <div className="aura-img-wrap department-portal-img" style={{ width: '100%', marginBottom: '8px' }}>
          <img src={art.imageUrl} alt={art.title} className="aura-card-img" />
        </div>
      </Link>

      <span className="aura-pill" style={{ marginBottom: '4px', alignSelf: 'flex-start' }}>
        {art.category}
      </span>

      <Link href={getArticleUrl(art)} style={{ textDecoration: 'none' }}>
        <h4 className="font-heading" style={{
          fontSize: '0.88rem',
          fontWeight: 800,
          lineHeight: 1.25,
          color: 'var(--text-primary)',
          marginBottom: '6px'
        }}>
          {art.title}
        </h4>
      </Link>

      <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '8px' }}>
        {art.summary.slice(0, 80)}...
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.64rem',
        color: 'var(--text-muted)',
        borderTop: '1px solid var(--border-rule)',
        paddingTop: '6px',
        marginTop: 'auto'
      }}>
        <Link href={`/author/${getAuthorSlugFromName(art.author.name)}`} style={{ fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
          {art.author.name}
        </Link>
        <span>{art.readTime}</span>
      </div>
    </div>
  );

  return (
    <section style={{ padding: '16px 0 24px 0' }}>
      <div className="aura-container" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {sections.map((section) => (
          <div key={section.href}>
            <div className="section-header">
              <h3 className="section-title">
                {section.title}
              </h3>

              <Link href={section.href} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                color: 'var(--brand-primary)',
                fontSize: '0.72rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}>
                <span>Section Overview ({section.total})</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="department-portals-grid">
              {section.items.map(renderCard)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
