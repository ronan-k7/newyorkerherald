'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LEAD_ARTICLE,
  CATEGORY_ARTICLES,
  getArticleUrl, 
  SECONDARY_LEAD_STORIES, 
  WIRE_STORIES, 
  TRENDING_RANKED_ARTICLES, 
  getAllArticles,
  getAuthorSlugFromName 
} from '@/data/newsData';
import { useNews } from '@/context/NewsContext';
import { 
  Clock, 
  Activity,
  Zap,
  ArrowRight
} from 'lucide-react';

export default function CurvedBentoHero() {
  

  const allArts = getAllArticles();

  // Main homepage banner highlights the top breaking headline (Cuba F-35 strikes / latest Politics or US lead)
  const heroLead = CATEGORY_ARTICLES['Politics']?.[0] || CATEGORY_ARTICLES['US']?.[0] || LEAD_ARTICLE;
  
  // Secondary stories (2 items with good height & spacing) — latest Dec 28 dispatches
  const secondaryStories = [
    CATEGORY_ARTICLES['US']?.[0],
    CATEGORY_ARTICLES['Business & Economy']?.[0],
    CATEGORY_ARTICLES['Tech']?.[1],
    ...SECONDARY_LEAD_STORIES
  ].filter(
    (a): a is typeof heroLead =>
      Boolean(a) && allArts.some(article => article.id === a?.id) &&
      a!.id !== heroLead.id && a!.id !== 'the-vanity-of-alina-habba-mildon'
  );

  // Sub-lead companion stories below lead (2 items)
  const subLeadStories = [
    allArts.find(a => a.id === 'pol-1') || allArts[7],
    allArts.find(a => a.id === 'tech-2') || allArts[8]
  ].filter(Boolean);

  // Fast Wire Stream (Only 2 cards) — fresh active dispatches not already featured in Lead or Secondary slots
  const wireFeed = [
    CATEGORY_ARTICLES['Opinion']?.[0],
    CATEGORY_ARTICLES['Courts & Accountability']?.[0],
    CATEGORY_ARTICLES['Tech']?.[0],
    ...WIRE_STORIES
  ]
    .filter(
      (a): a is typeof heroLead =>
        Boolean(a) &&
        a!.id !== heroLead.id &&
        !secondaryStories.slice(0, 2).some(s => s.id === a!.id)
    )
    .slice(0, 2);

  // Bottom Highlights Grid (4 items with clean spacing)
  

  return (
    <section style={{ padding: '12px 0 24px 0' }}>
      <div className="aura-container">
        

        {/* 12-Column Broadsheet Command Matrix */}
        <div className="bento-hero-grid">
          
          {/* ================= COL 1: ENLARGED LEAD ARTICLE (6 Cols) ================= */}
          <div className="bento-hero-lead">
            {/* Lead Kicker */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span className="aura-pill">
                {heroLead.category}
              </span>

              
            </div>

            {/* Enlarged Prominent Hero Image */}
            <Link href={getArticleUrl(heroLead)} style={{ display: 'block', textDecoration: 'none' }}>
              <div className="aura-img-wrap hero-lead-image" style={{ width: '100%', marginBottom: '14px' }}>
                <img src={heroLead.imageUrl} alt={heroLead.title} className="aura-card-img" />
              </div>
            </Link>

            {/* Lead Headline */}
            <Link href={getArticleUrl(heroLead)} style={{ textDecoration: 'none', marginBottom: '8px' }}>
              <h2 className="font-heading" style={{
                fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)',
                fontWeight: 900,
                lineHeight: 1.18,
                color: 'var(--text-primary)',
                letterSpacing: '-0.035em'
              }}>
                {heroLead.title}
              </h2>
            </Link>

            {/* Concise Summary (Less content clutter) */}
            <p style={{
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              marginBottom: '12px'
            }}>
              {heroLead.summary}
            </p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '10px',
              borderTop: '1px solid var(--border-rule)',
              fontSize: '0.72rem',
              color: 'var(--text-muted)'
            }}>
              <Link href={`/author/${getAuthorSlugFromName(heroLead.author.name)}`} style={{ fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none' }}>
                By {heroLead.author.name}
              </Link>
              <span>{heroLead.publishedAt} • {heroLead.readTime}</span>
            </div>
          </div>

          {/* ================= COL 2: SECONDARY STORIES (3 Cols) ================= */}
          <div className="bento-hero-secondary">
            {secondaryStories.slice(0, 2).map((story, idx) => (
              <div
                key={story.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  paddingBottom: idx !== 1 ? '16px' : '0',
                  borderBottom: idx !== 1 ? '1px solid var(--border-rule)' : 'none'
                }}
              >
                <Link href={getArticleUrl(story)} style={{ display: 'block', textDecoration: 'none' }}>
                  <div className="aura-img-wrap hero-secondary-image" style={{ width: '100%', marginBottom: '8px' }}>
                    <img src={story.imageUrl} alt={story.title} className="aura-card-img" />
                  </div>
                </Link>

                <span className="aura-pill" style={{ marginBottom: '4px', alignSelf: 'flex-start' }}>
                  {story.category}
                </span>

                <Link href={getArticleUrl(story)} style={{ textDecoration: 'none' }}>
                  <h3 className="font-heading" style={{
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    lineHeight: 1.25,
                    color: 'var(--text-primary)',
                    marginBottom: '4px'
                  }}>
                    {story.title}
                  </h3>
                </Link>

                <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.35, margin: '0 0 6px 0' }}>
                  {story.summary.slice(0, 85)}...
                </p>

                <span style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                  By <Link href={`/author/${getAuthorSlugFromName(story.author.name)}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 700 }}>{story.author.name}</Link> • {story.readTime}
                </span>
              </div>
            ))}
          </div>

          {/* ================= COL 3: FAST WIRE DISPATCHES ================= */}
          <div className="bento-hero-wire">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '2px solid var(--brand-primary)', paddingBottom: '4px' }}>
              <span className="aura-pill">
                Top Stories
              </span>
              <span style={{ fontSize: '0.64rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                Realtime Wire
              </span>
            </div>

            {/* 2 Tall, Spacious Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {wireFeed.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    paddingBottom: idx !== wireFeed.length - 1 ? '16px' : '0',
                    borderBottom: idx !== wireFeed.length - 1 ? '1px solid var(--border-rule)' : 'none'
                  }}
                >
                  <Link href={getArticleUrl(item)} style={{ display: 'block', textDecoration: 'none' }}>
                    <div className="aura-img-wrap hero-secondary-image" style={{ width: '100%', marginBottom: '8px' }}>
                      <img src={item.imageUrl} alt={item.title} className="aura-card-img" />
                    </div>
                  </Link>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span className="aura-pill">
                      {item.category}
                    </span>
                    <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {item.publishedAt}
                    </span>
                  </div>

                  <Link href={getArticleUrl(item)} style={{ textDecoration: 'none' }}>
                    <h5 className="font-heading" style={{
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      lineHeight: 1.25,
                      color: 'var(--text-primary)',
                      margin: '2px 0 4px 0'
                    }}>
                      {item.title}
                    </h5>
                  </Link>

                  <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.35, margin: '0 0 4px 0' }}>
                    {item.summary.slice(0, 80)}...
                  </p>

                  <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                    By <Link href={`/author/${getAuthorSlugFromName(item.author.name)}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 700 }}>{item.author.name}</Link> • {item.readTime}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        
      </div>
    </section>
  );
}
