'use client';

import React from 'react';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import ArticleShareMenu from '@/components/Common/ArticleShareMenu';
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  FileText,
} from 'lucide-react';
import {
  EDITORIAL4_TITLE,
  EDITORIAL4_DECK,
  EDITORIAL4_URL,
  EDITORIAL4_DATE,
  EDITORIAL4_IMAGE_HERRERA,
  EDITORIAL4_IMAGE_VAZQUEZ,
  EDITORIAL4_INTERNAL_LINKS,
  EDITORIAL4_PARAGRAPHS,
  EDITORIAL4_VAULT_DOCUMENTS,
  type Editorial4InlineLink,
} from '@/data/editorial4CourtRecordArticle';

const WIKI_FIRST_MENTIONS: ReadonlyArray<readonly [string, string]> = [
  ['Julio Herrera Velutini', 'https://en.wikipedia.org/wiki/Julio_Herrera_Velutini'],
  ['Wanda Vázquez Garced', 'https://en.wikipedia.org/wiki/Wanda_V%C3%A1zquez_Garced'],
];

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
        fontWeight: 600,
      }}
    >
      {children}
    </a>
  );
}

function renderTextWithInternalLinks(
  text: string,
  linkedPhrases: Set<string>
): React.ReactNode {
  let nodes: React.ReactNode[] = [text];

  for (const item of EDITORIAL4_INTERNAL_LINKS) {
    if (linkedPhrases.has(item.phrase)) continue;
    for (let i = 0; i < nodes.length; i++) {
      const part = nodes[i];
      if (typeof part !== 'string') continue;
      const idx = part.indexOf(item.phrase);
      if (idx !== -1) {
        linkedPhrases.add(item.phrase);
        nodes = [
          ...nodes.slice(0, i),
          part.slice(0, idx),
          <Link
            key={`internal-${item.phrase}`}
            href={item.href}
            title={item.title}
            style={{
              color: 'inherit',
              textDecoration: 'underline',
              textDecorationColor: 'var(--brand-primary)',
              textDecorationThickness: '1.5px',
              textUnderlineOffset: '3px',
              fontWeight: 600,
            }}
          >
            {item.phrase}
          </Link>,
          part.slice(idx + item.phrase.length),
          ...nodes.slice(i + 1),
        ];
        break;
      }
    }
  }

  for (const [name, url] of WIKI_FIRST_MENTIONS) {
    const key = `wiki:${name}`;
    if (linkedPhrases.has(key)) continue;
    for (let i = 0; i < nodes.length; i++) {
      const part = nodes[i];
      if (typeof part !== 'string') continue;
      const idx = part.indexOf(name);
      if (idx !== -1) {
        linkedPhrases.add(key);
        nodes = [
          ...nodes.slice(0, i),
          part.slice(0, idx),
          <WikiLink key={key} href={url}>
            {name}
          </WikiLink>,
          part.slice(idx + name.length),
          ...nodes.slice(i + 1),
        ];
        break;
      }
    }
  }

  return nodes.map((n, i) => <React.Fragment key={i}>{n}</React.Fragment>);
}

function CitationTrail({ citations }: { citations: Editorial4InlineLink[] }) {
  if (!citations.length) return null;
  return (
    <span className="ed4-cite-trail">
      {' '}
      {citations.map((c, idx) => (
        <React.Fragment key={`${c.label}-${idx}`}>
          {idx > 0 && <span style={{ color: 'var(--text-muted)' }}>; </span>}
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ed4-ext-link"
            title={c.meta}
          >
            <span>{c.label}</span>
            <ExternalLink size={11} style={{ flexShrink: 0, opacity: 0.8 }} />
          </a>
        </React.Fragment>
      ))}
    </span>
  );
}

const recordMetrics = [
  {
    value: 'June 20, 2025',
    label: 'Joint filing setting misdemeanor path',
    sub: 'Agreement before pardons',
  },
  {
    value: 'Jan 15, 2026',
    label: 'Initial clemency warrants',
    sub: 'Original federal prosecution',
  },
  {
    value: 'Jan 20, 2026',
    label: 'Amended pardon warrants',
    sub: 'Full & unconditional clemency',
  },
  {
    value: 'Jan 27, 2026',
    label: 'Final dismissal judgments',
    sub: 'Original & misdemeanor cases',
  },
];

export default function Editorial4CourtRecordPage() {
  const linkedPhrases = new Set<string>();

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <style>{`
        .ed4-masthead { display: grid; grid-template-columns: minmax(0, 1fr) 440px; gap: 40px; align-items: center; }
        .ed4-portraits { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .ed4-glance { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .ed4-glance > div { padding: 18px 20px; border-right: 1px solid var(--border-hairline); }
        .ed4-glance > div:last-child { border-right: none; }
        .ed4-vault { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .ed4-p { font-family: var(--font-serif); font-size: 1.19rem; line-height: 1.85; color: var(--text-secondary); margin: 0 0 26px 0; }
        .ed4-dropcap::first-letter { font-family: var(--font-heading); font-weight: 900; font-size: 4.1rem; line-height: 0.84; float: left; padding: 5px 7px 0 0; color: var(--brand-primary); }
        .ed4-ext-link { display: inline-flex; align-items: center; gap: 3px; font-family: var(--font-heading); font-size: 0.82rem; font-weight: 700; color: var(--brand-primary); text-decoration: underline; text-underline-offset: 3px; }
        .ed4-ext-link:hover { opacity: 0.82; }
        .ed4-vault-card { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 16px; text-decoration: none; background: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); transition: border-color 0.15s ease, transform 0.15s ease; }
        .ed4-vault-card:hover { border-color: var(--brand-primary); transform: translateY(-1px); }
        @media (max-width: 1040px) {
          .ed4-masthead { grid-template-columns: 1fr; gap: 28px; }
          .ed4-portraits { max-width: 520px; }
          .ed4-glance { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ed4-glance > div:nth-child(2) { border-right: none; }
          .ed4-glance > div:nth-child(-n+2) { border-bottom: 1px solid var(--border-hairline); }
        }
        @media (max-width: 720px) {
          .ed4-vault { grid-template-columns: 1fr; }
          .ed4-p { font-size: 1.08rem; line-height: 1.78; }
        }
      `}</style>

      <CurvedHeader activeCategory="opinion" />

      <div className="aura-container" style={{ padding: '24px 20px 72px 20px', flex: 1 }}>
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '24px',
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
            flexWrap: 'wrap',
          }}
        >
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={12} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/opinion" style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'none' }}>
            Opinion
          </Link>
        </nav>

        {/* ================= MASTHEAD ================= */}
        <header style={{ borderTop: '4px solid var(--text-primary)', paddingTop: '22px' }}>
          <div className="ed4-masthead">
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.05rem, 4vw, 3.35rem)',
                  fontWeight: 800,
                  lineHeight: 1.09,
                  letterSpacing: '-0.025em',
                  color: 'var(--text-primary)',
                  margin: '0 0 18px 0',
                }}
              >
                {EDITORIAL4_TITLE}
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.04rem, 1.45vw, 1.26rem)',
                  lineHeight: 1.52,
                  color: 'var(--text-secondary)',
                  margin: '0 0 22px 0',
                  paddingLeft: '18px',
                  borderLeft: '3px solid var(--brand-primary)',
                  maxWidth: '680px',
                }}
              >
                {EDITORIAL4_DECK}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-hairline)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                    fontSize: '0.76rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    By Newyorkerherald Staff
                  </span>
                  <span>&bull;</span>
                  <span>Published {EDITORIAL4_DATE}</span>
                  <span>&bull;</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> 4 min read
                  </span>
                </div>
                <ArticleShareMenu title={EDITORIAL4_TITLE} url={EDITORIAL4_URL} />
              </div>
            </div>

            {/* Dual Portrait Visual Pairing (Uploaded Portraits) */}
            <aside
              aria-label="Principal case figures"
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
              }}
            >
              <div className="ed4-portraits">
                <figure style={{ margin: 0 }}>
                  <div
                    style={{
                      overflow: 'hidden',
                      borderRadius: '2px',
                      border: '1px solid var(--border-hairline)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                  >
                    <img
                      src={EDITORIAL4_IMAGE_HERRERA}
                      alt="Julio Herrera Velutini"
                      style={{
                        width: '100%',
                        aspectRatio: '3 / 4',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        display: 'block',
                      }}
                    />
                  </div>
                  <figcaption
                    style={{
                      marginTop: '8px',
                      fontSize: '0.72rem',
                      lineHeight: 1.35,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>
                      <WikiLink href="https://en.wikipedia.org/wiki/Julio_Herrera_Velutini">
                        Julio Herrera Velutini
                      </WikiLink>
                    </strong>
                    <span>International banker</span>
                  </figcaption>
                </figure>

                <figure style={{ margin: 0 }}>
                  <div
                    style={{
                      overflow: 'hidden',
                      borderRadius: '2px',
                      border: '1px solid var(--border-hairline)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                  >
                    <img
                      src={EDITORIAL4_IMAGE_VAZQUEZ}
                      alt="Wanda Vázquez Garced"
                      style={{
                        width: '100%',
                        aspectRatio: '3 / 4',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        display: 'block',
                      }}
                    />
                  </div>
                  <figcaption
                    style={{
                      marginTop: '8px',
                      fontSize: '0.72rem',
                      lineHeight: 1.35,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>
                      <WikiLink href="https://en.wikipedia.org/wiki/Wanda_V%C3%A1zquez_Garced">
                        Wanda Vázquez Garced
                      </WikiLink>
                    </strong>
                    <span>Former Governor of Puerto Rico</span>
                  </figcaption>
                </figure>
              </div>
              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-hairline)',
                  fontSize: '0.69rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <span>2025&ndash;2026 Court &amp; Clemency Records</span>
                <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>Newyorkerherald Archive</span>
              </div>
            </aside>
          </div>
        </header>

        {/* ================= AT-A-GLANCE RECORD STRIP ================= */}
        <section
          aria-label="Court record at a glance"
          style={{
            margin: '38px 0 46px 0',
            border: '1px solid var(--border-hairline)',
            borderTop: '3px solid var(--brand-primary)',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-surface-elevated)',
          }}
        >
          <div className="ed4-glance">
            {recordMetrics.map((m) => (
              <div key={m.value}>
                <span
                  className="font-heading"
                  style={{
                    display: 'block',
                    fontSize: 'clamp(1.2rem, 1.9vw, 1.6rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.025em',
                    color: 'var(--text-primary)',
                    lineHeight: 1.15,
                  }}
                >
                  {m.value}
                </span>
                <span
                  style={{
                    display: 'block',
                    marginTop: '6px',
                    fontSize: '0.77rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    lineHeight: 1.3,
                  }}
                >
                  {m.label}
                </span>
                <span
                  style={{
                    display: 'block',
                    marginTop: '2px',
                    fontSize: '0.67rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  {m.sub}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= EDITORIAL BODY ================= */}
        <article style={{ maxWidth: '880px', margin: '0 auto' }}>
          {/* P1 & P2 */}
          <p className="ed4-p ed4-dropcap">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[0].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[0].citations} />
          </p>

          <p className="ed4-p">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[1].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[1].citations} />
          </p>

          {/* Verbatim Pull Quote from P1 */}
          <blockquote
            style={{
              margin: '34px 0 38px 0',
              padding: '24px 12px',
              borderTop: '1px solid var(--text-primary)',
              borderBottom: '1px solid var(--text-primary)',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.25rem, 2.3vw, 1.68rem)',
                fontStyle: 'italic',
                fontWeight: 600,
                lineHeight: 1.38,
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              &ldquo;An argument against lawfare gains credibility when it explains the
              government&rsquo;s retreat to a narrower resolution while acknowledging the guilty pleas
              that followed.&rdquo;
            </p>
          </blockquote>

          {/* P3 */}
          <p className="ed4-p">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[2].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[2].citations} />
          </p>

          {/* P4, P5 & P6 */}
          <p className="ed4-p">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[3].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[3].citations} />
          </p>

          <p className="ed4-p">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[4].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[4].citations} />
          </p>

          <p className="ed4-p">
            {renderTextWithInternalLinks(EDITORIAL4_PARAGRAPHS[5].text, linkedPhrases)}
            <CitationTrail citations={EDITORIAL4_PARAGRAPHS[5].citations} />
          </p>

          {/* Tags */}
          <div
            style={{
              margin: '36px 0 0 0',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-hairline)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
            }}
          >
            <span
              className="font-heading"
              style={{
                fontSize: '0.8rem',
                fontWeight: 900,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                paddingTop: '6px',
                flexShrink: 0,
              }}
            >
              Topics
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                { name: 'Opinion', href: '/opinion' },
                { name: 'Julio Herrera Velutini', href: '/tag/julio-herrera-velutini' },
                { name: 'Wanda Vázquez', href: '/tag/wanda-vazquez' },
                { name: 'Presidential Pardon', href: '/tag/presidential-pardon' },
                { name: 'Lawfare', href: '/tag/lawfare' },
                { name: 'Puerto Rico', href: '/tag/puerto-rico' },
              ].map((t) => (
                <Link
                  key={t.name}
                  href={t.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '5px 13px',
                    borderRadius: '9999px',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* ================= PRIMARY DOCUMENTS & SOURCES ================= */}
        <section
          id="sources"
          aria-label="Court filings, warrants and primary sources"
          style={{ maxWidth: '980px', margin: '48px auto 0 auto' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              borderBottom: '2px solid var(--text-primary)',
              paddingBottom: '9px',
              marginBottom: '16px',
            }}
          >
            <FileText size={17} color="var(--brand-primary)" />
            <h2
              className="font-heading"
              style={{
                fontSize: '0.95rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              Court Filings, Clemency Warrants &amp; Cited Reports
            </h2>
          </div>
          <div className="ed4-vault">
            {EDITORIAL4_VAULT_DOCUMENTS.map((doc) => (
              <a
                key={doc.code}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ed4-vault-card"
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginBottom: '5px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 900,
                        letterSpacing: '0.07em',
                        color: 'var(--brand-primary)',
                      }}
                    >
                      {doc.code}
                    </span>
                    <span
                      style={{
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                      }}
                    >
                      {doc.source}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 800,
                      lineHeight: 1.32,
                      color: 'var(--text-primary)',
                      marginBottom: '4px',
                    }}
                  >
                    {doc.title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      lineHeight: 1.48,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {doc.note}
                  </div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--brand-primary)',
                    marginTop: '4px',
                  }}
                >
                  Open record <ExternalLink size={12} />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>

      <CurvedFooter />
    </main>
  );
}
