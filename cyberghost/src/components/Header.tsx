import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

interface HeaderProps {
  activeSection: string;
  currentTone: 'dark' | 'light';
  onNavigate: (sectionId: string) => void;
  onOpenContact: (topic?: string) => void;
  onOpenMenu: () => void;
  menuOpen: boolean;
}

const WORD_USE_IDS = [
  'zl-g0', 'zl-g1', 'zl-g2', 'zl-g3', 'zl-g4', 'zl-g5', 'zl-g6', 'zl-g7', 'zl-g8',
  ...Array.from({ length: 28 }, (_, i) => `zl-d${i}`),
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  currentTone,
  onNavigate,
  onOpenContact,
  onOpenMenu,
  menuOpen,
}) => {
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

  const activeNavId =
    activeSection === 'idea'
      ? 'hero'
      : activeSection === 'hero'
      ? 'hero'
      : activeSection;

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}`}
      data-header
      data-tone={currentTone}
    >
      <div className="hdr">
        <a
          aria-current="page"
          aria-label="Zyberlane — home"
          className="hdr-brand"
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
        >
          <span className="hdr-brand__mark">
            <svg
              aria-hidden="true"
              focusable="false"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 8.333333 100 83.333334"
              fill="currentColor"
            >
              <use href="#zl-ic" />
            </svg>
          </span>
          <span className="zl-header-type">
            <svg
              className="hdr-brand__word"
              aria-hidden="true"
              focusable="false"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 832 130"
              fill="currentColor"
            >
              {WORD_USE_IDS.map((id) => (
                <use key={id} href={`#${id}`} />
              ))}
            </svg>
            <span className="sr-only">Zyberlane — Technology &amp; Innovation Company</span>
          </span>
        </a>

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
              style={
                {
                  '--hl-x': `${hlStyle.left}px`,
                  '--hl-w': `${hlStyle.width}px`,
                  opacity: hoveredIdx !== null ? 1 : 0,
                } as React.CSSProperties
              }
            />
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.sectionId === activeNavId ||
                (activeNavId === 'work-gallery' && item.sectionId === 'work-gallery');
              return (
                <li key={item.label}>
                  <a
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`hx__link${isActive ? ' is-active' : ''}`}
                    href={item.href}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.sectionId);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          className="hx-cta"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onOpenContact('General enquiry');
          }}
        >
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
        </a>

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
