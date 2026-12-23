import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PERSONAL_PROFILE, BRANDS } from '../data/brand';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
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

const SWATCHES = ['#000000', '#970102', '#FB2629', '#F6F6F6'];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const normPath = location.pathname.endsWith('/')
    ? location.pathname
    : `${location.pathname}/`;

  return (
    <div
      id="site-menu"
      className={`menu${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!isOpen}
      style={{
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        visibility: isOpen ? 'visible' : 'hidden',
        transition:
          'opacity 0.4s cubic-bezier(0.76, 0, 0.24, 1), visibility 0.4s cubic-bezier(0.76, 0, 0.24, 1)',
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: '#000000',
        color: '#f4f4f2',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '16px 20px 28px',
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Link
          to="/contact/"
          onClick={onClose}
          style={{
            height: '44px',
            padding: '0 20px',
            borderRadius: '999px',
            background: '#f4f4f2',
            color: '#000000',
            fontWeight: 500,
            fontSize: '14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>Request a Quote</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M3 9 9 3M4 3h5v5" />
          </svg>
        </Link>

        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.18)',
            display: 'grid',
            placeItems: 'center',
            color: '#f4f4f2',
            fontSize: '22px',
          }}
        >
          ×
        </button>
      </div>

      <nav aria-label="Mobile menu" style={{ position: 'relative', zIndex: 2, marginBlock: '20px' }}>
        <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {MOBILE_LINKS.map((item, idx) => {
            const isActive =
              item.to === '/'
                ? normPath === '/'
                : item.to === '/portfolio/' && normPath.startsWith('/portfolio/')
                ? true
                : normPath === item.to;
            return (
              <li
                key={item.to}
                style={{
                  transform: isOpen ? 'translateY(0)' : 'translateY(14px)',
                  opacity: isOpen ? 1 : 0,
                  transition: `transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 30}ms, opacity 0.3s ease ${idx * 30}ms`,
                }}
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  style={{
                    display: 'inline-block',
                    fontSize: 'clamp(22px, 6.8vw, 34px)',
                    fontWeight: 600,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.15,
                    textTransform: 'uppercase',
                    color: isActive ? '#FB2629' : '#f4f4f2',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {SWATCHES.map((hex) => (
              <span
                key={hex}
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '4px',
                  background: hex,
                  border: '1px solid rgba(255,255,255,0.22)',
                  display: 'inline-block',
                }}
              />
            ))}
          </div>
          <span style={{ fontSize: '12px', color: 'rgba(244,244,242,0.58)' }}>
            {PERSONAL_PROFILE.brandName}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '13px',
            color: 'rgba(244,244,242,0.72)',
          }}
        >
          <a href={PERSONAL_PROFILE.instagramUrl} target="_blank" rel="noreferrer">
            {PERSONAL_PROFILE.handle}
          </a>
          <a href={BRANDS.skyghost.instagramUrl} target="_blank" rel="noreferrer">
            {BRANDS.skyghost.handle}
          </a>
        </div>
      </div>
    </div>
  );
};
