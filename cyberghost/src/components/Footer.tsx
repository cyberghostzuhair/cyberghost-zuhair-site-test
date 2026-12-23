import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandMark, BrandWordmark } from './BrandMark';
import { BRANDS, PERSONAL_PROFILE, PORTFOLIO_ITEMS, SOCIAL_LINKS } from '../data/brand';

const FOOTER_PAGE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Drone Services', to: '/drone-services/' },
  { label: 'Video Editing', to: '/video-editing/' },
  { label: 'Promotions', to: '/promotions/' },
  { label: 'Portfolio', to: '/portfolio/' },
  { label: 'Pricing', to: '/pricing/' },
  { label: 'Equipment & Workflow', to: '/equipment-workflow/' },
  { label: 'Contact', to: '/contact/' },
];

const STREAKS = [
  {
    width: '591px',
    left: 'calc(33.6111% - 295.522px)',
    fill: '83.93%',
    mask: 'linear-gradient(90deg,#0000 0%,#000 20.04%,#0000 36.18%,#000 55.41%,#00000021 67.12%,#000 78.23%,#0000 97.3%)',
  },
  {
    width: '582px',
    left: 'calc(-1.52778% - 291.002px)',
    fill: '83.93%',
    mask: 'linear-gradient(90deg,#0000 11.4%,#000 25.56%,#0000008c 41.7%,#00000021 67.12%,#000 78.23%,#0000 97.3%)',
  },
  {
    width: '441px',
    left: 'calc(33.6806% - 220.619px)',
    fill: '67%',
    mask: 'linear-gradient(90deg,#0000 9.81%,#000 20.04%,#0000008c 28.59%,#0000006c 40.09%,#000 48.65%,#0004 54.5%,#00000021 78.58%,#000 88.55%,#0000 97.3%)',
  },
  {
    width: '684px',
    left: 'calc(50.1389% - 341.798px)',
    fill: '83.93%',
    mask: 'linear-gradient(90deg,#0000 0%,#000 17.66%,#0000008c 26.64%,#000 35.23%,#0000 47.7%,#00000021 69.18%,#000 79.15%,#0000 97.3%)',
  },
];

function formatLocalClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export const Footer: React.FC<{ hideCta?: boolean }> = ({ hideCta = false }) => {
  const [clock, setClock] = useState(() => formatLocalClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatLocalClock(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Build 24 ring arms cycling through our cohesive portfolio visual cards
  const ringCards = Array.from({ length: 24 }, (_, idx) => {
    return PORTFOLIO_ITEMS[idx % PORTFOLIO_ITEMS.length];
  });

  return (
    <footer className="site-footer" id="footer" data-chapter="dark" data-tone="dark">
      {!hideCta && (
        <section className="ft" id="footer-cta" data-nav-dark data-ft aria-labelledby="ft-title">
          <div className="ft__bg" aria-hidden="true">
            <div className="ft__black" />
            <div className="ft__sheet">
              {STREAKS.map((st, idx) => (
                <i
                  key={idx}
                  className="ft__streak"
                  style={{
                    width: st.width,
                    left: st.left,
                    '--fill': st.fill,
                    '--mask': st.mask,
                  }}
                />
              ))}
            </div>

            <div className="ft__ring-wrap">
              <div className="ft__ring" data-ft-ring>
                {ringCards.map((card, idx) => (
                  <div
                    key={`${card.slug}-${idx}`}
                    className="ft__arm"
                    style={{ '--a': `${idx * 15}deg` }}
                  >
                    <Link
                      to={`/portfolio/${card.slug}/`}
                      className="ft__card"
                      aria-label={`View ${card.title}`}
                      style={{ pointerEvents: 'auto', display: 'block' }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        width={640}
                        height={400}
                        decoding="async"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="ft__blur">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="ft__fade" />
          </div>

          <div className="ft__content">
            <div className="ft__group">
              <div className="ft__text">
                <p className="ft__clock">
                  <time className="ft__time">{clock}</time>
                  <span className="ft__clock-label"> — your local time</span>
                </p>

                <h2 className="ft__title" id="ft-title">
                  Have a shoot or idea?
                </h2>

                <p className="ft__sub">
                  <span>
                    Whether you need aerial drone cinematography with SkyGhost Zuhair, DaVinci
                    Resolve editing, a promotional reel, or a digital project — let’s build it
                    together.
                  </span>
                </p>
              </div>

              <div className="ft__action">
                <Link
                  aria-label="Request a Quote"
                  className="btn btn--inverse ft__btn"
                  to="/contact/"
                >
                  <span className="btn__lead" aria-hidden="true">
                    <span className="ft-av__you">You</span>
                    <span className="ft-av__plus">+</span>
                    <BrandMark size={22} />
                  </span>
                  <span className="btn__label">
                    <span className="roll" aria-hidden="true">
                      <span>Book or Enquire</span>
                      <span>Book or Enquire</span>
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="ft-bar">
        <div className="ft-bar__inner container">
          <div className="ft-bar__main-custom">
            <div className="ft-bar__brand-col">
              <Link
                to="/"
                aria-label="Cyberghost Zuhair — home"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: '#f4f4f2',
                }}
              >
                <BrandMark size={28} />
                <BrandWordmark compact />
              </Link>
              <p style={{ marginTop: '10px', opacity: 0.6, fontSize: '13.5px', maxWidth: '280px' }}>
                {PERSONAL_PROFILE.brandName} · {BRANDS.skyghost.name} (DJI Mini 5 Pro · DaVinci
                Resolve)
              </p>
            </div>

            <div className="ft-bar__mid">
              <nav aria-label="Footer navigation">
                <ul className="ft-bar__nav-custom" role="list">
                  {FOOTER_PAGE_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <ul className="ft-bar__soc-custom" role="list" aria-label="Social links">
              {SOCIAL_LINKS.slice(0, 3).map((soc) => (
                <li key={soc.id}>
                  <a href={soc.url} target="_blank" rel="noreferrer">
                    {soc.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ft-bar__legal">
            <p>© {new Date().getFullYear()} {PERSONAL_PROFILE.brandName} &amp; {BRANDS.skyghost.name}.</p>
            <div className="ft-bar__legal-links">
              <a href={PERSONAL_PROFILE.instagramUrl} target="_blank" rel="noreferrer">
                @cyberghost.zuhair
              </a>
              <a href={BRANDS.skyghost.instagramUrl} target="_blank" rel="noreferrer">
                @skyghost.zuhair
              </a>
            </div>
            <p className="ft-bar__end">BUILT BEYOND BOUNDARIES.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
