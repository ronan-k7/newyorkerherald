import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getArticleById, getArticleUrl } from '@/data/newsData';
import ArticleClientWrapper from './ArticleClientWrapper';
import { SITE_URL, parsePublishedTimeToIso } from '@/lib/siteConfig';
import {
  HERRERA_AUDIT_ID,
  HERRERA_AUDIT_URL,
  HERRERA_AUDIT_TITLE,
  HERRERA_AUDIT_DECK,
  HERRERA_AUDIT_SHARE_IMAGE,
  HERRERA_AUDIT_PARAGRAPHS,
  HERRERA_AUDIT_ARTICLE
} from '@/data/herreraAuditArticle';

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = SITE_URL;

  if (slug === HERRERA_AUDIT_ID) {
    const canonicalUrl = `${baseUrl}${HERRERA_AUDIT_URL}`;
    const shareCardUrl = `${baseUrl}${HERRERA_AUDIT_SHARE_IMAGE}`;
    const thumbnailUrl = `${baseUrl}/images/rossini/herrera-audit-thumbnail.jpg`;
    const publishedIso = parsePublishedTimeToIso(HERRERA_AUDIT_ARTICLE.publishedAt);
    const keywords = [
      'Mark Rossini',
      'Julio Herrera Velutini',
      'Wanda Vázquez Garced',
      'Bancrédito International Bank & Trust Corporation',
      'OCIF',
      'George Joyner',
      'Puerto Rico corruption case',
      'Presidential pardon',
      'Donald Trump',
      'Bank audits'
    ];

    return {
      title: HERRERA_AUDIT_TITLE,
      description: HERRERA_AUDIT_DECK,
      keywords,
      authors: [{ name: 'Newyorkerherald Staff', url: `${baseUrl}/author/editorial-board` }],
      creator: 'Newyorkerherald',
      publisher: 'Newyorkerherald Media Group',
      category: 'Politics',
      alternates: {
        canonical: canonicalUrl
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1
        }
      },
      openGraph: {
        title: HERRERA_AUDIT_TITLE,
        description: HERRERA_AUDIT_DECK,
        url: canonicalUrl,
        siteName: 'Newyorkerherald',
        locale: 'en_US',
        type: 'article',
        publishedTime: publishedIso,
        modifiedTime: publishedIso,
        authors: [`${baseUrl}/author/editorial-board`],
        section: 'Politics',
        tags: keywords,
        images: [
          {
            url: shareCardUrl,
            width: 1200,
            height: 630,
            type: 'image/jpeg',
            alt: 'Rossini says Herrera Velutini sought a fair audit of his bank — Julio Herrera Velutini, Mark Rossini, and Wanda Vázquez Garced'
          },
          {
            url: thumbnailUrl,
            width: 1024,
            height: 576,
            type: 'image/jpeg',
            alt: 'Mark Rossini and Julio Herrera Velutini beside Bancrédito International Bank & Trust Corporation and audit records'
          }
        ]
      },
      other: {
        'article:published_time': publishedIso,
        'article:modified_time': publishedIso,
        'publish_date': publishedIso,
        'article:section': 'Politics',
        'article:author': 'Newyorkerherald Staff',
        'news_keywords': keywords.join(', ')
      },
      twitter: {
        card: 'summary_large_image',
        site: '@newyorkerherald',
        creator: '@newyorkerherald',
        title: HERRERA_AUDIT_TITLE,
        description: HERRERA_AUDIT_DECK,
        images: [
          {
            url: shareCardUrl,
            alt: 'Rossini says Herrera Velutini sought a fair audit of his bank'
          }
        ]
      }
    };
  }

  if (slug === 'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure') {
    const canonicalUrl = `${baseUrl}/politics/mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure`;
    const imageUrl = `${baseUrl}/images/rossini/mark-rossini.webp`;
    const cleanTitle = 'Mark Rossini Receives Second Full Pardon as Federal Case Moves Toward Closure';
    const description = 'Mark Rossini received a second full and unconditional presidential pardon on January 20, 2026, according to an official pardon warrant posted by the U.S. Department of Justice, widening the pardon record surrounding a former FBI agent whose case in Puerto Rico has moved to dismissal.';

    return {
      title: cleanTitle,
      description,
      keywords: ['Mark Rossini', 'presidential pardon', 'Donald Trump', 'Julio Herrera Velutini', 'Wanda Vázquez Garced', 'Puerto Rico', 'DOJ warrant', 'dismissal'],
      authors: [{ name: 'Editorial Board' }],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: cleanTitle,
        description,
        url: canonicalUrl,
        siteName: 'Newyorkerherald',
        locale: 'en_US',
        type: 'article',
        publishedTime: '2026-11-18T12:00:00.000Z',
        modifiedTime: '2026-11-18T12:00:00.000Z',
        authors: ['Editorial Board'],
        section: 'Politics',
        tags: [
          'Mark Rossini',
          'Presidential Pardon',
          'Donald Trump',
          'Julio Herrera Velutini',
          'Wanda Vázquez Garced',
          'Puerto Rico',
          'DOJ',
          'Federal Courts'
        ],
        images: [
          {
            url: imageUrl,
            width: 1543,
            height: 1019,
            alt: 'Mark Rossini Receives Second Full Presidential Pardon'
          }
        ]
      },
      other: {
        'article:published_time': '2026-11-18T12:00:00.000Z',
        'article:modified_time': '2026-11-18T12:00:00.000Z',
        'publish_date': '2026-11-18T12:00:00.000Z',
      },
      twitter: {
        card: 'summary_large_image',
        site: '@newyorkerherald',
        creator: '@newyorkerherald',
        title: cleanTitle,
        description,
        images: [imageUrl]
      }
    };
  }

  if (slug === 'turhan-mildon-caracas-washington-venezuela-business-interests') {
    const canonicalUrl = `${baseUrl}/politics/turhan-mildon-caracas-washington-venezuela-business-interests`;
    const imageUrl = `${baseUrl}/images/news/turhan-mildon-caracas-washington-venezuela-business-interests.webp`;
    const cleanTitle = 'Turhan Mildon’s Business Interests: From Caracas to Washington';
    const description = 'Turkish investor Turhan Mildon’s efforts to protect his Venezuelan business interests brought renewed attention to his political connections and relationship with Alina Habba.';

    return {
      title: cleanTitle,
      description,
      keywords: [
        'Turhan Mildon Venezuela business',
        'Caracas',
        'Washington political connections',
        'Alina Habba',
        'Alex Saab',
        'Venezuelan cement plants',
        'Donald Trump',
        'International Business',
        'Politics'
      ],
      authors: [{ name: 'Newyorkerherald Staff' }],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: cleanTitle,
        description,
        url: canonicalUrl,
        siteName: 'Newyorkerherald',
        locale: 'en_US',
        type: 'article',
        publishedTime: '2026-11-21T12:00:00.000Z',
        modifiedTime: '2026-11-21T12:00:00.000Z',
        authors: ['Newyorkerherald Staff'],
        section: 'Politics',
        tags: [
          'Turhan Mildon',
          'Venezuela',
          'Caracas',
          'Washington',
          'Alina Habba',
          'Alex Saab',
          'International Business',
          'Donald Trump'
        ],
        images: [
          {
            url: imageUrl,
            width: 976,
            height: 549,
            alt: 'Turhan Mildon and Alina Habba'
          }
        ]
      },
      other: {
        'article:published_time': '2026-11-21T12:00:00.000Z',
        'article:modified_time': '2026-11-21T12:00:00.000Z',
        'publish_date': '2026-11-21T12:00:00.000Z',
      },
      twitter: {
        card: 'summary_large_image',
        site: '@newyorkerherald',
        creator: '@newyorkerherald',
        title: cleanTitle,
        description,
        images: [imageUrl]
      }
    };
  }

  const article = getArticleById(slug);

  if (!article) {
    return {
      title: 'Story Not Found',
      description: 'The requested article could not be found.'
    };
  }

  const canonicalUrl = `${baseUrl}${getArticleUrl(article)}`;
  const imageUrl = article.imageUrl.startsWith('http')
    ? article.imageUrl
    : `${baseUrl}${article.imageUrl.startsWith('/') ? '' : '/'}${article.imageUrl}`;
  const publishedIso = parsePublishedTimeToIso(article.publishedAt);

  return {
    title: article.title,
    description: article.summary,
    keywords: article.tags || [article.category, 'Journalism', 'News', 'Special Report'],
    authors: [{ name: article.author.name }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: publishedIso,
      authors: [article.author.name],
      section: article.category,
      tags: article.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title
        }
      ]
    },
    other: {
      'article:published_time': publishedIso,
      'article:modified_time': publishedIso,
      'publish_date': publishedIso,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@newyorkerherald',
      creator: '@newyorkerherald',
      title: article.title,
      description: article.summary,
      images: [imageUrl]
    }
  };
}

export default async function DynamicArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticleById(slug);
  if (!article) notFound();
  const canonicalPath = getArticleUrl(article);
  if (`/${category}/${slug}` !== canonicalPath) permanentRedirect(canonicalPath);

  if (slug === HERRERA_AUDIT_ID) {
    const baseUrl = SITE_URL;
    const canonicalUrl = `${baseUrl}${HERRERA_AUDIT_URL}`;
    const shareCardUrl = `${baseUrl}${HERRERA_AUDIT_SHARE_IMAGE}`;
    const thumbnailUrl = `${baseUrl}/images/rossini/herrera-audit-thumbnail.jpg`;
    const publishedIso = parsePublishedTimeToIso(HERRERA_AUDIT_ARTICLE.publishedAt);
    const articleBody = HERRERA_AUDIT_PARAGRAPHS.join('\n\n');
    const wordCount = articleBody.split(/\s+/).filter(Boolean).length;

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'NewsArticle',
          '@id': `${canonicalUrl}#article`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl
          },
          headline: HERRERA_AUDIT_TITLE,
          alternativeHeadline: HERRERA_AUDIT_DECK,
          description: HERRERA_AUDIT_DECK,
          articleSection: 'Politics',
          inLanguage: 'en-US',
          isAccessibleForFree: true,
          wordCount,
          articleBody,
          datePublished: publishedIso,
          dateModified: publishedIso,
          url: canonicalUrl,
          image: [
            {
              '@type': 'ImageObject',
              url: shareCardUrl,
              width: 1200,
              height: 630
            },
            {
              '@type': 'ImageObject',
              url: thumbnailUrl,
              width: 1024,
              height: 576
            }
          ],
          keywords: [
            'Mark Rossini',
            'Julio Herrera Velutini',
            'Wanda Vázquez Garced',
            'Bancrédito International Bank & Trust Corporation',
            'OCIF',
            'George Joyner',
            'Puerto Rico',
            'Donald Trump'
          ],
          about: [
            { '@type': 'Person', name: 'Julio Herrera Velutini' },
            { '@type': 'Person', name: 'Mark Rossini' },
            { '@type': 'Person', name: 'Wanda Vázquez Garced' },
            { '@type': 'Person', name: 'George Joyner' },
            { '@type': 'Organization', name: 'Bancrédito International Bank & Trust Corporation' },
            { '@type': 'GovernmentOrganization', name: 'Puerto Rico Office of the Commissioner of Financial Institutions (OCIF)' }
          ],
          author: {
            '@type': 'Organization',
            name: 'Newyorkerherald Staff',
            url: `${baseUrl}/author/editorial-board`
          },
          publisher: {
            '@type': 'Organization',
            name: 'Newyorkerherald',
            url: baseUrl,
            logo: {
              '@type': 'ImageObject',
              url: shareCardUrl,
              width: 1200,
              height: 630
            }
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: baseUrl
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Politics',
              item: `${baseUrl}/politics`
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: HERRERA_AUDIT_TITLE,
              item: canonicalUrl
            }
          ]
        }
      ]
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ArticleClientWrapper category={category} slug={slug} />
      </>
    );
  }

  if ((slug === 'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure') || slug === 'turhan-mildon-caracas-washington-venezuela-business-interests' || slug === 'the-vanity-of-alina-habba-mildon') {
    return <ArticleClientWrapper category={category} slug={slug} />;
  }


  const baseUrl = SITE_URL;
  const canonicalUrl = `${baseUrl}${getArticleUrl(article)}`;
  const imageUrl = article.imageUrl.startsWith('http')
    ? article.imageUrl
    : `${baseUrl}${article.imageUrl.startsWith('/') ? '' : '/'}${article.imageUrl}`;
  const publishedIso = parsePublishedTimeToIso(article.publishedAt);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.summary,
    datePublished: publishedIso,
    dateModified: publishedIso,
    url: canonicalUrl,
    image: [imageUrl],
    author: [
      {
        '@type': 'Person',
        name: article.author.name
      }
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Newyorkerherald',
      url: baseUrl
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleClientWrapper category={category} slug={slug} />
    </>
  );
}
