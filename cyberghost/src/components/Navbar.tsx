import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandMark, BrandWordmark } from './BrandMark';

export const MAIN_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Drone', to: '/drone-services/' },
  { label: 'Portfolio', to: '/portfolio/' },
  { label: 'Pricing', to: '/pricing/' },
  { label: 'Workflow', to: '/equipment-workflow/' },
];

interface NavbarProps {
  currentTone: 'dark' | 'light';
  menuOpen: boolean;
  onOpenMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTone,
  menuOpen,
  onOpenMenu,
}) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hlStyle, setHlStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setHoveredIdx(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (hoveredIdx === null) return;
    const list = listRef.current;
    const el = itemRefs.current[hoveredIdx];
    if (!list || !el) return;
    const listRect = list.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setHlStyle({
      left: elRect.left - listRect.left,
      width: elRect.width,
    });
  }, [hoveredIdx]);

  const isPathActive = (target: string) => {
    const p = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
    if (target === '/') return p === '/';
    if (target === '/portfolio/' && p.startsWith('/portfolio/')) return true;
    if (
      target === '/services/' &&
      (p === '/services/' || p === '/video-editing/' || p === '/promotions/')
    )
      return true;
    return p === target;
  };

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}`}
      data-header
      data-tone={currentTone}
    >
      <div className="hdr">
        <Link
          aria-label="Cyberghost Zuhair — home"
          className="hdr-brand"
          to="/"
          style={{ gap: '10px' }}
        >
          <BrandMark size={28} />
          <BrandWordmark />
        </Link>

        <nav className="hx" aria-label="Main">
          <ul
            className="hx__list"
            role="list"
            ref={listRef}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <li
              className="hx__hl"
              aria-hidden="true"
              style={{
                '--hl-x': `${hlStyle.left}px`,
                '--hl-w': `${hlStyle.width}px`,
                opacity: hoveredIdx !== null ? 1 : 0,
              }}
            />
            {MAIN_NAV_ITEMS.map((item, idx) => {
              const active = isPathActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`hx__link${active ? ' is-active' : ''}`}
                    to={item.to}
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link className="hx-cta" to="/contact/">
          Contact{' '}
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M3 9 9 3M4 3h5v5" />
          </svg>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={onOpenMenu}
        >
          <span className="nav-toggle__icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="sr-only">Open menu</span>
        </button>
      </div>
    </header>
  );
};
