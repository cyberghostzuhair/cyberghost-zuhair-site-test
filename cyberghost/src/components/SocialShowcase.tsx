import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRANDS, CURATED_INSTAGRAM_POSTS, PERSONAL_PROFILE } from '../data/brand';

export const SocialShowcase: React.FC = () => (
  <section
    className="cg-section"
    data-chapter="dark"
    data-tone="dark"
    style={{ paddingBlock: 'clamp(72px, 8vw, 120px)', background: '#000', color: '#f4f4f2' }}
  >
    <div className="container">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
          marginBottom: '40px',
        }}
      >
        <div>
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Social Profiles · Verified Public Links
          </p>
          <h2 className="cg-h2" style={{ marginTop: '12px' }}>
            Follow both worlds<span style={{ color: '#FB2629' }}>.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <a
            href={PERSONAL_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="cg-btn cg-btn--light"
          >
            <Instagram size={16} /> @cyberghost.zuhair <ArrowUpRight size={15} />
          </a>
          <a
            href={BRANDS.skyghost.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="cg-btn cg-btn--outline"
          >
            <Instagram size={16} /> @skyghost.zuhair <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <p
        style={{
          fontSize: '13.5px',
          color: 'rgba(244,244,242,0.58)',
          marginBottom: '28px',
          maxWidth: '680px',
        }}
      >
        Curated direct links to real public posts &amp; reels on Instagram. Preview artwork is
        illustrative — click any card to open the original published post on Instagram.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {CURATED_INSTAGRAM_POSTS.map((post) => (
          <a
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noreferrer"
            data-cursor="Open Post"
            className="cg-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <div style={{ aspectRatio: '16/10', overflow: 'hidden', background: '#080808' }}>
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: post.image.includes('poster') ? 'contain' : 'cover',
                  transition: 'transform 0.55s cubic-bezier(0.22,1,0.36,1)',
                }}
              />
            </div>
            <div style={{ padding: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11.5px',
                  color: 'rgba(244,244,242,0.56)',
                  marginBottom: '6px',
                }}
              >
                <span>{post.type}</span>
                <span>{post.date}</span>
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '4px' }}>
                {post.title}
              </h3>
              <p style={{ fontSize: '13px', color: 'rgba(244,244,242,0.65)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {post.handle} <ArrowUpRight size={13} />
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);
