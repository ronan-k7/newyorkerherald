import type { Metadata } from 'next';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Corrections & Clarifications Log | Newyorkerherald',
  description:
    'Public record of corrections, clarifications, retractions, and sourcing updates issued by Newyorkerherald.',
  alternates: {
    canonical: `${SITE_URL}/corrections`,
  },
};

interface CorrectionEntry {
  date: string;
  scope: string;
  summary: string;
  details?: string[];
}

const CORRECTIONS_LOG: CorrectionEntry[] = [
  {
    date: 'Dec 15, 2026',
    scope: 'Source Box Labeling, Timestamps, Author Consolidation & Crawl Hygiene',
    summary:
      'Separated primary official/court records ("Primary Records & Official Sources") from secondary media citations ("Sources & Further Reading"), added explicit reporting-type labels, added direct Louisiana Secretary of State election portal sourcing, consolidated duplicate /author/staff into /author/editorial-board (HTTP 308) with exact live dispatch counts, enforced noindex/nofollow on 404 responses, redirected uppercase category URLs to lowercase canonical paths, added staggered real UTC publication times on recent dispatches, aligned About & Schema disclosures, and clarified non-affiliation with The New Yorker and the historic New York Herald.',
  },
  {
    date: 'Dec 10, 2026',
    scope: 'Publication Timestamps & Metadata',
    summary:
      'Corrected UTC timestamp serialization in site metadata, NewsArticle JSON-LD, and XML sitemaps so date-only dispatches no longer resolve to a future midday UTC timestamp.',
  },
  {
    date: 'Dec 8, 2026',
    scope: 'Article Template & Boilerplate Removal',
    summary:
      'Removed an erroneously hardcoded boilerplate paragraph ("Congressional testimony / sovereign compute clusters"), synthetic fallback pull-quote, and generic fallback photo-credit strings from the standard article template.',
  },
  {
    date: 'Dec 8, 2026',
    scope: 'Unverified Investigations Retired (HTTP 410)',
    summary:
      'Unpublished four investigative dispatches whose central claims lacked verifiable primary documentation, and retired paused wire categories (Entertainment, Sports, Science) with HTTP 410 Gone:',
    details: [
      '/investigation/audit-reveals-410m-misallocated-in-nyc-emergency-shelter-contracts-as-comptroller-demands-clawback — Retired because the cited 184-page audit, 45,000 invoices, criminal referrals, and unlinked $410.8M shelter billing allegations could not be substantiated against public NYC Comptroller records.',
      '/investigation/doj-prosecutor-overseeing-trump-foes-probe-abruptly-resigns — Retired because claims referencing confidential DOJ memoranda and four anonymous officials lacked linked source records, on-the-record verification, or right-of-reply documentation.',
      '/investigation/the-ai-power-crunch-how-surging-data-center-demand-and-grid-congestion-are-testing-america-s-energy-capacity — Retired because claims of six-month telemetry, confidential utility agreements, and unnamed interviews lacked published methodology or verifiable underlying datasets.',
      '/investigation/investigation-trump-directs-doj-to-probe-incoming-democrats — Retired because extraordinary investigative allegations lacked verifiable primary filings, named reporting accountability, or corroborating public records.',
    ],
  },
];

export default function CorrectionsPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-canvas)' }}>
      <CurvedHeader activeCategory="All" />

      <div className="aura-container" style={{ padding: '32px 20px 72px 20px', flex: 1, maxWidth: '880px' }}>
        <div style={{ borderTop: '4px solid var(--text-primary)', paddingTop: '20px', marginBottom: '28px' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary)',
              marginBottom: '8px',
            }}
          >
            Accountability &amp; Standards
          </span>
          <h1
            className="font-heading"
            style={{
              fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              color: 'var(--text-primary)',
              margin: '0 0 12px 0',
            }}
          >
            Corrections &amp; Clarifications Log
          </h1>
          <p style={{ fontSize: '0.96rem', lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
            Newyorkerherald is committed to correcting factual errors, sourcing gaps, and technical metadata issues
            transparently. Significant post-publication updates are logged below.
          </p>
        </div>

        <section aria-label="Published corrections log" style={{ display: 'grid', gap: '16px', marginBottom: '36px' }}>
          {CORRECTIONS_LOG.map((entry) => (
            <article
              key={`${entry.date}-${entry.scope}`}
              style={{
                padding: '18px 20px',
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-hairline)',
                borderLeft: '4px solid var(--brand-primary)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <strong style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{entry.scope}</strong>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-primary)' }}>{entry.date}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {entry.summary}
              </p>
              {entry.details && entry.details.length > 0 && (
                <ul style={{ margin: '10px 0 0 0', paddingLeft: '18px', fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--text-secondary)', display: 'grid', gap: '6px' }}>
                  {entry.details.map((item) => (
                    <li key={item} style={{ overflowWrap: 'anywhere' }}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        <section
          aria-label="Report a correction"
          style={{
            padding: '18px 20px',
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          <h2 className="font-heading" style={{ fontSize: '0.95rem', fontWeight: 800, margin: '0 0 8px 0', color: 'var(--text-primary)' }}>
            Report an Error
          </h2>
          <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
            To request a factual correction or clarification, please include the article URL and supporting primary
            documentation via our{' '}
            <Link href="/contact" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
              Contact page
            </Link>{' '}
            or review our{' '}
            <Link href="/editorial-policy" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
              Editorial Policy
            </Link>
            .
          </p>
        </section>
      </div>

      <CurvedFooter />
    </main>
  );
}
