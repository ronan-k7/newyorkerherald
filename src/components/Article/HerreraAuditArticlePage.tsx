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

function WikiLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`View ${typeof children === 'string' ? children : 'profile'} on Wikipedia`}
      style={{
        color: 'inherit',
        textDecoration: 'underline',
        textDecorationColor: 'var(--brand-primary)',
        textUnderlineOffset: '3px',
        fontWeight: 600
      }}
    >
      {children}
    </a>
  );
}

const WIKI_FIRST_MENTIONS: ReadonlyArray<readonly [string, string]> = [
  ['Mark Rossini', 'https://en.wikipedia.org/wiki/Mark_Rossini'],
  ['Julio Herrera Velutini', 'https://en.wikipedia.org/wiki/Julio_Herrera_Velutini'],
  ['Wanda Vázquez Garced', 'https://en.wikipedia.org/wiki/Wanda_V%C3%A1zquez_Garced'],
  ['Donald Trump', 'https://en.wikipedia.org/wiki/Donald_Trump']
];

function renderWithWikiLinks(text: string, linked: Set<string>): React.ReactNode {
  let nodes: React.ReactNode[] = [text];
  for (const [name, url] of WIKI_FIRST_MENTIONS) {
    if (linked.has(name)) continue;
    for (let i = 0; i < nodes.length; i++) {
      const part = nodes[i];
      if (typeof part !== 'string') continue;
      const idx = part.indexOf(name);
      if (idx !== -1) {
        linked.add(name);
        nodes = [
          ...nodes.slice(0, i),
          part.slice(0, idx),
          <WikiLink key={name} href={url}>{name}</WikiLink>,
          part.slice(idx + name.length),
          ...nodes.slice(i + 1)
        ];
        break;
      }
    }
  }
  return nodes;
}

export default function HerreraAuditArticlePage() {
  const linkedNames = new Set<string>();
  const p = HERRERA_AUDIT_PARAGRAPHS.map((para) => renderWithWikiLinks(para, linkedNames));

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-canvas)' }}>
      <style>{`
        .ha-page-wrap { padding: 24px 20px 70px 20px; flex: 1; }
        .ha-header { border-top: 4px solid var(--text-primary); padding-top: 22px; margin-bottom: 44px; }
        .ha-masthead { display: grid; grid-template-columns: minmax(0, 1fr) 440px; gap: 40px; align-items: center; }
        .ha-title { font-family: var(--font-heading); font-size: clamp(1.8rem, 3.8vw, 3.1rem); font-weight: 900; line-height: 1.08; letter-spacing: -0.035em; color: var(--text-primary); margin: 0 0 18px 0; }
        .ha-deck { font-family: var(--font-body); font-size: clamp(1rem, 1.35vw, 1.16rem); line-height: 1.55; color: var(--text-secondary); margin: 0 0 22px 0; padding-left: 16px; border-left: 3px solid var(--brand-primary); max-width: 680px; }
        .ha-byline-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px solid var(--border-hairline); }
        .ha-p { font-family: var(--font-body); font-size: 1.04rem; line-height: 1.8; color: var(--text-secondary); margin: 0 0 22px 0; }
        .ha-p-first::first-letter { font-family: var(--font-heading); font-weight: 900; font-size: 3.4rem; line-height: 0.85; float: left; padding: 5px 11px 0 0; color: var(--brand-primary); }
        .ha-gallery-wrap { max-width: 520px; margin: 28px auto 34px auto; padding: 14px; background-color: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); }
        .ha-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
        .ha-gallery-cap { padding: 10px 12px; font-size: 0.75rem; line-height: 1.4; color: var(--text-secondary); border-top: 1px solid var(--border-hairline); }
        .ha-tags-row { margin: 36px 0 0 0; padding-top: 20px; border-top: 1px solid var(--border-hairline); display: flex; align-items: flex-start; gap: 16px; }
        .ha-related { max-width: 820px; margin: 36px auto 0 auto; padding: 20px 22px; background-color: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); }
        @media (max-width: 960px) {
          .ha-masthead { grid-template-columns: 1fr; gap: 24px; }
          .ha-masthead-figure { max-width: 540px; margin: 0 auto; }
        }
        @media (max-width: 640px) {
          .ha-page-wrap { padding: 14px 14px 48px 14px; }
          .ha-header { border-top-width: 3px; padding-top: 14px; margin-bottom: 26px; }
          .ha-title { font-size: 1.68rem; line-height: 1.14; margin-bottom: 14px; }
          .ha-deck { font-size: 0.96rem; line-height: 1.5; padding-left: 12px; margin-bottom: 16px; }
          .ha-byline-bar { align-items: flex-start; gap: 10px; }
          .ha-masthead-figure { max-width: 100%; }
          .ha-p { font-size: 0.98rem; line-height: 1.72; margin-bottom: 18px; }
          .ha-p-first::first-letter { font-size: 2.75rem; line-height: 0.88; padding: 4px 9px 0 0; }
          .ha-gallery-wrap { margin: 22px auto 24px auto; padding: 10px; }
          .ha-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
          .ha-gallery-cap { padding: 8px 9px; font-size: 0.69rem; line-height: 1.35; }
          .ha-tags-row { flex-direction: column; gap: 10px; margin-top: 28px; padding-top: 16px; }
          .ha-related { margin-top: 26px; padding: 16px; }
        }
      `}</style>

      <CurvedHeader activeCategory="politics" />

      <div className="aura-container ha-page-wrap">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px', fontSize: '0.72rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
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
        <header className="ha-header">
          <div className="ha-masthead">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <span className="aura-pill">Politics</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                  Puerto Rico Case
                </span>
              </div>

              <h1 className="ha-title">
                {HERRERA_AUDIT_TITLE}
              </h1>

              <p className="ha-deck">
                {HERRERA_AUDIT_DECK}
              </p>

              <div className="ha-byline-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px 8px', flexWrap: 'wrap', fontSize: '0.74rem', color: 'var(--text-muted)', flex: 1, minWidth: 0 }}>
                  <span style={{ fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>By Newyorkerherald Staff</span>
                  <span>&bull;</span>
                  <time dateTime="2026-11-30T12:00:00.000Z">Nov 30, 2026</time>
                  <span>&bull;</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> 4 min read</span>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <ArticleShareMenu title={HERRERA_AUDIT_TITLE} summary={HERRERA_AUDIT_DECK} url={HERRERA_AUDIT_URL} />
                </div>
              </div>
            </div>

            <figure
              className="ha-masthead-figure"
              style={{
                margin: '0 auto',
                width: '100%',
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden'
              }}
            >
              <img
                src={HERRERA_AUDIT_IMAGE}
                alt="Mark Rossini and Julio Herrera Velutini beside Bancrédito International Bank & Trust Corporation and financial audit documents"
                width={1024}
                height={576}
                decoding="async"
                style={{ width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
              />
              <figcaption style={{ padding: '10px 14px', fontSize: '0.74rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-hairline)', lineHeight: 1.4 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Mark Rossini and Julio Herrera Velutini</strong>, alongside Bancrédito International Bank &amp; Trust Corporation and financial audit records.
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Exact Verbatim Article Body */}
        <article style={{ maxWidth: '820px', margin: '0 auto' }}>
          <p className="ha-p ha-p-first">{p[0]}</p>
          <p className="ha-p">{p[1]}</p>
          <p className="ha-p">{p[2]}</p>

          {/* Supporting Portraits from Case Archive */}
          <div className="ha-gallery-wrap">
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
                <figcaption className="ha-gallery-cap">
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
                <figcaption className="ha-gallery-cap">
                  <strong style={{ color: 'var(--text-primary)' }}>Wanda Vázquez Garced</strong> — Former Governor of Puerto Rico
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="ha-p">{p[3]}</p>
          <p className="ha-p">
            {p[4]}{' '}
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
            {p[5]}{' '}
            <a
              href={HERRERA_AUDIT_LINKS.presidentialClemency.url}
              target="_blank"
              rel="noopener noreferrer"
              style={inlineDocLinkStyle}
            >
              {HERRERA_AUDIT_LINKS.presidentialClemency.label}
            </a>
          </p>
          <p className="ha-p">{p[6]}</p>

          {/* Tags */}
          <div className="ha-tags-row">
            <span className="font-heading" style={{ fontSize: '0.84rem', fontWeight: 900, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-primary)', paddingTop: '4px', flexShrink: 0 }}>Tags</span>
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
                  style={{ display: 'inline-flex', alignItems: 'center', padding: '5px 13px', borderRadius: '9999px', border: '1px solid var(--border-hairline)', color: 'var(--text-secondary)', fontSize: '0.78rem', fontWeight: 500, textDecoration: 'none' }}
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Related Coverage Cluster (outside article body so copy remains strictly verbatim) */}
        <aside aria-label="Related coverage" className="ha-related">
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
