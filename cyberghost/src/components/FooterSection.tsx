import React, { useEffect, useState } from 'react';
import {
  FOOTER_RING_CARDS,
  FOOTER_SERVICES,
  FOOTER_SOCIALS,
  NAV_ITEMS,
} from '../data/siteData';

interface FooterSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectProject: (slug: string) => void;
  onOpenContact: (topic?: string) => void;
}

const WORD_USE_IDS = [
  'zl-g0', 'zl-g1', 'zl-g2', 'zl-g3', 'zl-g4', 'zl-g5', 'zl-g6', 'zl-g7', 'zl-g8',
  ...Array.from({ length: 28 }, (_, i) => `zl-d${i}`),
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
  {
    width: '426px',
    left: 'calc(49.0972% - 213.086px)',
    fill: '83.93%',
    mask: 'linear-gradient(90deg,#0000 0%,#000 20.04%,#0000008c 27.58%,#000 42.34%,#0000 48.6%,#00000021 67.12%,#000 74.95% 82.43%,#00000078 88.67%,#0000 97.3%)',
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

export const FooterSection: React.FC<FooterSectionProps> = ({
  onNavigate,
  onSelectProject,
  onOpenContact,
}) => {
  const [clock, setClock] = useState(() => formatLocalClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatLocalClock(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="site-footer" id="footer" data-chapter="dark" data-tone="dark">
      {/* Full-viewport curved CTA arc with rotating 24-arm project ring */}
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
              {FOOTER_RING_CARDS.map((card, idx) => (
                <div
                  key={card.slug}
                  className="ft__arm"
                  style={{ '--a': `${idx * 15}deg` }}
                >
                  <button
                    type="button"
                    className="ft__card"
                    aria-label={`Inspect project ${card.title}`}
                    onClick={() => onSelectProject(card.slug)}
                    style={{
                      pointerEvents: 'auto',
                      border: 0,
                      padding: 0,
                      background: 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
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
              <p className="ft__clock" data-reveal="fade">
                <time className="ft__time" data-ft-clock>
                  {clock}
                </time>
                <span className="ft__clock-label"> — your local time</span>
              </p>

              <h2 className="ft__title" id="ft-title" data-split>
                Have an idea?
              </h2>

              <p className="ft__sub" data-reveal style={{ '--d': '140ms' }}>
                <span>
                  You don't need a perfect brief. You don't need to know exactly what you need.
                </span>{' '}
                <span className="ft__sub-2">
                  Just bring us the idea. We'll figure out the rest together.
                </span>
              </p>
            </div>

            <div className="ft__action" data-reveal style={{ '--d': '240ms' }}>
              <a
                aria-label="Start a Project"
                className="btn btn--inverse ft__btn"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenContact('Have an idea — Footer CTA');
                }}
              >
                <span className="btn__lead" aria-hidden="true">
                  <span className="ft-av__you">You</span>
                  <span className="ft-av__plus">+</span>
                  <span className="ft-av__mark">
                    <img
                      src="/assets/brand/logo-mark-3d-96.webp"
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </span>
                <span className="btn__label">
                  <span className="roll" aria-hidden="true">
                    <span>Start a Project</span>
                    <span>Start a Project</span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer Bar */}
      <div className="ft-bar">
        <div className="ft-bar__inner container">
          <div className="ft-bar__main-custom">
            {/* Left brand */}
            <div className="ft-bar__brand-col">
              <a
                href="#hero"
                aria-label="Zyberlane — back to top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hero');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: '#f4f4f2',
                }}
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  width="24"
                  height="20"
                  viewBox="0 8.333333 100 83.333334"
                  fill="currentColor"
                >
                  <use href="#zl-ic" />
                </svg>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 832 130"
                  fill="currentColor"
                  style={{ width: '132px', height: 'auto' }}
                >
                  {WORD_USE_IDS.map((id) => (
                    <use key={id} href={`#${id}`} />
                  ))}
                </svg>
              </a>
              <p style={{ marginTop: '10px', opacity: 0.6, fontSize: '14px' }}>
                Built Beyond Boundaries.
              </p>
            </div>

            {/* Center nav & services */}
            <div className="ft-bar__mid">
              <nav aria-label="Footer navigation">
                <ul className="ft-bar__nav-custom" role="list">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.sectionId);
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenContact('Footer Contact Link');
                      }}
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </nav>

              <ul className="ft-bar__svc-custom" role="list" aria-label="Services">
                {FOOTER_SERVICES.map((svc, idx) => (
                  <li key={svc.label}>
                    <a
                      href={svc.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services');
                      }}
                    >
                      {svc.label}
                    </a>
                    {idx < FOOTER_SERVICES.length - 1 && (
                      <span aria-hidden="true" style={{ opacity: 0.35, marginInline: '6px' }}>
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right socials */}
            <ul className="ft-bar__soc-custom" role="list" aria-label="Contact and social links">
              {FOOTER_SOCIALS.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target={soc.external ? '_blank' : undefined}
                    rel={soc.external ? 'noreferrer' : undefined}
                  >
                    {soc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ft-bar__legal">
            <p>© 2026 ZYBERLANE. All rights reserved.</p>
            <div className="ft-bar__legal-links">
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('faq');
                }}
              >
                Privacy Policy
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('faq');
                }}
              >
                Terms of Service
              </a>
            </div>
            <p className="ft-bar__end">BUILT BEYOND BOUNDARIES.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
