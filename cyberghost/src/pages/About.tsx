import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRANDS, PERSONAL_PROFILE, SOCIAL_LINKS } from '../data/brand';

export const About: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-who';
    document.title = 'About Me | Cyberghost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> About Me · {PERSONAL_PROFILE.handle}
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '920px' }}>
            {PERSONAL_PROFILE.brandName}.
          </h1>
          <p className="cg-lead" style={{ marginTop: '20px', maxWidth: '720px' }}>
            {PERSONAL_PROFILE.bioShort}
          </p>
          <p style={{ marginTop: '14px', fontSize: '13.5px', opacity: 0.56 }}>
            Full name (verified public profile): {PERSONAL_PROFILE.fullName}
          </p>
        </div>
      </section>

      {/* Editorial Portrait Frame + Authentic Bio */}
      <section
        style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }}
        data-tone="dark"
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            {/* Dedicated Portrait Frame — ready for user's real photo */}
            <div
              style={{
                borderRadius: '28px',
                border: '1px solid rgba(255,255,255,0.14)',
                background: '#0c0c0c',
                aspectRatio: '4/5',
                maxHeight: '560px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={PERSONAL_PROFILE.heroPortrait}
                alt="Cyberghost Zuhair flying the DJI Mini 5 Pro at sunset"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h2 className="cg-h2">Two identities, one creative mindset.</h2>
              {PERSONAL_PROFILE.bioParagraphs.map((para) => (
                <p key={para.slice(0, 20)} style={{ fontSize: '16px', lineHeight: 1.68, opacity: 0.82 }}>
                  {para}
                </p>
              ))}

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', padding: '14px', borderRadius: '18px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <img
                  src={PERSONAL_PROFILE.portraitSecondary}
                  alt="Mohamed Wazeer Mohamed Zuhair close-up portrait"
                  style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', objectPosition: '50% 28%', flexShrink: 0 }}
                />
                <div>
                  <p style={{ fontSize: '14.5px', fontWeight: 600 }}>{PERSONAL_PROFILE.fullName}</p>
                  <p style={{ fontSize: '12.5px', opacity: 0.65 }}>{PERSONAL_PROFILE.handle} · Creator &amp; Pilot</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
                <a
                  href={PERSONAL_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cg-btn cg-btn--light"
                >
                  <Instagram size={16} /> Follow {PERSONAL_PROFILE.handle}
                </a>
                <Link to="/drone-services/" className="cg-btn cg-btn--outline">
                  Visit {BRANDS.skyghost.name} <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interests & Disciplines */}
      <section style={{ background: '#fff', color: '#0b0b0b', paddingBlock: 'clamp(72px, 8vw, 112px)' }} data-tone="light">
        <div className="container">
          <p className="cg-eyebrow" style={{ color: '#0b0b0b' }}>
            <span className="cg-dot" /> Focus Areas &amp; Interests
          </p>
          <h2 className="cg-h2" style={{ marginTop: '12px', marginBottom: '28px' }}>
            Technology meets visual storytelling.
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {PERSONAL_PROFILE.interests.map((item) => (
              <span key={item} className="cg-chip cg-chip--light" style={{ fontSize: '14px', padding: '10px 16px' }}>
                {item}
              </span>
            ))}
          </div>

          {/* Public Story Highlights */}
          <div style={{ marginTop: '56px', paddingTop: '40px', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>
              Instagram Story Highlights ({PERSONAL_PROFILE.handle})
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {PERSONAL_PROFILE.storyHighlights.map((hl) => (
                <a
                  key={hl}
                  href={PERSONAL_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cg-chip cg-chip--light"
                  style={{ textDecoration: 'none' }}
                >
                  {hl} <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Public Links */}
      <section style={{ background: '#000', color: '#f4f4f2', paddingBlock: 'clamp(64px, 7vw, 96px)' }} data-tone="dark">
        <div className="container">
          <h2 className="cg-h2" style={{ marginBottom: '28px' }}>
            Verified public links.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="cg-card"
                style={{ padding: '22px', textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <p style={{ fontSize: '11.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#FB2629' }}>
                  {link.brand}
                </p>
                <h3 style={{ fontSize: '18px', fontWeight: 600, marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {link.label} <ArrowUpRight size={16} />
                </h3>
                <p style={{ fontSize: '13.5px', opacity: 0.65, marginTop: '6px' }}>{link.handle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
