'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import ArticleShareMenu from '@/components/Common/ArticleShareMenu';
import { getArticleById, getAllArticles, AUTHORS_DATA, getAuthorSlugFromName, getArticleUrl, getCategorySlugFromCategoryName } from '@/data/newsData';
import type { ArticleSource } from '@/types/news';

function isPrimaryOfficialUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();
    if (
      host.endsWith('.gov') ||
      host.endsWith('.mil') ||
      host.endsWith('.edu') ||
      host.endsWith('poderjudicial.pr') ||
      host.includes('courtlistener.com') ||
      host.includes('mkepdpio.org')
    ) {
      return true;
    }
    if (
      (host.includes('nacdl.org') && path.includes('getattachment')) ||
      (host.includes('cdn.noticel.com') && path.endsWith('.pdf')) ||
      (host.includes('clearinghouse-umich-production.s3.amazonaws.com') && path.startsWith('/media/doc/'))
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
import { useNews } from '@/context/NewsContext';
import { 
  Clock, 
  ArrowLeft, 
  Flame, 
  TrendingUp, 
  FileText 
} from 'lucide-react';

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--brand-primary)', textDecoration: 'underline', textUnderlineOffset: '3px', fontWeight: 600 }}
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function renderArticleBody(body: string): React.ReactNode[] {
  const blocks = body.split(/\n\n+/);
  const nodes: React.ReactNode[] = [];

  blocks.forEach((rawBlock, bIdx) => {
    const block = rawBlock.trim();
    if (!block) return;

    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    let bulletBuffer: string[] = [];

    const flushBullets = (keyPrefix: string) => {
      if (bulletBuffer.length === 0) return;
      nodes.push(
        <ul
          key={`${keyPrefix}-ul`}
          style={{
            listStyle: 'disc',
            paddingLeft: '22px',
            margin: '10px 0 18px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {bulletBuffer.map((item, i) => (
            <li key={i}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
      bulletBuffer = [];
    };

    lines.forEach((line, lIdx) => {
      const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (headingMatch) {
        flushBullets(`${bIdx}-${lIdx}`);
        nodes.push(
          <h2
            key={`${bIdx}-${lIdx}-h`}
            className="font-heading"
            style={{
              fontSize: '1.28rem',
              fontWeight: 800,
              lineHeight: 1.25,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              margin: '28px 0 12px 0'
            }}
          >
            {renderInlineMarkdown(headingMatch[1])}
          </h2>
        );
        return;
      }

      const bulletMatch = line.match(/^[-*]\s+(.+)$/);
      if (bulletMatch) {
        bulletBuffer.push(bulletMatch[1]);
        return;
      }

      flushBullets(`${bIdx}-${lIdx}`);
      nodes.push(
        <p key={`${bIdx}-${lIdx}-p`} style={{ marginBottom: '18px' }}>
          {renderInlineMarkdown(line)}
        </p>
      );
    });

    flushBullets(`${bIdx}-end`);
  });

  return nodes;
}

export default function ArticleDetailPage() {
  const params = useParams();
  const articleId = (params?.slug || params?.id) as string;
  const article = getArticleById(articleId);

  useEffect(() => {
    if (articleId === 'the-vanity-of-alina-habba-mildon') {
      window.location.replace('/us/the-vanity-of-alina-habba-mildon');
    }
  }, [articleId]);

  if (!article) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <CurvedHeader />
        <div className="aura-container" style={{ padding: '80px 20px', textAlign: 'left', flex: 1 }}>
          <h2 className="font-heading" style={{ fontSize: '2rem', marginBottom: '16px' }}>Story Not Found</h2>
          <Link href="/" className="aura-pill" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
            Return to Homepage
          </Link>
        </div>
        <CurvedFooter />
      </main>
    );
  }

  const allArts = getAllArticles();
  const relatedArticles = allArts.filter(a => a.id !== article.id && (a.category === article.category || a.kicker === article.kicker)).slice(0, 5);
  const trendingSidebar = allArts.filter(a => a.id !== article.id).slice(0, 4);

  const authorDeskSlug = getAuthorSlugFromName(article.author.role || article.author.name);
  const authorProfile =
    AUTHORS_DATA[authorDeskSlug] ||
    Object.values(AUTHORS_DATA).find(
      a => a.name.toLowerCase().includes(article.author.name.toLowerCase()) || article.author.name.toLowerCase().includes(a.name.toLowerCase())
    );

  const isAlinaHabba = article.id === 'the-vanity-of-alina-habba-mildon';

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <CurvedHeader activeCategory={article.category} />

      {/* Main Left-Aligned Layout Spread */}
      <div className="aura-container" style={{ padding: '20px 20px 48px 20px', flex: 1 }}>
        
        {/* Breadcrumb Navigation - Left Aligned */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>
            <ArrowLeft size={12} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href={`/${getCategorySlugFromCategoryName(article.category)}`} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            {article.category}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--brand-primary)', fontWeight: 800 }}>Dispatch</span>
        </div>

        {/* 12-Column Left-Aligned Broadsheet Grid */}
        <div className="grid-12-split-8-4" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '32px',
          alignItems: 'start'
        }}>
          
          {/* ================= LEFT MAIN COLUMN (8 COLS / LEFT ALIGNED) ================= */}
          <article style={{ gridColumn: 'span 8', borderRight: '1px solid var(--border-rule)', paddingRight: '32px' }}>
            
            {/* Kicker & Top Actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="aura-pill">
                  {article.category}
                </span>
                <span style={{
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  padding: '2px 7px',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-surface-elevated)'
                }}>
                  {article.reportingType || (
                    article.category === 'Opinion'
                      ? 'Opinion'
                      : article.sources?.some(s => isPrimaryOfficialUrl(s.url))
                        ? 'Public-Record & News Synthesis'
                        : 'Wire & News Synthesis'
                  )}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ArticleShareMenu 
                  title={article.title}
                  summary={article.summary}
                  url={getArticleUrl(article)}
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="font-heading" style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)',
              fontWeight: 900,
              lineHeight: 1.14,
              color: 'var(--text-primary)',
              letterSpacing: '-0.035em',
              margin: isAlinaHabba ? '0 auto 12px auto' : '0 0 12px 0',
              textAlign: isAlinaHabba ? 'center' : 'left'
            }}>
              {article.title}
            </h1>

            {/* Sub-headline / Summary */}
            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.48,
              margin: isAlinaHabba ? '0 auto 16px auto' : '0 0 16px 0',
              textAlign: isAlinaHabba ? 'center' : 'left'
            }}>
              {article.summary}
            </p>

            {/* Byline Strip */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
              borderTop: '1px solid var(--border-rule)',
              borderBottom: '1px solid var(--border-rule)',
              padding: '10px 0',
              marginBottom: '20px',
              fontSize: '0.74rem',
              color: 'var(--text-muted)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link href={`/author/${authorDeskSlug}`} style={{ fontWeight: 800, color: 'var(--text-primary)', textDecoration: 'none' }}>
                  By {article.author.name}
                </Link>
                <span>•</span>
                <span>{article.author.role || 'Staff Correspondent'}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>{article.publishedAt}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Large Featured Image */}
            <div style={{ width: '100%', marginBottom: '20px' }}>
              <div className="aura-img-wrap" style={{ height: 'clamp(280px, 52vw, 560px)', width: '100%', marginBottom: '6px' }}>
                <img src={article.imageUrl} alt={article.title} className="aura-card-img" style={{ objectPosition: 'center 20%' }} />
              </div>
              {(article.imageCaption || article.imageCredit) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  <span>{article.imageCaption || ''}</span>
                  <span>{article.imageCredit || ''}</span>
                </div>
              )}
            </div>

            {/* Key Takeaways Box */}
            {article.bullets && (
              <div style={{
                backgroundColor: 'var(--bg-subtle)',
                borderLeft: '3px solid var(--badge-red-bg)',
                padding: '14px 16px',
                marginBottom: '24px'
              }}>
                <span className="aura-pill" style={{ marginBottom: '6px' }}>
                  Key Developments
                </span>
                <ul style={{ listStyle: 'disc', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {article.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Editorial Body Prose */}
            <div style={{
              fontSize: '0.98rem',
              lineHeight: 1.75,
              color: 'var(--text-primary)',
              marginBottom: '36px'
            }}>
              {article.body ? (
                renderArticleBody(article.body)
              ) : (
                <p style={{ marginBottom: '18px' }}>
                  {article.summary}
                </p>
              )}
            </div>

            {/* Verified Sources Breakdown */}
            {article.sources && article.sources.length > 0 ? (() => {
              const primarySources = article.sources.filter((s: ArticleSource) => isPrimaryOfficialUrl(s.url));
              const secondarySources = article.sources.filter((s: ArticleSource) => !isPrimaryOfficialUrl(s.url));
              return (
                <div style={{ display: 'grid', gap: '14px', marginBottom: '28px' }}>
                  {primarySources.length > 0 && (
                    <section
                      aria-label="Primary Records and Official Sources"
                      style={{
                        padding: '16px 18px',
                        backgroundColor: 'var(--bg-surface-elevated)',
                        border: '1px solid var(--border-rule)',
                        borderLeft: '3px solid var(--border-strong)'
                      }}
                    >
                      <h2 className="font-heading" style={{ fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-primary)', margin: '0 0 10px 0' }}>
                        Primary Records &amp; Official Sources
                      </h2>
                      <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '7px', fontSize: '0.84rem', lineHeight: 1.45 }}>
                        {primarySources.map((src, sIdx) => (
                          <li key={sIdx}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                            >
                              {src.label}
                            </a>
                            {src.publisher ? <span style={{ color: 'var(--text-secondary)' }}> — {src.publisher}</span> : null}
                            {src.date ? <span style={{ color: 'var(--text-muted)' }}> ({src.date})</span> : null}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {secondarySources.length > 0 && (
                    <section
                      aria-label="Sources and Further Reading"
                      style={{
                        padding: '16px 18px',
                        backgroundColor: 'var(--bg-surface-elevated)',
                        border: '1px solid var(--border-rule)',
                        borderLeft: '3px solid var(--border-hairline)'
                      }}
                    >
                      <h2 className="font-heading" style={{ fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-primary)', margin: '0 0 4px 0' }}>
                        Sources &amp; Further Reading
                      </h2>
                      <p style={{ margin: '0 0 10px 0', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Referenced news reporting and background coverage cited in this dispatch.
                      </p>
                      <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '7px', fontSize: '0.84rem', lineHeight: 1.45 }}>
                        {secondarySources.map((src, sIdx) => (
                          <li key={sIdx}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                            >
                              {src.label}
                            </a>
                            {src.publisher ? <span style={{ color: 'var(--text-secondary)' }}> — {src.publisher}</span> : null}
                            {src.date ? <span style={{ color: 'var(--text-muted)' }}> ({src.date})</span> : null}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              );
            })() : (
              <section
                aria-label="Source Archive Notice"
                style={{
                  marginBottom: '28px',
                  padding: '14px 16px',
                  backgroundColor: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-rule)',
                  borderLeft: '3px solid var(--border-hairline)',
                  fontSize: '0.8rem',
                  lineHeight: 1.5,
                  color: 'var(--text-secondary)'
                }}
              >
                <strong style={{ color: 'var(--text-primary)' }}>Source Archive Notice:</strong>{' '}
                This archived dispatch does not currently include clickable external source links. Readers seeking primary records or wishing to request a factual review may submit documentation via our{' '}
                <Link href="/corrections" style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'underline' }}>
                  Corrections &amp; Clarifications Desk
                </Link>.
              </section>
            )}

            {/* End of Article Share Bar */}
            <div style={{
              marginTop: '36px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-rule)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px'
            }}>
              <div>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
                  Share this story
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  Distribute this dispatch to social platforms and discussion networks.
                </span>
              </div>
              <ArticleShareMenu 
                title={article.title}
                summary={article.summary}
                url={getArticleUrl(article)}
                triggerText="Share Story"
                align="right"
              />
            </div>

          </article>

          {/* ================= RIGHT STICKY SIDEBAR (4 COLS) ================= */}
          <aside style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* 1. Author Dossier Card */}
            <div style={{ borderBottom: '1px solid var(--border-rule)', paddingBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className="aura-pill">
                  About The Byline
                </span>
              </div>

              <div style={{ marginBottom: '8px' }}>
                <Link href={`/author/${authorDeskSlug}`} style={{ textDecoration: 'none' }}>
                  <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
                    {article.author.name}
                  </strong>
                </Link>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  {authorProfile?.bureau || article.author.role}
                </span>
              </div>

              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4, margin: '0 0 10px 0' }}>
                {authorProfile?.bio?.slice(0, 140) || 'Newsroom desk synthesis and public-record reporting across active coverage sections.'}...
              </p>

              <Link href={`/author/${authorDeskSlug}`} style={{ fontSize: '0.7rem', color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'none' }}>
                View Full Byline Archive →
              </Link>
            </div>

            {/* 2. Realtime Related Wire Stories */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '2px solid var(--brand-primary)', paddingBottom: '4px' }}>
                <span className="aura-pill">
                  More in {article.category}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {relatedArticles.map((rel, idx) => (
                  <div
                    key={rel.id}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      paddingBottom: idx !== relatedArticles.length - 1 ? '12px' : '0',
                      borderBottom: idx !== relatedArticles.length - 1 ? '1px solid var(--border-rule)' : 'none'
                    }}
                  >
                    <Link href={getArticleUrl(rel)} style={{ display: 'block', textDecoration: 'none' }}>
                      <div className="aura-img-wrap" style={{ width: '75px', height: '60px', flexShrink: 0 }}>
                        <img src={rel.imageUrl} alt={rel.title} className="aura-card-img" />
                      </div>
                    </Link>

                    <div style={{ flex: 1 }}>
                      <span className="aura-pill" style={{ marginBottom: '2px' }}>
                        {rel.category}
                      </span>
                      <Link href={getArticleUrl(rel)} style={{ textDecoration: 'none' }}>
                        <h4 className="font-heading" style={{ fontSize: '0.78rem', fontWeight: 800, lineHeight: 1.25, color: 'var(--text-primary)', margin: '2px 0 2px 0' }}>
                          {rel.title}
                        </h4>
                      </Link>
                      <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                        {rel.publishedAt} • {rel.readTime}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Trending Global Dispatches */}
            <div style={{ borderTop: '1px solid var(--border-rule)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <span className="aura-pill">
                  Trending
                </span>
                <strong style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>Most Read Today</strong>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {trendingSidebar.map((trend, i) => (
                  <div key={trend.id} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <span className="font-mono" style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--brand-primary)', width: '18px' }}>
                      0{i + 1}
                    </span>
                    <Link href={getArticleUrl(trend)} style={{ textDecoration: 'none', flex: 1 }}>
                      <p style={{ fontSize: '0.76rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--text-primary)', margin: 0 }}>
                        {trend.title}
                      </p>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

          </aside>

        </div>

      </div>

      <CurvedFooter />
    </main>
  );
}
