import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, PortfolioCategory } from '../data/brand';

export const Portfolio: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  const [selected, setSelected] = useState<'All' | PortfolioCategory>('All');

  useEffect(() => {
    document.body.className = 'page-work';
    document.title = 'Portfolio | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  const filtered =
    selected === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((it) => it.category === selected);

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Curated Work &amp; Direct Instagram Links
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Portfolio.
          </h1>
          <p className="cg-lead" style={{ marginTop: '16px', maxWidth: '720px' }}>
            Real public Instagram posts/reels are clearly marked <strong>Verified Instagram Post</strong>{' '}
            and link directly to the original post. Category showcase slots marked{' '}
            <strong>Illustrative Showcase</strong> can be swapped with your own photos/videos in{' '}
            <code>src/data/brand/portfolio.ts</code>.
          </p>
        </div>
      </section>

      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }} data-tone="dark">
        <div className="container">
          {/* Category Filter Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '36px' }}>
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className="cg-chip"
                  style={{
                    background: active ? '#FB2629' : 'rgba(255,255,255,0.05)',
                    borderColor: active ? '#FB2629' : 'rgba(255,255,255,0.14)',
                    color: '#fff',
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/portfolio/${item.slug}/`}
                data-cursor="View Details"
                className="cg-card"
                style={{ overflow: 'hidden', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', background: '#0a0a0a', position: 'relative' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s cubic-bezier(0.22,1,0.36,1)' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      fontSize: '10.5px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      background:
                        item.status === 'Real Project Asset'
                          ? 'rgba(16,185,129,0.9)'
                          : item.status === 'Verified Instagram Post'
                          ? 'rgba(251,38,41,0.9)'
                          : 'rgba(0,0,0,0.72)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      color: '#fff',
                    }}
                  >
                    {item.status === 'Real Project Asset'
                      ? 'REAL PROJECT ASSET'
                      : item.status === 'Verified Instagram Post'
                      ? 'VERIFIED IG POST'
                      : 'ILLUSTRATIVE SLOT'}
                  </span>
                </div>
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                  <p style={{ fontSize: '11.5px', opacity: 0.58 }}>
                    {item.brand} · {item.category} · {item.dateLabel}
                  </p>
                  <h2 style={{ fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em' }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: '14px', lineHeight: 1.55, opacity: 0.74 }}>{item.summary}</p>
                  <span
                    style={{
                      marginTop: 'auto',
                      paddingTop: '10px',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#FB2629',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    View Project <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
