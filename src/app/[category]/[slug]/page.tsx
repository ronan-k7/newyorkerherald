import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getAllArticles, getArticleById, getArticleUrl, getAuthorSlugFromName, getCategorySlugFromCategoryName } from '@/data/newsData';
import ArticleClientWrapper from './ArticleClientWrapper';
import { SITE_URL, parsePublishedTimeToIso } from '@/lib/siteConfig';
import { isNoindexArticle } from '@/lib/editorialPolicyRules';
import { VAZQUEZ_SENTENCING_ID } from '@/data/vazquezSentencingArticle';
import { EDITORIAL4_ID } from '@/data/editorial4CourtRecordArticle';
import {
  VAZQUEZ_NOV2019_ID,
  VAZQUEZ_NOV2019_URL,
  VAZQUEZ_NOV2019_IMAGE,
  VAZQUEZ_NOV2019_SHARE_IMAGE,
  VAZQUEZ_NOV2019_TITLE,
  VAZQUEZ_NOV2019_DECK,
  VAZQUEZ_NOV2019_PARAGRAPHS,
  VAZQUEZ_NOV2019_ARTICLE
} from '@/data/vazquezNov2019Article';

export const revalidate = 300;

export function generateStaticParams() {
  const seen = new Set<string>();
  const params: Array<{ category: string; slug: string }> = [];
  for (const article of getAllArticles()) {
    if (!article?.id) continue;
    const urlPath = getArticleUrl(article);
    const parts = urlPath.split('/').filter(Boolean);
    if (parts.length !== 2) continue;
    const key = `${parts[0]}/${parts[1]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    params.push({ category: parts[0], slug: parts[1] });
  }
  return params;
}

const SEO_MULTI_ASPECT_PREFIX: Record<string, string> = {
  [VAZQUEZ_NOV2019_ID]: 'vazquez-nov2019',
  [VAZQUEZ_SENTENCING_ID]: 'vazquez-sentencing',
  [EDITORIAL4_ID]: 'editorial4-court-record',
  'mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure': 'mark-rossini',
  'turhan-mildon-caracas-washington-venezuela-business-interests': 'turhan-mildon',
  'the-vanity-of-alina-habba-mildon': 'habba',
};

function getMultiAspectImageObjects(baseUrl: string, slug: string, fallbackUrl: string) {
  const prefix = SEO_MULTI_ASPECT_PREFIX[slug];
  if (!prefix) {
    return [{ '@type': 'ImageObject', url: fallbackUrl, width: 1200, height: 630 }];
  }
  return [
    { '@type': 'ImageObject', url: `${baseUrl}/images/seo/${prefix}-16x9.jpg`, width: 1200, height: 675 },
    { '@type': 'ImageObject', url: `${baseUrl}/images/seo/${prefix}-4x3.jpg`, width: 1200, height: 900 },
    { '@type': 'ImageObject', url: `${baseUrl}/images/seo/${prefix}-1x1.jpg`, width: 1200, height: 1200 },
  ];
}

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

type PoliticsFeatureSeoConfig = {
  urlPath: string;
  title: string;
  description: string;
  publishedAt: string;
  shareCardPath: string;
  shareCardAlt: string;
  secondaryImagePath: string;
  secondaryImageWidth: number;
  secondaryImageHeight: number;
  secondaryImageType: string;
  secondaryImageAlt: string;
  keywords: string[];
  about: Array<{ '@type': string; name: string }>;
  paragraphs: string[];
};

const POLITICS_FEATURE_SEO_MAP: Record<string, PoliticsFeatureSeoConfig> = {
  [VAZQUEZ_NOV2019_ID]: {
    urlPath: VAZQUEZ_NOV2019_URL,
    title: VAZQUEZ_NOV2019_TITLE,
    description: VAZQUEZ_NOV2019_DECK,
    publishedAt: VAZQUEZ_NOV2019_ARTICLE.publishedAt,
    shareCardPath: VAZQUEZ_NOV2019_SHARE_IMAGE,
    shareCardAlt:
      'The November 2019 Decision That Drives the Lawfare Argument in the Vázquez Case — Wanda Vázquez Garced, Julio Herrera Velutini, and Mark Rossini',
    secondaryImagePath: VAZQUEZ_NOV2019_IMAGE,
    secondaryImageWidth: 1200,
    secondaryImageHeight: 1500,
    secondaryImageType: 'image/webp',
    secondaryImageAlt: 'Former Puerto Rico Governor Wanda Vázquez Garced',
    keywords: [
      'Wanda Vázquez Garced',
      'November 2019 decision',
      'Julio Herrera Velutini',
      'Mark Rossini',
      'George Joyner',
      'Bancrédito International Bank & Trust Corporation',
      'OCIF',
      'Donald Trump',
      'Presidential pardon',
      'Alina Habba Mildon',
      'Pam Bondi',
      'Stephen Muldrow'
    ],
    about: [
      { '@type': 'Person', name: 'Wanda Vázquez Garced' },
      { '@type': 'Person', name: 'Julio Herrera Velutini' },
      { '@type': 'Person', name: 'Mark Rossini' },
      { '@type': 'Person', name: 'George Joyner' },
      { '@type': 'Person', name: 'Donald Trump' },
      { '@type': 'Organization', name: 'Bancrédito International Bank & Trust Corporation' },
      {
        '@type': 'GovernmentOrganization',
        name: 'Puerto Rico Office of the Commissioner of Financial Institutions (OCIF)'
      }
    ],
    paragraphs: VAZQUEZ_NOV2019_PARAGRAPHS
  }
};

function buildPoliticsFeatureMetadata(baseUrl: string, cfg: PoliticsFeatureSeoConfig): Metadata {
  const canonicalUrl = `${baseUrl}${cfg.urlPath}`;
  const shareCardUrl = `${baseUrl}${cfg.shareCardPath}`;
  const secondaryImageUrl = `${baseUrl}${cfg.secondaryImagePath}`;
  const publishedIso = parsePublishedTimeToIso(cfg.publishedAt);

  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    authors: [{ name: 'Newyorkerherald Staff', url: `${baseUrl}/author/editorial-board` }],
    creator: 'Newyorkerherald',
    publisher: 'Newyorkerherald Media Group',
    category: 'Politics',
    alternates: { canonical: canonicalUrl },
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
      title: cfg.title,
      description: cfg.description,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: publishedIso,
      authors: [`${baseUrl}/author/editorial-board`],
      section: 'Politics',
      tags: cfg.keywords,
      images: [
        {
          url: shareCardUrl,
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: cfg.shareCardAlt
        },
        {
          url: secondaryImageUrl,
          width: cfg.secondaryImageWidth,
          height: cfg.secondaryImageHeight,
          type: cfg.secondaryImageType,
          alt: cfg.secondaryImageAlt
        }
      ]
    },
    other: {
      'article:published_time': publishedIso,
      'article:modified_time': publishedIso,
      publish_date: publishedIso,
      'article:section': 'Politics',
      'article:author': 'Newyorkerherald Staff',
      news_keywords: cfg.keywords.join(', ')
    },
    twitter: {
      card: 'summary_large_image',
      site: '@newyorkerherald',
      creator: '@newyorkerherald',
      title: cfg.title,
      description: cfg.description,
      images: [{ url: shareCardUrl, alt: cfg.title }]
    }
  };
}

function buildPoliticsFeatureStructuredData(baseUrl: string, cfg: PoliticsFeatureSeoConfig) {
  const canonicalUrl = `${baseUrl}${cfg.urlPath}`;
  const shareCardUrl = `${baseUrl}${cfg.shareCardPath}`;
  const secondaryImageUrl = `${baseUrl}${cfg.secondaryImagePath}`;
  const publishedIso = parsePublishedTimeToIso(cfg.publishedAt);
  const articleBody = cfg.paragraphs.join('\n\n');
  const wordCount = articleBody.split(/\s+/).filter(Boolean).length;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        headline: cfg.title,
        alternativeHeadline: cfg.description,
        description: cfg.description,
        articleSection: 'Politics',
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        wordCount,
        articleBody,
        datePublished: publishedIso,
        dateModified: publishedIso,
        url: canonicalUrl,
        image: [
          ...getMultiAspectImageObjects(baseUrl, VAZQUEZ_NOV2019_ID, shareCardUrl),
          { '@type': 'ImageObject', url: shareCardUrl, width: 1200, height: 630 },
          {
            '@type': 'ImageObject',
            url: secondaryImageUrl,
            width: cfg.secondaryImageWidth,
            height: cfg.secondaryImageHeight
          }
        ],
        keywords: cfg.keywords,
        about: cfg.about,
        author: {
          '@type': 'Organization',
          name: 'Newyorkerherald Staff',
          url: `${baseUrl}/author/editorial-board`
        },
        publisher: { '@id': `${baseUrl}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Politics', item: `${baseUrl}/politics` },
          { '@type': 'ListItem', position: 3, name: cfg.title, item: canonicalUrl }
        ]
      }
    ]
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = SITE_URL;

  const featureSeo = POLITICS_FEATURE_SEO_MAP[slug];
  if (featureSeo) {
    return buildPoliticsFeatureMetadata(baseUrl, featureSeo);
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
  const publishedIso = parsePublishedTimeToIso(article.publishedTime || article.publishedAt);
  const modifiedIso = article.modifiedTime ? parsePublishedTimeToIso(article.modifiedTime) : publishedIso;

  return {
    title: article.title,
    description: article.summary,
    keywords: article.tags || [article.category, 'Journalism', 'News', 'Special Report'],
    authors: [{ name: article.author.name }],
    alternates: {
      canonical: canonicalUrl,
    },
    ...(isNoindexArticle(slug) ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: article.title,
      description: article.summary,
      url: canonicalUrl,
      siteName: 'Newyorkerherald',
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: modifiedIso,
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
      'article:modified_time': modifiedIso,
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

  const featureSeo = POLITICS_FEATURE_SEO_MAP[slug];
  if (featureSeo) {
    const structuredData = buildPoliticsFeatureStructuredData(SITE_URL, featureSeo);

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

  const baseUrl = SITE_URL;
  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const categorySlug = getCategorySlugFromCategoryName(article.category || 'US');
  const imageUrl = article.imageUrl.startsWith('http')
    ? article.imageUrl
    : `${baseUrl}${article.imageUrl.startsWith('/') ? '' : '/'}${article.imageUrl}`;
  const publishedIso = parsePublishedTimeToIso(article.publishedTime || article.publishedAt);
  const modifiedIso = article.modifiedTime ? parsePublishedTimeToIso(article.modifiedTime) : publishedIso;
  const bodyText = (article.body || article.summary || '').trim();
  const wordCount = bodyText ? bodyText.split(/\s+/).filter(Boolean).length : undefined;
  const authorName = article.author?.name || 'Newyorkerherald Staff';
  const authorRole = article.author?.role || '';
  const authorDeskSlug = getAuthorSlugFromName(authorRole || authorName);
  const isDeskAuthor = /staff|editorial board|desk|bureau/i.test(authorName);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        headline: article.title,
        description: article.summary,
        articleSection: article.category || 'News',
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        ...(wordCount ? { wordCount } : {}),
        datePublished: publishedIso,
        dateModified: modifiedIso,
        url: canonicalUrl,
        image: getMultiAspectImageObjects(baseUrl, slug, imageUrl),
        ...(article.tags?.length ? { keywords: article.tags } : {}),
        author: {
          '@type': isDeskAuthor ? 'Organization' : 'Person',
          name: authorName,
          url: `${baseUrl}/author/${authorDeskSlug}`
        },
        publisher: { '@id': `${baseUrl}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: article.category || 'News', item: `${baseUrl}/${categorySlug}` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
        ]
      }
    ]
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
