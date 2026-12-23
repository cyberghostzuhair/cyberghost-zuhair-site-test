import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRANDS, PORTFOLIO_ITEMS, SERVICE_CATEGORIES } from '../data/brand';

export const DroneServices: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-create';
    document.title = 'Drone Services — SkyGhost Zuhair | Aerial Cinematography';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  const droneCat = SERVICE_CATEGORIES.find((c) => c.id === 'drone-services')!;
  const aerialItems = PORTFOLIO_ITEMS.filter((p) =>
    ['Drone Photography', 'Aerial Cinematography', 'Weddings', 'Real Estate', 'Events'].includes(
      p.category
    )
  );

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow" style={{ color: '#f75817' }}>
            <span className="cg-dot" style={{ background: '#f75817' }} /> Dedicated Brand ·{' '}
            {BRANDS.skyghost.name} ({BRANDS.skyghost.handle})
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '920px' }}>
            SkyGhost Zuhair. Aerial cinematography built to stand out.
          </h1>
          <p className="cg-lead" style={{ marginTop: '18px', maxWidth: '720px' }}>
            {BRANDS.skyghost.summary}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
            <Link to="/contact/" className="cg-btn cg-btn--red">
              Book a Drone Shoot <ArrowUpRight size={15} />
            </Link>
            <a
              href={BRANDS.skyghost.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="cg-btn cg-btn--outline"
            >
              <Instagram size={16} /> @skyghost.zuhair <ArrowUpRight size={14} />
            </a>
            <Link to="/pricing/#drone-photography" className="cg-btn cg-btn--outline">
              Drone Pricing <ArrowUpRight size={14} />
            </Link>
          </div>
          <div
            style={{
              marginTop: '40px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '20px',
              alignItems: 'stretch',
            }}
          >
            <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', background: '#0c0c0c' }}>
              <video
                src="/videos/drone/skyghost-reel-01.mp4"
                poster="/images/drone/dji-mini-5-pro-hero.jpg"
                controls
                playsInline
                preload="metadata"
                style={{ width: '100%', height: '100%', minHeight: '360px', maxHeight: '520px', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', background: '#0c0c0c' }}>
              <img
                src="/images/promotions/skyghost-drone-shoot-poster.jpg"
                alt="Official SkyGhost Zuhair Drone Shoot promotional poster"
                style={{ width: '100%', height: '100%', minHeight: '360px', maxHeight: '520px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(64px, 7vw, 108px)' }} data-tone="dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
            }}
          >
            {droneCat.offerings.map((off, idx) => (
              <div key={off} className="cg-card" style={{ padding: '24px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#f75817' }}>
                  0{idx + 1}
                </span>
                <h2 style={{ fontSize: '20px', fontWeight: 600, marginTop: '10px' }}>{off}</h2>
                <p style={{ fontSize: '13.5px', opacity: 0.65, marginTop: '8px', lineHeight: 1.55 }}>
                  Captured on the DJI Mini 5 Pro and graded cleanly in DaVinci Resolve.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Aerial Showcase */}
      <section style={{ background: '#fff', color: '#0b0b0b', paddingBlock: 'clamp(64px, 7vw, 108px)' }} data-tone="light">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '36px' }}>
            <div>
              <p className="cg-eyebrow" style={{ color: '#0b0b0b' }}>
                <span className="cg-dot" /> Aerial Showcase
              </p>
              <h2 className="cg-h2" style={{ marginTop: '10px' }}>
                SkyGhost Zuhair highlights.
              </h2>
            </div>
            <Link to="/portfolio/" className="cg-btn cg-btn--dark">
              Full Portfolio <ArrowUpRight size={15} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {aerialItems.slice(0, 6).map((item) => (
              <Link
                key={item.slug}
                to={`/portfolio/${item.slug}/`}
                className="cg-card--light"
                style={{ overflow: 'hidden', textDecoration: 'none' }}
              >
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', background: '#0b0b0b' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '20px' }}>
                  <p style={{ fontSize: '11.5px', fontWeight: 600, color: '#970102', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {item.category} · {item.status}
                  </p>
                  <h3 style={{ fontSize: '20px', fontWeight: 600, marginTop: '6px' }}>{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
