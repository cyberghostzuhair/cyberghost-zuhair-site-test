import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_CATEGORIES, PRICING_NOTICE } from '../data/brand';

export const Pricing: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  useEffect(() => {
    document.body.className = 'page-create';
    document.title = 'Pricing & Packages | Cyberghost Zuhair & SkyGhost Zuhair';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    onToneChange('dark');
  }, [onToneChange]);

  return (
    <>
      <section className="cg-page-hero" data-tone="dark">
        <div className="container">
          <p className="cg-eyebrow">
            <span className="cg-dot" /> Editable Package Structure
          </p>
          <h1 className="cg-h1" style={{ marginTop: '16px', maxWidth: '880px' }}>
            Pricing &amp; Packages.
          </h1>
          <p className="cg-lead" style={{ marginTop: '16px', maxWidth: '720px' }}>
            Transparent package frameworks across Drone Photography, Aerial Cinematography,
            Weddings, Events, Real Estate, Video Editing, Reels, Promotions and Custom Digital
            Projects.
          </p>
          <div
            style={{
              marginTop: '22px',
              padding: '14px 18px',
              borderRadius: '14px',
              background: 'rgba(251,38,41,0.1)',
              border: '1px solid rgba(251,38,41,0.28)',
              fontSize: '13.5px',
              maxWidth: '740px',
              lineHeight: 1.55,
            }}
          >
            {PRICING_NOTICE}
          </div>
        </div>
      </section>

      <section style={{ background: '#000', color: '#f4f4f2', paddingBottom: 'clamp(72px, 8vw, 120px)' }} data-tone="dark">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
          {PRICING_CATEGORIES.map((cat) => (
            <div key={cat.id} id={cat.id}>
              <div style={{ marginBottom: '24px' }}>
                <p style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#FB2629', fontWeight: 600 }}>
                  {cat.brand}
                </p>
                <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, letterSpacing: '-0.03em', marginTop: '6px' }}>
                  {cat.title}
                </h2>
                <p style={{ fontSize: '14.5px', opacity: 0.68, marginTop: '6px' }}>{cat.subtitle}</p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '16px',
                }}
              >
                {cat.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="cg-card"
                    style={{
                      padding: '28px',
                      borderColor: tier.highlighted ? 'rgba(251,38,41,0.58)' : 'rgba(255,255,255,0.1)',
                      background: tier.highlighted ? '#120a0a' : '#0d0d0d',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                    }}
                  >
                    <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em', opacity: 0.78 }}>
                      {tier.name}
                    </p>
                    <p style={{ fontSize: tier.price === '[Price]' ? '32px' : '24px', fontWeight: 700, letterSpacing: '-0.03em' }}>
                      {tier.price}
                    </p>
                    <p style={{ fontSize: '13.5px', opacity: 0.65 }}>{tier.note}</p>
                    <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginTop: '6px' }}>
                      {tier.includes.map((inc) => (
                        <li key={inc} style={{ fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'flex-start', opacity: 0.88 }}>
                          <Check size={15} color="#FB2629" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact/"
                      className={`cg-btn ${tier.highlighted ? 'cg-btn--red' : 'cg-btn--outline'}`}
                      style={{ marginTop: 'auto', width: '100%' }}
                    >
                      {tier.ctaLabel} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
