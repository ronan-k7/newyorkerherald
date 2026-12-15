import type { Metadata, Viewport } from 'next';
import './globals.css';
import { NewsProvider } from '@/context/NewsContext';
import VideoModal from '@/components/Modals/VideoModal';
import SearchModal from '@/components/Modals/SearchModal';
import { SITE_URL } from '@/lib/siteConfig';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Newyorkerherald | Independent Global Journal & Intelligence',
    template: '%s | Newyorkerherald'
  },
  description: 'Digital news coverage, public-record reporting, and commentary covering U.S. & New York affairs, government institutions, business, labor, technology, and courts.',
  keywords: ['U.S. News', 'New York', 'Politics', 'Business', 'Technology', 'Courts', 'Opinion', 'Newyorkerherald'],
  authors: [{ name: 'Newyorkerherald Editorial Board' }],
  creator: 'Newyorkerherald',
  publisher: 'Newyorkerherald Media Group',
  applicationName: 'Newyorkerherald',
  openGraph: {
    title: 'Newyorkerherald — Independent Global Journal',
    description: 'Independent reporting, investigative inquiries, and real-time news dispatches.',
    url: SITE_URL,
    siteName: 'Newyorkerherald',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/rossini/mark-rossini.webp',
        width: 1200,
        height: 630,
        alt: 'Newyorkerherald Independent Global Journal'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@newyorkerherald',
    creator: '@newyorkerherald',
    title: 'Newyorkerherald — Independent Global Journal',
    description: 'Independent reporting, investigative inquiries, and real-time news dispatches.',
    images: ['/images/rossini/mark-rossini.webp']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
  verification: {
    google: '9KIyIylEdWO-tSAwTxG_XzyPo9VATx8TFc_7P-HdaCw'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Newyorkerherald',
        alternateName: 'Newyorkerherald Media Group',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#logo`,
          url: `${SITE_URL}/icon.png`,
          contentUrl: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
          caption: 'Newyorkerherald',
        },
        publishingPrinciples: `${SITE_URL}/editorial-policy`,
        correctionsPolicy: `${SITE_URL}/corrections`,
        ownershipFundingInfo: `${SITE_URL}/about#ownership-funding`,
        masthead: `${SITE_URL}/about#masthead`,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'editorial and corrections',
          email: 'newyorkerherald@gmail.com',
          url: `${SITE_URL}/contact`,
          availableLanguage: 'English',
        },
        sameAs: [
          'https://www.instagram.com/newyorker_herald/',
          'https://www.facebook.com/profile.php?id=61595450824941',
          'https://medium.com/@newyorkerherald',
          'https://substack.com/@newyorkerherald1',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Newyorkerherald',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" data-theme="light">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NewsProvider>
          {children}
          <VideoModal />
          <SearchModal />
        </NewsProvider>
      </body>
    </html>
  );
}
