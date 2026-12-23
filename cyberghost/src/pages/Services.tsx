import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/brand';

export const Services: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-create';
    document.title = 'Services | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Complete Service Categories
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Services built around visuals, media &amp; tech.
          </h1>
          <p className="cg-lead" style={{ marginTop: '18px', maxWidth: '680px' }}>
            Drone services, video editing, business promotions and creative digital projects —
            available directly through Cyberghost Zuhair and SkyGhost Zuhair.
          </p>
        </div>
      </section>

      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }} data-tone="dark">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {SERVICE_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              id={cat.id}
              className="cg-card"
              style={{
                padding: 'clamp(24px, 4vw, 40px)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px',
                alignItems: 'center',
              }}
            >
              <div>
                <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', color: '#FB2629', textTransform: 'uppercase' }}>
                  {cat.number} · {cat.status}
                </p>
                <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 42px)', fontWeight: 600, letterSpacing: '-0.03em', marginTop: '12px' }}>
                  {cat.title}
                </h2>
                <p style={{ fontSize: '15.5px', lineHeight: 1.65, opacity: 0.8, marginTop: '14px' }}>
                  {cat.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '20px' }}>
                  {cat.offerings.map((off) => (
                    <span key={off} className="cg-chip">
                      {off}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                  {cat.id !== 'digital-creative' && (
                    <Link to={cat.route} className="cg-btn cg-btn--light">
                      Open {cat.title} Page <ArrowUpRight size={15} />
                    </Link>
                  )}
                  <Link to="/pricing/" className="cg-btn cg-btn--outline">
                    View Pricing <ArrowUpRight size={14} />
                  </Link>
                  <Link to="/contact/" className="cg-btn cg-btn--red">
                    Enquire Now <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              <div>
                <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', aspectRatio: '16/10' }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <p style={{ fontSize: '12px', opacity: 0.48, marginTop: '8px' }}>
                  {cat.imageNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
