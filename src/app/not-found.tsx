import type { Metadata } from 'next';
import Link from 'next/link';
import CurvedHeader from '@/components/Header/CurvedHeader';
import CurvedFooter from '@/components/Footer/CurvedFooter';

export const metadata: Metadata = {
  title: 'Page Not Found | Newyorkerherald',
  description: 'The requested page could not be found.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-canvas)' }}>
      <CurvedHeader activeCategory="All" />
      <div className="aura-container" style={{ padding: '64px 20px 80px 20px', flex: 1, maxWidth: '720px' }}>
        <span className="aura-pill" style={{ marginBottom: '12px' }}>HTTP 404</span>
        <h1 className="font-heading" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, margin: '0 0 12px 0', color: 'var(--text-primary)' }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 24px 0' }}>
          The requested article or page does not exist or may have been moved. Browse our active sections below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link href="/" className="aura-pill" style={{ padding: '7px 14px', textDecoration: 'none' }}>
            Return Home
          </Link>
          <Link href="/us" style={{ padding: '7px 14px', border: '1px solid var(--border-hairline)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
            U.S. &amp; New York
          </Link>
          <Link href="/politics" style={{ padding: '7px 14px', border: '1px solid var(--border-hairline)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
            Politics
          </Link>
          <Link href="/business" style={{ padding: '7px 14px', border: '1px solid var(--border-hairline)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
            Business
          </Link>
          <Link href="/courts" style={{ padding: '7px 14px', border: '1px solid var(--border-hairline)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
            Courts
          </Link>
          <Link href="/opinion" style={{ padding: '7px 14px', border: '1px solid var(--border-hairline)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
            Opinion
          </Link>
        </div>
      </div>
      <CurvedFooter />
    </main>
  );
}
