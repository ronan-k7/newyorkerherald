'use client';

import React from 'react';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import ArticleShareMenu from '@/components/Common/ArticleShareMenu';
import { ArrowLeft, Clock } from 'lucide-react';
import {
  HERRERA_AUDIT_TITLE,
  HERRERA_AUDIT_DECK,
  HERRERA_AUDIT_URL,
  HERRERA_AUDIT_IMAGE,
  HERRERA_AUDIT_PARAGRAPHS,
  HERRERA_AUDIT_LINKS
} from '@/data/herreraAuditArticle';

const inlineDocLinkStyle: React.CSSProperties = {
  color: 'var(--brand-primary)',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  fontWeight: 500
};

export default function HerreraAuditArticlePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-canvas)' }}>
      <style>{`
        .ha-masthead { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 44px; align-items: center; }
        .ha-p { font-family: var(--font-serif); font-size: 1.18rem; line-height: 1.85; color: var(--text-secondary); margin: 0 0 24px 0; }
        .ha-p-first::first-letter { font-family: var(--font-heading); font-weight: 900; font-size: 4rem; line-height: 0.82; float: left; padding: 6px 12px 0 0; color: var(--brand-primary); }
        .ha-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
        @media (max-width: 960px) {
          .ha-masthead { grid-template-columns: 1fr; gap: 28px; }
          .ha-masthead-figure { order: -1; max-width: 280px; margin: 0 auto; }
        }
        @media (max-width: 600px) {
          .ha-gallery { grid-template-columns: 1fr; max-width: 280px; margin: 0 auto; }
          .ha-p { font-size: 1.06rem; line-height: 1.78; }
        }
      `}</style>

      <CurvedHeader activeCategory="politics" />

      <div className="aura-container" style={{ padding: '24px 20px 70px 20px', flex: 1 }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '26px', fontSize: '0.72rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>
            <ArrowLeft size={12} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/politics" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>Politics</Link>
          <span>/</span>
          <span aria-current="page" style={{ color: 'var(--brand-primary)', fontWeight: 800 }}>The Bank Audits &amp; OCIF</span>
        </nav>

        {/* Masthead */}
        <header style={{ borderTop: '4px solid var(--text-primary)', paddingTop: '22px', marginBottom: '44px' }}>
          <div className="ha-masthead">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '18px' }}>
                <span className="aura-pill">Politics</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                  Puerto Rico Case
                </span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.1rem, 4.2vw, 3.45rem)',
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                  color: 'var(--text-primary)',
                  margin: '0 0 20px 0'
                }}
              >
                {HERRERA_AUDIT_TITLE}
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.05rem, 1.5vw, 1.28rem)',
                  lineHeight: 1.52,
                  color: 'var(--text-secondary)',
                  margin: '0 0 24px 0',
                  paddingLeft: '18px',
                  borderLeft: '3px solid var(--brand-primary)',
                  maxWidth: '680px'
                }}
              >
                {HERRERA_AUDIT_DECK}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', paddingTop: '14px', borderTop: '1px solid var(--border-hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <span style={{ fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>By Newyorkerherald Staff</span>
                  <span>&bull;</span>
                  <time dateTime="2026-11-30T12:00:00.000Z">Nov 30, 2026</time>
                  <span>&bull;</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> 4 min read</span>
                </div>
                <ArticleShareMenu title={HERRERA_AUDIT_TITLE} summary={HERRERA_AUDIT_DECK} url={HERRERA_AUDIT_URL} />
              </div>
            </div>

            <figure
              className="ha-masthead-figure"
              style={{
                margin: 0,
                width: '100%',
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden'
              }}
            >
              <img
                src={HERRERA_AUDIT_IMAGE}
                alt="Julio Herrera Velutini, banker and founder of Bancrédito International Bank & Trust Corporation"
                width={1086}
                height={1448}
                decoding="async"
                style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              <figcaption style={{ padding: '10px 14px', fontSize: '0.74rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-hairline)', lineHeight: 1.4 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Julio Herrera Velutini</strong>, banker and founder of Bancrédito International Bank &amp; Trust Corporation.
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Exact Verbatim Article Body */}
        <article style={{ maxWidth: '820px', margin: '0 auto' }}>
          <p className="ha-p ha-p-first">{HERRERA_AUDIT_PARAGRAPHS[0]}</p>
          <p className="ha-p">{HERRERA_AUDIT_PARAGRAPHS[1]}</p>
          <p className="ha-p">{HERRERA_AUDIT_PARAGRAPHS[2]}</p>

          {/* Supporting Portraits from Case Archive */}
          <div
            style={{
              maxWidth: '520px',
              margin: '28px auto 34px auto',
              padding: '14px',
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <div className="ha-gallery">
              <figure style={{ margin: 0, backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}>
                <img
                  src="/images/rossini/mark-rossini-portrait.webp"
                  alt="Mark Rossini, former FBI agent who advised Julio Herrera Velutini"
                  width={764}
                  height={1019}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
                <figcaption style={{ padding: '10px 12px', fontSize: '0.75rem', lineHeight: 1.4, color: 'var(--text-secondary)', borderTop: '1px solid var(--border-hairline)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Mark Rossini</strong> — Former FBI agent who advised Herrera Velutini
                </figcaption>
              </figure>
              <figure style={{ margin: 0, backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}>
                <img
                  src="/images/rossini/wanda-vazquez-garced.webp"
                  alt="Wanda Vázquez Garced, former Governor of Puerto Rico"
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
                <figcaption style={{ padding: '10px 12px', fontSize: '0.75rem', lineHeight: 1.4, color: 'var(--text-secondary)', borderTop: '1px solid var(--border-hairline)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Wanda Vázquez Garced</strong> — Former Governor of Puerto Rico
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="ha-p">{HERRERA_AUDIT_PARAGRAPHS[3]}</p>
          <p className="ha-p">
            {HERRERA_AUDIT_PARAGRAPHS[4]}{' '}
            <a
              href={HERRERA_AUDIT_LINKS.defenseMotion.url}
              target="_blank"
              rel="noopener noreferrer"
              style={inlineDocLinkStyle}
            >
              {HERRERA_AUDIT_LINKS.defenseMotion.label}
            </a>
          </p>
          <p className="ha-p">
            {HERRERA_AUDIT_PARAGRAPHS[5]}{' '}
            <a
              href={HERRERA_AUDIT_LINKS.presidentialClemency.url}
              target="_blank"
              rel="noopener noreferrer"
              style={inlineDocLinkStyle}
            >
              {HERRERA_AUDIT_LINKS.presidentialClemency.label}
            </a>
          </p>
          <p className="ha-p">{HERRERA_AUDIT_PARAGRAPHS[6]}</p>

          {/* Tags */}
          <div style={{ margin: '40px 0 0 0', paddingTop: '20px', borderTop: '1px solid var(--border-hairline)', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <span className="font-heading" style={{ fontSize: '0.84rem', fontWeight: 900, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-primary)', paddingTop: '6px', flexShrink: 0 }}>Tags</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 10px', flex: 1 }}>
              {[
                { name: 'Mark Rossini', href: '/tag/mark-rossini' },
                { name: 'Julio Herrera Velutini', href: '/tag/julio-herrera-velutini' },
                { name: 'Wanda Vázquez Garced', href: '/tag/wanda-vazquez-garced' },
                { name: 'Bancrédito', href: '/tag/bancredito' },
                { name: 'OCIF', href: '/tag/ocif' },
                { name: 'Puerto Rico', href: '/tag/puerto-rico' }
              ].map((tag) => (
                <Link
                  key={tag.name}
                  href={tag.href}
                  style={{ display: 'inline-flex', alignItems: 'center', padding: '5px 14px', borderRadius: '9999px', border: '1px solid var(--border-hairline)', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 500, textDecoration: 'none' }}
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Related Coverage Cluster (outside article body so copy remains strictly verbatim) */}
        <aside aria-label="Related coverage" style={{ maxWidth: '820px', margin: '36px auto 0 auto', padding: '20px 22px', backgroundColor: 'var(--bg-surface-elevated)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)' }}>
          <h2 className="font-heading" style={{ fontSize: '0.78rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)', margin: '0 0 12px 0' }}>
            Related Coverage
          </h2>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '0.92rem', lineHeight: 1.5 }}>
            <li>
              <Link href="/politics/mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure" style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Mark Rossini Receives Second Full Pardon as Federal Case Moves Toward Closure
              </Link>
            </li>
            <li>
              <Link href="/opinion/wanda-vazquez-challenged-federal-prosecutors-over-disputed-allegations-at-sentencing" style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Wanda Vázquez Challenged Federal Prosecutors Over Disputed Allegations at Sentencing
              </Link>
            </li>
          </ul>
        </aside>
      </div>

      <CurvedFooter />
    </main>
  );
}
