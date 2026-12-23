import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Megaphone } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/brand';

export const Promotions: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-create';
    document.title = 'Promotions & Digital Content | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  const cat = SERVICE_CATEGORIES.find((c) => c.id === 'promotions')!;

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Brand &amp; Business Promotions
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Promotional reels &amp; creative campaigns.
          </h1>
          <p className="cg-lead" style={{ marginTop: '18px', maxWidth: '680px' }}>
            {cat.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '26px' }}>
            <Link to="/contact/" className="cg-btn cg-btn--red">
              Discuss a Promotion <ArrowUpRight size={15} />
            </Link>
            <Link to="/pricing/#business-promotions" className="cg-btn cg-btn--outline">
              Promotional Packages <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }} data-tone="dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '24px',
              marginBottom: '48px',
              alignItems: 'center',
            }}
          >
            <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)' }}>
              <img
                src="/images/promotions/skyghost-drone-shoot-poster.jpg"
                alt="Official SkyGhost Zuhair Drone Shoot promotional poster"
                style={{ width: '100%', maxHeight: '560px', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="cg-eyebrow">
                <span className="cg-dot" /> Official Campaign Visual
              </p>
              <h2 className="cg-h2">SkyGhost Zuhair Drone Shoot Promo.</h2>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, opacity: 0.8 }}>
                Combining clean aerial framing, brand logo integration, high-contrast orange/black
                art direction and direct WhatsApp booking (+94 78 540 1673).
              </p>
              <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', marginTop: '6px' }}>
                <img
                  src="/images/drone/aerial-valley-clouds.jpg"
                  alt="Real DJI aerial valley capture"
                  style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {cat.offerings.map((off, idx) => (
              <div key={off} className="cg-card" style={{ padding: '26px' }}>
                <Megaphone size={20} color="#FB2629" />
                <p style={{ fontSize: '11.5px', opacity: 0.52, marginTop: '12px' }}>0{idx + 1}</p>
                <h2 style={{ fontSize: '19px', fontWeight: 600, marginTop: '6px' }}>{off}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
