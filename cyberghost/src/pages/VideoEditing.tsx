import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Film } from 'lucide-react';
import { PORTFOLIO_ITEMS, SERVICE_CATEGORIES } from '../data/brand';

export const VideoEditing: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-create';
    document.title = 'Video Editing & Colour Grading | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  const cat = SERVICE_CATEGORIES.find((c) => c.id === 'video-editing')!;
  const items = PORTFOLIO_ITEMS.filter((p) =>
    ['Video Editing', 'Social Media Content', 'Promotional Videos'].includes(p.category)
  );

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Post-Production · DaVinci Resolve
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Video editing &amp; colour grading.
          </h1>
          <p className="cg-lead" style={{ marginTop: '18px', maxWidth: '680px' }}>
            {cat.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '26px' }}>
            <Link to="/contact/" className="cg-btn cg-btn--red">
              Book an Edit <ArrowUpRight size={15} />
            </Link>
            <Link to="/pricing/#video-editing" className="cg-btn cg-btn--outline">
              Editing Packages <ArrowUpRight size={14} />
            </Link>
          </div>
          <div
            style={{
              marginTop: '36px',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.14)',
              background: '#0a0a0a',
              maxWidth: '920px',
            }}
          >
            <video
              src="/videos/editing/timeline-edit-preview.mov"
              poster="/images/editing/davinci-resolve-suite.svg"
              controls
              playsInline
              preload="metadata"
              style={{ width: '100%', maxHeight: '520px', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <p style={{ fontSize: '12.5px', opacity: 0.56, marginTop: '8px' }}>
            Real Timeline 1 edit export preview from your project files.
          </p>
        </div>
      </section>

      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }} data-tone="dark">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '48px' }}>
            {cat.offerings.map((off, idx) => (
              <div key={off} className="cg-card" style={{ padding: '24px' }}>
                <Film size={20} color="#FB2629" />
                <p style={{ fontSize: '11.5px', opacity: 0.52, marginTop: '12px' }}>0{idx + 1}</p>
                <h2 style={{ fontSize: '19px', fontWeight: 600, marginTop: '4px' }}>{off}</h2>
              </div>
            ))}
          </div>

          <h2 className="cg-h2" style={{ marginBottom: '24px' }}>
            Selected editing &amp; reel links.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {items.map((item) => (
              <Link key={item.slug} to={`/portfolio/${item.slug}/`} className="cg-card" style={{ overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '20px' }}>
                  <span style={{ fontSize: '11.5px', color: '#FB2629', fontWeight: 600 }}>{item.category}</span>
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
