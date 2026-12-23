import React, { useEffect, useState } from 'react';
import {
  HERO_COLUMNS,
  HERO_MARQUEE_ITEMS,
  HERO_PILL_PHRASES,
} from '../data/siteData';

interface HeroSectionProps {
  onSelectProject: (slug: string) => void;
  onOpenContact: (topic?: string) => void;
  onScrollToWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectProject,
  onOpenContact,
  onScrollToWork,
}) => {
  const [pillIdx, setPillIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 800 : false
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setPillIdx((prev) => (prev + 1) % HERO_PILL_PHRASES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 800);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const marqueeRepeated = [...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS];

  return (
    <section
      className="hero section"
      id="hero"
      aria-labelledby="hero-title"
      data-motion-scope
      data-chapter="dark"
      data-tone="dark"
    >
      <div className="hero__inner">
        <div className="hero__lockup">
          {/* Rotating statement pill */}
          <div className="hero-pill" data-hero-pill aria-live="off">
            {HERO_PILL_PHRASES.map((phrase, idx) => {
              const isActive = idx === pillIdx;
              const isPrev =
                idx === (pillIdx - 1 + HERO_PILL_PHRASES.length) % HERO_PILL_PHRASES.length;
              return (
                <span
                  key={phrase}
                  className={`hero-pill__row${isActive ? ' is-active' : ''}${isPrev ? ' is-out' : ''}`}
                >
                  <span className="hero-pill__av">
                    <img
                      src="/assets/brand/logo-mark-3d-96.webp"
                      alt=""
                      width={32}
                      height={32}
                      loading="eager"
                      decoding="async"
                    />
                  </span>
                  <span className="hero-pill__bubble">{phrase}</span>
                </span>
              );
            })}
            <span className="hero-pill__tip" aria-hidden="true">
              Zyberlane
              <svg className="hero-pill__tail" viewBox="0 0 34 13" focusable="false">
                <path
                  d="M9.084 0C8.531 0 8.084.448 8.084 1c0 0 0 0 1.23 0 1.229 0 5.651 8 8.138 8 2.488 0 6.002-8 7.849-8 1.846 0 1.229 0 1.229 0V0Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>

          <h1 className="hero__title" id="hero-title" data-appear>
            <span className="hero__kicker">Technology &amp; Innovation Company</span>{' '}
            <span className="hero__headline">Built Beyond Boundaries.</span>
          </h1>

          <div
            className="hero__copy"
            data-reveal
            data-appear
            style={{ '--d': '300ms', '--y': '40px' }}
          >
            <p className="hero__lead">
              We help businesses build their brands, create digital experiences and adopt
              intelligent technology.
            </p>
            <p className="hero__body">
              From brand identity and digital systems to AI-assisted workflows, we explore what
              comes next through research in immersive technology and intelligent physical systems.
            </p>
          </div>
        </div>

        <div className="hero__cta">
          <div className="hero__buttons">
            <div
              className="hero__btn"
              data-reveal
              data-appear
              style={{ '--d': '400ms', '--y': '36px' }}
            >
              <a
                aria-label="Collaborate With Us"
                className="btn btn--dark hero-cta hero-cta--start"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenContact('New collaboration');
                }}
              >
                <span className="btn__lead" aria-hidden="true">
                  <span className="hero-cta__av">
                    <img
                      src="/assets/brand/logo-mark-3d-96.webp"
                      alt=""
                      width={28}
                      height={28}
                      loading="eager"
                      decoding="async"
                    />
                  </span>
                  <span className="hero-cta__plus">+</span>
                  <span className="hero-cta__you">You</span>
                </span>
                <span className="btn__label">
                  <span className="roll" aria-hidden="true">
                    <span>Collaborate With Us</span>
                    <span>Collaborate With Us</span>
                  </span>
                </span>
              </a>
            </div>

            <div
              className="hero__btn"
              data-reveal
              data-appear
              style={{ '--d': '400ms', '--y': '36px' }}
            >
              <a
                aria-label="Explore Our Work"
                className="btn btn--light hero-cta hero-cta--work"
                href="#work-gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToWork();
                }}
              >
                <span className="btn__label">
                  <span className="roll" aria-hidden="true">
                    <span>Explore Our Work</span>
                    <span>Explore Our Work</span>
                  </span>
                </span>
              </a>
            </div>
          </div>

          <p
            className="hero-badge"
            data-reveal
            data-appear
            style={{ '--d': '500ms', '--y': '24px' }}
          >
            <span className="hero-badge__dot" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="hero-badge__text">Built Beyond Boundaries.</span>
          </p>
        </div>
      </div>

      <div className="hero__media">
        {/* Horizontal Discipline Marquee */}
        <div
          className="hero-marquee"
          data-reveal="fade"
          data-appear
          style={{ '--d': '600ms' }}
          aria-hidden="true"
        >
          <div className="hero-marquee__track">
            <ul
              className="hero-marquee__list"
              role="list"
              style={{
                display: 'flex',
                alignItems: 'center',
                width: 'max-content',
                animationName: 'zlMarqueeLeft',
                animationDuration: '34s',
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationPlayState: paused ? 'paused' : 'running',
              }}
            >
              {marqueeRepeated.map((word, idx) => (
                <li key={`${word}-${idx}`} className="hero-marquee__item">
                  <span className="hero-marquee__word">{word}</span>
                  <svg
                    className="hero-marquee__mark"
                    aria-hidden="true"
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    fill="currentColor"
                  >
                    <use href="#zl-ic" />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Framed 4-column project showcase (2 columns on mobile) */}
        <div
          id="work-gallery"
          className="hero-gallery"
          data-hero-gallery
          role="group"
          aria-label="Selected projects"
        >
          <div className="hero-gallery__ui">
            <button
              className="motion-toggle hero-gallery__motion"
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              style={{ opacity: 1, transform: 'none' }}
            >
              <span className="motion-toggle__ic" aria-hidden="true">
                {paused ? (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                    <path d="M2 1.5l6.5 3.5L2 8.5V1.5z" />
                  </svg>
                ) : (
                  <>
                    <i />
                    <i />
                  </>
                )}
              </span>
              <span className="motion-toggle__label">
                {paused ? 'Resume motion' : 'Pause motion'}
              </span>
            </button>
          </div>

          {HERO_COLUMNS.map((col, colIdx) => {
            if (isMobile && colIdx >= 2) return null;
            const doubled = [...col.items, ...col.items];
            const baseDuration = Math.round(col.items.length * (105 / col.speed));
            const isHovered = hoveredCol === colIdx;
            return (
              <div
                key={colIdx}
                className={`hero-col hero-col--${colIdx + 1}`}
                onMouseEnter={() => setHoveredCol(colIdx)}
                onMouseLeave={() => setHoveredCol(null)}
              >
                <ul
                  className="hero-col__list"
                  role="list"
                  style={{
                    animationName: col.direction === 'down' ? 'zlScrollDown' : 'zlScrollUp',
                    animationDuration: `${isHovered && !paused ? Math.round(baseDuration * 2) : baseDuration}s`,
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                    animationPlayState: paused ? 'paused' : 'running',
                    willChange: 'transform',
                  }}
                >
                  {doubled.map((item, idx) => (
                    <li key={`${item.slug}-${idx}`} className="hero-col__item">
                      <a
                        className="hero-tile"
                        href={`#project-${item.slug}`}
                        data-cursor="View Project"
                        aria-label={`View project: ${item.title}`}
                        style={{ '--ar': item.ar }}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProject(item.slug);
                        }}
                      >
                        <span
                          className={`hero-tile__media${
                            item.isPhone ? ' hero-tile__media--phone' : ''
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            width={item.width}
                            height={item.height}
                            loading={idx < 3 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                          {item.video && !isMobile && (
                            <video
                              className="media-video"
                              src={item.video}
                              poster={item.image}
                              muted
                              playsInline
                              loop
                              autoPlay={!paused}
                              preload="metadata"
                              disablePictureInPicture
                              aria-hidden="true"
                              style={{ opacity: 1 }}
                            />
                          )}
                        </span>
                        <span className="hero-tile__tag">{item.title}</span>
                        {item.note && <span className="hero-tile__note">{item.note}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
