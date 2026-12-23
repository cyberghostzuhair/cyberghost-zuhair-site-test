import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/brand';

export const PortfolioDetail: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const idx = PORTFOLIO_ITEMS.findIndex((p) => p.slug === slug);
  const item = idx >= 0 ? PORTFOLIO_ITEMS[idx] : PORTFOLIO_ITEMS[0];
  const prev = PORTFOLIO_ITEMS[(idx - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length];
  const next = PORTFOLIO_ITEMS[(idx + 1) % PORTFOLIO_ITEMS.length];

  useEffect(() => {
    document.body.className = 'page-project';
    document.title = `${item.title} | Portfolio — Cyberghost Zuhair`;
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [item.title, onToneChange]);

  return (
    <section className="cg-page-hero" data-tone="dark" style={{ paddingBottom: 'clamp(72px, 8vw, 120px)' }}>
      <div className="container">
        <Link
          to="/portfolio/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13.5px',
            opacity: 0.72,
            marginBottom: '28px',
          }}
        >
          <ArrowLeft size={15} /> Back to Portfolio
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '14px' }}>
          <span className="cg-chip">{item.brand}</span>
          <span className="cg-chip">{item.category}</span>
          <span
            className="cg-chip"
            style={{
              borderColor: item.status === 'Verified Instagram Post' ? '#FB2629' : undefined,
              color: item.status === 'Verified Instagram Post' ? '#FB2629' : undefined,
            }}
          >
            {item.status}
          </span>
        </div>

        <h1 className="cg-h1" style={{ maxWidth: '900px' }}>
          {item.title}
        </h1>
        <p className="cg-lead" style={{ marginTop: '16px', maxWidth: '720px' }}>
          {item.summary}
        </p>

        {/* Preview Visual or Native Video Player */}
        <div
          style={{
            marginTop: '36px',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.12)',
            background: '#0a0a0a',
            aspectRatio: '16/10',
            maxHeight: '620px',
          }}
        >
          {item.video ? (
            <video
              key={item.video}
              src={item.video}
              poster={item.image}
              controls
              playsInline
              preload="metadata"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <img
              src={item.image}
              alt={item.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>
        <p style={{ fontSize: '12.5px', opacity: 0.52, marginTop: '10px' }}>{item.imageNote}</p>

        {/* Details & Actions */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
            marginTop: '40px',
          }}
        >
          <div className="cg-card" style={{ padding: '28px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '14px' }}>Notes &amp; Verification</h2>
            <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {item.details.map((d) => (
                <li key={d} style={{ fontSize: '14.5px', lineHeight: 1.55, opacity: 0.8, display: 'flex', gap: '8px' }}>
                  <span style={{ color: '#FB2629' }}>•</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cg-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.55 }}>
                Tools &amp; Workflow
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                {item.tools.map((t) => (
                  <span key={t} className="cg-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: 'auto' }}>
              {item.instagramUrl && (
                <a href={item.instagramUrl} target="_blank" rel="noreferrer" className="cg-btn cg-btn--red">
                  <Instagram size={16} /> Open Original on Instagram <ArrowUpRight size={14} />
                </a>
              )}
              {item.externalUrl && (
                <a href={item.externalUrl} target="_blank" rel="noreferrer" className="cg-btn cg-btn--outline">
                  External Link <ArrowUpRight size={14} />
                </a>
              )}
              <Link to="/contact/" className="cg-btn cg-btn--light">
                Book Similar Project <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div
          style={{
            marginTop: '48px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <Link to={`/portfolio/${prev.slug}/`} className="cg-btn cg-btn--outline">
            <ArrowLeft size={15} /> {prev.title}
          </Link>
          <Link to={`/portfolio/${next.slug}/`} className="cg-btn cg-btn--outline">
            {next.title} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};
