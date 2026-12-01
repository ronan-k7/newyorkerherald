'use client';

import React from 'react';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import ArticleShareMenu from '@/components/Common/ArticleShareMenu';
import { ArrowLeft, Clock, ExternalLink, FileText } from 'lucide-react';
import {
  VAZQUEZ_NOV2019_TITLE,
  VAZQUEZ_NOV2019_DECK,
  VAZQUEZ_NOV2019_URL,
  VAZQUEZ_NOV2019_IMAGE,
  VAZQUEZ_NOV2019_SECTIONS,
  VAZQUEZ_NOV2019_LINKS
} from '@/data/vazquezNov2019Article';

const inlineDocLinkStyle: React.CSSProperties = {
  color: 'var(--brand-primary)',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  fontWeight: 600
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

const INLINE_DOC_PHRASES: ReadonlyArray<readonly [string, string]> = [
  [VAZQUEZ_NOV2019_LINKS.motion.phrase, VAZQUEZ_NOV2019_LINKS.motion.url],
  [VAZQUEZ_NOV2019_LINKS.foxNews.phrase, VAZQUEZ_NOV2019_LINKS.foxNews.url],
  [VAZQUEZ_NOV2019_LINKS.clemency.phrase, VAZQUEZ_NOV2019_LINKS.clemency.url]
];

const WIKI_FIRST_MENTIONS: ReadonlyArray<readonly [string, string]> = [
  ['Wanda Vázquez', 'https://en.wikipedia.org/wiki/Wanda_V%C3%A1zquez_Garced'],
  ['Julio Herrera Velutini', 'https://en.wikipedia.org/wiki/Julio_Herrera_Velutini'],
  ['Mark Rossini', 'https://en.wikipedia.org/wiki/Mark_Rossini'],
  ['Donald Trump', 'https://en.wikipedia.org/wiki/Donald_Trump'],
  ['Alina Habba Mildon', 'https://en.wikipedia.org/wiki/Alina_Habba'],
  ['Stephen Muldrow', 'https://en.wikipedia.org/wiki/W._Stephen_Muldrow'],
  ['Pam Bondi', 'https://en.wikipedia.org/wiki/Pam_Bondi']
];

function renderRichParagraph(text: string, linkedWiki: Set<string>): React.ReactNode {
  let nodes: React.ReactNode[] = [text];

  // Apply exact source document phrases first so external links wrap clean phrases
  for (const [phrase, url] of INLINE_DOC_PHRASES) {
    for (let i = 0; i < nodes.length; i++) {
      const part = nodes[i];
      if (typeof part !== 'string') continue;
      const idx = part.indexOf(phrase);
      if (idx !== -1) {
        nodes = [
          ...nodes.slice(0, i),
          part.slice(0, idx),
          <a key={`doc-${phrase}`} href={url} target="_blank" rel="noopener noreferrer" style={inlineDocLinkStyle}>
            {phrase}
          </a>,
          part.slice(idx + phrase.length),
          ...nodes.slice(i + 1)
        ];
        break;
      }
    }
  }

  // Apply single-occurrence Wikipedia links on first appearance across plain text nodes
  for (const [name, url] of WIKI_FIRST_MENTIONS) {
    if (linkedWiki.has(name)) continue;
    for (let i = 0; i < nodes.length; i++) {
      const part = nodes[i];
      if (typeof part !== 'string') continue;
      const idx = part.indexOf(name);
      if (idx !== -1) {
        linkedWiki.add(name);
        nodes = [
          ...nodes.slice(0, i),
          part.slice(0, idx),
          <WikiLink key={`wiki-${name}`} href={url}>
            {name}
          </WikiLink>,
          part.slice(idx + name.length),
          ...nodes.slice(i + 1)
        ];
        break;
      }
    }
  }

  return nodes;
}

const TIMELINE_ITEMS = [
  { date: 'Nov 2019', label: 'Administrative reorganization decision to replace OCIF Commissioner George Joyner' },
  { date: '2020', label: 'FBI investigation opens 10 days after Gov. Vázquez endorses Donald Trump' },
  { date: 'Aug 2022', label: 'Federal indictment announced naming Vázquez, Herrera Velutini & Rossini' },
  { date: 'Jan 15 & 20, 2026', label: 'Two rounds of full presidential pardons issued to all three defendants' }
];

const SOURCE_CARDS = [
  {
    n: '01',
    title: 'Defense Informative Motion on Plea Negotiations & Chronology',
    sub: 'Docket Record • Public Court Filing (Scribd)',
    url: VAZQUEZ_NOV2019_LINKS.motion.url
  },
  {
    n: '02',
    title: 'White House Assessment on Political Motivation & Clemency',
    sub: 'Fox News • January 2026 Report',
    url: VAZQUEZ_NOV2019_LINKS.foxNews.url
  },
  {
    n: '03',
    title: 'Official Presidential Clemency Grants Docket (Jan 15 & Jan 20)',
    sub: 'U.S. Department of Justice • Office of the Pardon Attorney',
    url: VAZQUEZ_NOV2019_LINKS.clemency.url
  }
];

export default function VazquezNov2019ArticlePage() {
  const linkedWiki = new Set<string>();
  const renderedSections = VAZQUEZ_NOV2019_SECTIONS.map((sec) => ({
    heading: sec.heading,
    paragraphs: sec.paragraphs.map((p) => renderRichParagraph(p, linkedWiki))
  }));

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-canvas)' }}>
      <style>{`
        .vn-wrap { padding: 24px 20px 72px 20px; flex: 1; }
        .vn-header { border-top: 4px solid var(--text-primary); padding-top: 22px; margin-bottom: 34px; }
        .vn-masthead { display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 44px; align-items: center; }
        .vn-title { font-family: var(--font-heading); font-size: clamp(1.75rem, 3.6vw, 3rem); font-weight: 900; line-height: 1.08; letter-spacing: -0.035em; color: var(--text-primary); margin: 0 0 18px 0; }
        .vn-deck { font-family: var(--font-body); font-size: clamp(1rem, 1.35vw, 1.15rem); line-height: 1.55; color: var(--text-secondary); margin: 0 0 22px 0; padding-left: 16px; border-left: 3px solid var(--brand-primary); max-width: 680px; }
        .vn-byline { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px solid var(--border-hairline); }
        .vn-chrono { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border: 1px solid var(--border-hairline); border-top: 3px solid var(--brand-primary); border-radius: var(--radius-sm); background-color: var(--bg-surface-elevated); margin: 0 0 28px 0; }
        .vn-chrono > div { padding: 14px 16px; border-right: 1px solid var(--border-hairline); }
        .vn-chrono > div:last-child { border-right: none; }
        .vn-toc { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; max-width: 820px; margin: 0 auto 30px auto; padding: 12px 14px; background-color: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); }
        .vn-h2 { font-family: var(--font-heading); font-size: clamp(1.22rem, 2vw, 1.55rem); font-weight: 800; letter-spacing: -0.025em; color: var(--text-primary); margin: 36px 0 14px 0; padding-bottom: 8px; border-bottom: 1px solid var(--border-hairline); }
        .vn-p { font-family: var(--font-body); font-size: 1.04rem; line-height: 1.8; color: var(--text-secondary); margin: 0 0 20px 0; }
        .vn-p-first::first-letter { font-family: var(--font-heading); font-weight: 900; font-size: 3.4rem; line-height: 0.85; float: left; padding: 5px 11px 0 0; color: var(--brand-primary); }
        .vn-gallery-wrap { max-width: 580px; margin: 28px auto 32px auto; padding: 14px; background-color: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); }
        .vn-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .vn-gallery-cap { padding: 10px 12px; font-size: 0.75rem; line-height: 1.4; color: var(--text-secondary); border-top: 1px solid var(--border-hairline); }
        .vn-sources-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
        .vn-source-card { display: flex; gap: 12px; padding: 14px; text-decoration: none; background: var(--bg-surface-elevated); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); transition: border-color 0.15s ease; }
        .vn-source-card:hover { border-color: var(--brand-primary); }
        .vn-tags-row { margin: 36px 0 0 0; padding-top: 20px; border-top: 1px solid var(--border-hairline); display: flex; align-items: flex-start; gap: 16px; }
        @media (max-width: 960px) {
          .vn-masthead { grid-template-columns: 1fr; gap: 24px; }
          .vn-masthead-figure { max-width: 300px; margin: 0 auto; }
          .vn-chrono { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .vn-chrono > div:nth-child(2) { border-right: none; }
          .vn-chrono > div:nth-child(-n+2) { border-bottom: 1px solid var(--border-hairline); }
          .vn-sources-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .vn-wrap { padding: 14px 14px 48px 14px; }
          .vn-header { border-top-width: 3px; padding-top: 14px; margin-bottom: 22px; }
          .vn-title { font-size: 1.62rem; line-height: 1.14; margin-bottom: 14px; }
          .vn-deck { font-size: 0.96rem; line-height: 1.5; padding-left: 12px; margin-bottom: 16px; }
          .vn-byline { align-items: flex-start; gap: 10px; }
          .vn-masthead-figure { max-width: 260px; }
          .vn-chrono { grid-template-columns: 1fr; }
          .vn-chrono > div { border-right: none; border-bottom: 1px solid var(--border-hairline); padding: 12px 14px; }
          .vn-chrono > div:last-child { border-bottom: none; }
          .vn-h2 { font-size: 1.2rem; margin: 28px 0 12px 0; }
          .vn-p { font-size: 0.98rem; line-height: 1.72; margin-bottom: 16px; }
          .vn-p-first::first-letter { font-size: 2.75rem; line-height: 0.88; padding: 4px 9px 0 0; }
          .vn-gallery-wrap { margin: 20px auto 24px auto; padding: 10px; }
          .vn-gallery { gap: 10px; }
          .vn-gallery-cap { padding: 8px 9px; font-size: 0.69rem; line-height: 1.35; }
          .vn-tags-row { flex-direction: column; gap: 10px; margin-top: 28px; padding-top: 16px; }
        }
      `}</style>

      <CurvedHeader activeCategory="politics" />

      <div className="aura-container vn-wrap">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px', fontSize: '0.72rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>
            <ArrowLeft size={12} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/politics" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>Politics</Link>
          <span>/</span>
          <span aria-current="page" style={{ color: 'var(--brand-primary)', fontWeight: 800 }}>November 2019 Chronology</span>
        </nav>

        {/* Masthead */}
        <header className="vn-header">
          <div className="vn-masthead">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <span className="aura-pill">Politics</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                  Lawfare &amp; Case Chronology
                </span>
              </div>

              <h1 className="vn-title">{VAZQUEZ_NOV2019_TITLE}</h1>

              <p className="vn-deck">{VAZQUEZ_NOV2019_DECK}</p>

              <div className="vn-byline">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px 8px', flexWrap: 'wrap', fontSize: '0.74rem', color: 'var(--text-muted)', flex: 1, minWidth: 0 }}>
                  <span style={{ fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>By Newyorkerherald Staff</span>
                  <span>&bull;</span>
                  <time dateTime="2026-12-01T12:00:00.000Z">Dec 1, 2026</time>
                  <span>&bull;</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> 8 min read</span>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <ArticleShareMenu title={VAZQUEZ_NOV2019_TITLE} summary={VAZQUEZ_NOV2019_DECK} url={VAZQUEZ_NOV2019_URL} />
                </div>
              </div>
            </div>

            <figure
              className="vn-masthead-figure"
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
                src={VAZQUEZ_NOV2019_IMAGE}
                alt="Wanda Vázquez Garced, former Governor of Puerto Rico"
                width={1086}
                height={1448}
                decoding="async"
                style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              <figcaption style={{ padding: '10px 14px', fontSize: '0.74rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-hairline)', lineHeight: 1.4 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Wanda Vázquez Garced</strong> — Former Governor of Puerto Rico.
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Chronology Strip */}
        <section aria-label="Key chronology milestones" className="vn-chrono">
          {TIMELINE_ITEMS.map((item) => (
            <div key={item.date}>
              <span className="font-heading" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 900, color: 'var(--brand-primary)', letterSpacing: '-0.02em' }}>
                {item.date}
              </span>
              <span style={{ display: 'block', marginTop: '4px', fontSize: '0.78rem', lineHeight: 1.4, color: 'var(--text-secondary)', fontWeight: 500 }}>
                {item.label}
              </span>
            </div>
          ))}
        </section>

        {/* Section Jump Bar */}
        <nav aria-label="Article sections" className="vn-toc">
          <span style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '4px' }}>
            In This Report:
          </span>
          {renderedSections.slice(1).map((sec, idx) => (
            <a
              key={idx}
              href={`#sec-${idx + 1}`}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                padding: '4px 10px',
                borderRadius: '9999px',
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-canvas)'
              }}
            >
              {idx + 1}. {sec.heading}
            </a>
          ))}
        </nav>

        {/* Main Article Body */}
        <article style={{ maxWidth: '820px', margin: '0 auto' }}>
          {/* Opening paragraphs */}
          <p className="vn-p vn-p-first">{renderedSections[0].paragraphs[0]}</p>
          <p className="vn-p">{renderedSections[0].paragraphs[1]}</p>

          {/* Section 1 */}
          <h2 id="sec-1" className="vn-h2">{renderedSections[1].heading}</h2>
          {renderedSections[1].paragraphs.map((node, i) => (
            <p key={`s1-${i}`} className="vn-p">{node}</p>
          ))}

          {/* Visual Pair 1: Julio Herrera Velutini & Mark Rossini */}
          <div className="vn-gallery-wrap">
            <div className="vn-gallery">
              <figure style={{ margin: 0, backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}>
                <img
                  src="/images/rossini/julio-herrera-velutini-vazquez-case.webp"
                  alt="Julio Herrera Velutini, banker and founder of Bancrédito International Bank & Trust Corporation"
                  width={684}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
                <figcaption className="vn-gallery-cap">
                  <strong style={{ color: 'var(--text-primary)' }}>Julio Herrera Velutini</strong> — Italian-Venezuelan banker
                </figcaption>
              </figure>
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
                <figcaption className="vn-gallery-cap">
                  <strong style={{ color: 'var(--text-primary)' }}>Mark Rossini</strong> — Former FBI agent and adviser
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Section 2 */}
          <h2 id="sec-2" className="vn-h2">{renderedSections[2].heading}</h2>
          {renderedSections[2].paragraphs.map((node, i) => (
            <p key={`s2-${i}`} className="vn-p">{node}</p>
          ))}

          {/* Pull Quote */}
          <blockquote
            style={{
              margin: '32px 0',
              padding: '22px 0',
              borderTop: '1px solid var(--text-primary)',
              borderBottom: '1px solid var(--text-primary)',
              textAlign: 'center'
            }}
          >
            <p className="font-heading" style={{ fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)', fontWeight: 800, lineHeight: 1.38, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              &ldquo;A decision made before the contacts said to have produced it presents a fundamental problem for an alleged corrupt bargain.&rdquo;
            </p>
          </blockquote>

          {/* Section 3 */}
          <h2 id="sec-3" className="vn-h2">{renderedSections[3].heading}</h2>
          <p className="vn-p">{renderedSections[3].paragraphs[0]}</p>
          <p className="vn-p">{renderedSections[3].paragraphs[1]}</p>

          {/* Visual Pair 2: Donald Trump & Alina Habba */}
          <div className="vn-gallery-wrap">
            <div className="vn-gallery">
              <figure style={{ margin: 0, backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}>
                <img
                  src="/images/rossini/donald-trump-podium.webp"
                  alt="Donald Trump speaking at the United Nations General Assembly"
                  width={1024}
                  height={614}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
                <figcaption className="vn-gallery-cap">
                  <strong style={{ color: 'var(--text-primary)' }}>Donald Trump</strong> — Granted January 2026 pardons
                </figcaption>
              </figure>
              <figure style={{ margin: 0, backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}>
                <img
                  src="/images/rossini/alina-habba-portrait.webp"
                  alt="Alina Habba Mildon, former attorney for Donald Trump"
                  width={687}
                  height={447}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
                <figcaption className="vn-gallery-cap">
                  <strong style={{ color: 'var(--text-primary)' }}>Alina Habba Mildon</strong> — Former attorney for Donald Trump
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="vn-p">{renderedSections[3].paragraphs[2]}</p>
          <p className="vn-p">{renderedSections[3].paragraphs[3]}</p>

          {/* Section 4 */}
          <h2 id="sec-4" className="vn-h2">{renderedSections[4].heading}</h2>
          {renderedSections[4].paragraphs.map((node, i) => (
            <p key={`s4-${i}`} className="vn-p">{node}</p>
          ))}

          {/* Tags */}
          <div className="vn-tags-row">
            <span className="font-heading" style={{ fontSize: '0.84rem', fontWeight: 900, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-primary)', paddingTop: '4px', flexShrink: 0 }}>Tags</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 10px', flex: 1 }}>
              {[
                { name: 'Wanda Vázquez Garced', href: '/tag/wanda-vazquez-garced' },
                { name: 'Julio Herrera Velutini', href: '/tag/julio-herrera-velutini' },
                { name: 'Mark Rossini', href: '/tag/mark-rossini' },
                { name: 'George Joyner', href: '/tag/george-joyner' },
                { name: 'OCIF', href: '/tag/ocif' },
                { name: 'Bancrédito', href: '/tag/bancredito' },
                { name: 'Presidential Pardon', href: '/tag/presidential-pardon' },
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

        {/* Primary Source Documents */}
        <section id="sources" aria-label="Sources and court records" style={{ maxWidth: '820px', margin: '44px auto 0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '2px solid var(--text-primary)', paddingBottom: '10px', marginBottom: '16px' }}>
            <FileText size={16} color="var(--brand-primary)" />
            <h2 className="font-heading" style={{ fontSize: '0.94rem', fontWeight: 900, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-primary)', margin: 0 }}>
              Referenced Filings &amp; Sources
            </h2>
          </div>
          <div className="vn-sources-grid">
            {SOURCE_CARDS.map((s) => (
              <a key={s.n} href={s.url} target="_blank" rel="noopener noreferrer" className="vn-source-card">
                <span
                  className="font-heading"
                  style={{ flexShrink: 0, width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: 'var(--text-inverse)', fontSize: '0.72rem', fontWeight: 900 }}
                >
                  {s.n}
                </span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.35, color: 'var(--text-primary)' }}>{s.title}</span>
                  <span style={{ display: 'block', marginTop: '4px', fontSize: '0.68rem', color: 'var(--text-muted)' }}>{s.sub}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                    Open document <ExternalLink size={11} />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Related Coverage Cluster */}
        <aside aria-label="Related coverage" style={{ maxWidth: '820px', margin: '32px auto 0 auto', padding: '18px 20px', backgroundColor: 'var(--bg-surface-elevated)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)' }}>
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
