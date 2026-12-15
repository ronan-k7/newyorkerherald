'use client';

import React from 'react';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';
import { ArrowLeft, CheckCircle2, Shield, Eye, FileText, Globe } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    {
      title: 'Verified Reporting',
      desc: 'Public-record reporting, linked court filings and government releases, and transparent citation of secondary news sources.',
      icon: Shield,
    },
    {
      title: 'Fast & Clear Updates',
      desc: 'Rapid breaking news reporting paired with clear prose and meaningful context.',
      icon: Globe,
    },
    {
      title: 'Uncompromised Analysis',
      desc: 'Structured coverage distinguishing primary legal records, government data, and clearly labeled opinion commentary.',
      icon: FileText,
    },
    {
      title: 'Five Focused Sections',
      desc: 'Coverage organized across U.S. & New York, Government & Public Institutions, Business, Labor & Technology, Courts & Accountability, and Opinion.',
      icon: Eye,
    },
  ];

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <CurvedHeader />

      <div className="aura-container" style={{ padding: '24px 20px 56px 20px', flex: 1 }}>
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600 }}>
            <ArrowLeft size={12} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--brand-primary)', fontWeight: 800 }}>About Us</span>
        </div>

        {/* Header Masthead */}
        <div style={{
          borderBottom: '2px solid var(--text-primary)',
          paddingBottom: '24px',
          marginBottom: '36px'
        }}>
          <span className="aura-pill" style={{ marginBottom: '10px' }}>
            Our Mission & Standards
          </span>

          <h1 className="font-heading" style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
            fontWeight: 900,
            color: 'var(--text-primary)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            margin: '0 0 12px 0'
          }}>
            About Newyorkerherald
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '820px', lineHeight: 1.55, margin: 0 }}>
            Delivering the latest breaking news, accurate reporting, and timely headlines from across the nation and around the world, keeping readers informed and empowered.
          </p>
        </div>

        {/* Main Content Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 300px',
          gap: '48px',
          alignItems: 'start'
        }}>
          
          {/* Narrative Body */}
          <div style={{ fontSize: '0.98rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
            
            {/* Section 1: What We Do */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                What We Do
              </h2>
              <p>
                We organize reporting across five focused desks: U.S. & New York, Government & Public Institutions, Business, Labor & Technology, Courts & Accountability, and Opinion. Retired wire sections including general entertainment, sports, and science have been discontinued so coverage remains concentrated on public policy, courts, business, and New York affairs.
              </p>
            </section>

            {/* Section 2: Why We Do It */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                Why We Do It
              </h2>
              <p>
                Modern readers rarely see reporting that goes beyond clichés, soundbites, and polarized surface-level takes. At Newyorkerherald, we believe journalism should question assumptions, examine complex policy mechanisms, and present a fuller, more authentic picture of what is happening on the ground across our communities, institutions, and global hubs.
              </p>
            </section>

            {/* Section 3: How We Work */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                How We Work
              </h2>
              <p>
                We aim to write clearly and verify claims against primary documents and cited source reporting before publication. Where claims rely on secondary news outlets rather than first-party records, those links are separated from primary official documents.
              </p>
            </section>

            {/* Section 4: Our Audience */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                Our Audience
              </h2>
              <p>
                You might be a student, a business leader, an engineer, a public policy analyst, an expat, or a curious citizen. You want news that explains events rather than merely repeating them. You want context, historical depth, and clarity — not partisan noise.
              </p>
            </section>

            {/* Section 5: What We Believe */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                What We Believe
              </h2>
              <p>
                Facts matter. Fairness matters. Accountability matters. We believe citizens and readers should see the economic, political, and cultural forces shaping our era clearly — without filters, corporate distortion, or institutional spin.
              </p>
            </section>

            {/* Section 6: What You'll See Here */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '16px'
              }}>
                What You&apos;ll See Here
              </h2>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
                  <span><strong>Transparent sourcing</strong> separating linked official records from secondary news citations.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
                  <span><strong>Fast updates</strong> on breaking national and international developments.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
                  <span><strong>Insightful analysis</strong> that refuses to cut corners or compromise nuance.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
                  <span><strong>Focused coverage</strong> across U.S. &amp; New York, government, courts, business, labor, technology, and opinion.</span>
                </li>
              </ul>

              <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', borderLeft: '3px solid var(--brand-primary)', paddingLeft: '14px', margin: '20px 0 0 0' }}>
                Newyorkerherald aims to deliver clear public-interest reporting grounded in cited court records, government releases, and transparent sourcing.
              </p>
            </section>

            {/* Section 7: Ownership, Funding & Editorial Operations */}
            <section id="ownership-funding" style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                Ownership, Funding &amp; Editorial Operations
              </h2>
              <p style={{ marginBottom: '12px' }}>
                <strong>Operating Structure &amp; Jurisdiction:</strong> Newyorkerherald (<code>newyorkerherald.com</code>, registered November 2026) operates under the imprint <strong>Newyorkerherald Media Group</strong> as an independent, digital-only U.S. publication governed under United States law (see{' '}
                <Link href="/terms-and-conditions" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                  Terms &amp; Conditions
                </Link>
                ), managed remotely by its founding publisher and editorial desk without a separate physical print headquarters or outside corporate parent.
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong>Funding &amp; Financial Independence:</strong> The publication is 100% self-funded by its founding publisher. It accepts no venture capital, private-equity ownership, political action committee (PAC) support, partisan subsidies, government grants, or dark-money underwriting. Any future commercial advertising or sponsorship is maintained strictly separate from editorial decision-making.
              </p>
              <p>
                <strong>Standards, Corrections &amp; Methodology:</strong> News dispatches combine primary public-record verification (dockets, statutory filings, and official agency releases) with attributed synthesis of cited reporting, clearly distinguished from labeled Opinion commentary. Factual error reports and standards inquiries are handled through our{' '}
                <Link href="/contact" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                  Contact &amp; Corrections Desk
                </Link>{' '}
                (<code>newyorkerherald@gmail.com</code>), and material updates or removals are recorded publicly on the{' '}
                <Link href="/corrections" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                  Corrections &amp; Clarifications Log
                </Link>
                .
              </p>
            </section>

            {/* Section 8: Editorial Masthead & Desk Accountability */}
            <section id="masthead" style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                Editorial Masthead &amp; Desk Accountability
              </h2>
              <p style={{ marginBottom: '14px' }}>
                To reflect our newsroom workflow accurately without inventing outside contributor personas, reporting is published and reviewed under accountable institutional beat desks overseen by the{' '}
                <Link href="/author/editorial-board" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                  Newyorkerherald Editorial Board
                </Link>
                :
              </p>
              <ul style={{ margin: '0 0 14px 0', paddingLeft: '20px', display: 'grid', gap: '8px' }}>
                <li>
                  <Link href="/author/new-york-metro-desk" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    New York Metro Desk
                  </Link>{' '}
                  — Municipal governance, transit, housing, and New York State policy (<code>/us</code>).
                </li>
                <li>
                  <Link href="/author/washington-bureau" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Washington D.C. Bureau
                  </Link>{' '}
                  — Capitol Hill legislation, federal agencies, executive oversight, and foreign policy (<code>/politics</code>).
                </li>
                <li>
                  <Link href="/author/markets-economy-desk" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Markets &amp; Economy Desk
                  </Link>{' '}
                  — Capital markets, Federal Reserve monetary policy, inflation data, and labor (<code>/business</code>).
                </li>
                <li>
                  <Link href="/author/technology-security-desk" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Technology &amp; Security Desk
                  </Link>{' '}
                  — AI governance, cloud infrastructure, export controls, and cybersecurity (<code>/business</code>).
                </li>
                <li>
                  <Link href="/author/courts-legal-desk" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Courts &amp; Legal Desk
                  </Link>{' '}
                  — Federal and state dockets, Supreme Court arguments, and DOJ enforcement (<code>/courts</code>).
                </li>
                <li>
                  <Link href="/author/editorial-board" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Editorial Board &amp; Standards Desk
                  </Link>{' '}
                  — Labeled Opinion commentary (<code>/opinion</code>), pre-publication source verification, and corrections review (<code>newyorkerherald@gmail.com</code>).
                </li>
              </ul>
            </section>

            {/* Section 9: Independence & Name Clarification */}
            <section style={{ marginBottom: '36px' }}>
              <h2 className="font-heading" style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}>
                Independence &amp; Name Clarification
              </h2>
              <p>
                Newyorkerherald (newyorkerherald.com) is an independent digital publication founded in November 2026. It has no affiliation with Cond&eacute; Nast&apos;s <em>The New Yorker</em> or the historic 19th-century <em>New York Herald</em>.
              </p>
            </section>

          </div>

          {/* Sidebar */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-hairline)',
              padding: '20px',
              borderRadius: 'var(--radius-sm)'
            }}>
              <h3 className="font-heading" style={{ fontSize: '0.92rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '14px', color: 'var(--text-primary)' }}>
                Editorial Pillars
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {highlights.map((h, i) => {
                  const Icon = h.icon;
                  return (
                    <div key={i} style={{ display: 'flex', gap: '12px' }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '4px',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-hairline)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        color: 'var(--brand-primary)'
                      }}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px' }}>
                          {h.title}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                          {h.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-hairline)',
              padding: '20px',
              borderRadius: 'var(--radius-sm)'
            }}>
              <h3 className="font-heading" style={{ fontSize: '0.92rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '12px', color: 'var(--text-primary)' }}>
                Institutional Links
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.78rem' }}>
                <li>
                  <Link href="/editorial-policy" style={{ color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: 700 }}>
                    → Editorial Policy
                  </Link>
                </li>
                <li>
                  <Link href="/corrections" style={{ color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: 700 }}>
                    → Corrections Log
                  </Link>
                </li>
                <li>
                  <Link href="/contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    → Contact Newsroom
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    → Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    → Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

          </aside>

        </div>

      </div>

      <CurvedFooter />
    </main>
  );
}
