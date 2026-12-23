import React from 'react';

interface FounderSectionProps {
  onOpenContact: (topic?: string) => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      className="fdt section"
      id="founder-teaser"
      aria-labelledby="fdt-name"
      data-chapter="light"
      data-tone="light"
    >
      <div className="container">
        <div className="fdt__grid">
          <div className="fdt__id">
            <p className="fdr-bar" data-reveal="fade">
              <span className="fdr-bar__a">The person behind</span>{' '}
              <span className="fdr-bar__b">ZYBERLANE</span>
            </p>

            <h2 className="fdr-name fdr-name--plate" id="fdt-name" data-fdr-fit data-fdr-in>
              <span className="sr-only">Dilux — Founder of Zyberlane</span>
              <span className="fdr-name__l1" data-fit aria-hidden="true">
                {['D', 'i', 'l', 'u', 'x'].map((ch, idx) => (
                  <span key={ch} className="fdr-l" style={{ '--i': idx } as React.CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            </h2>

            <p className="fdr-roles fdr-roles--inline" data-reveal style={{ '--d': '200ms' } as React.CSSProperties}>
              <span className="fdr-nw">
                <span className="fdr-role">Founder</span> <span className="fdr-roles__sep">·</span>
              </span>{' '}
              <span className="fdr-nw">
                <span className="fdr-role">Project direction</span>{' '}
                <span className="fdr-roles__sep">·</span>
              </span>{' '}
              <span className="fdr-role">Development</span>
            </p>

            <svg
              className="fdr-strip fdr-strip--teaser"
              viewBox="0 0 360 48"
              aria-hidden="true"
              focusable="false"
              data-fdr-strip
              data-play
              data-fdr-in
            >
              <path className="fdr-strip__plan" d="M28 26C52 4 88 4 112 26" />
              <path className="fdr-strip__plan" d="M140 26H152V20H166V14H180V8H194V26H224" />
              <path
                className="fdr-strip__plan"
                d="M252 26H266L274 18H290L298 26H306C316 26 318 12 330 20"
              />
              <path
                className="fdr-strip__fly fdr-strip__fly--1"
                pathLength={1}
                d="M28 26C52 4 88 4 112 26"
              />
              <path
                className="fdr-strip__fly fdr-strip__fly--2"
                pathLength={1}
                d="M140 26H152V20H166V14H180V8H194V26H224"
              />
              <path
                className="fdr-strip__fly fdr-strip__fly--3"
                pathLength={1}
                d="M252 26H266L274 18H290L298 26H306C316 26 318 12 330 20"
              />
              <g className="fdr-strip__x3">
                <circle cx="274" cy="18" r="1.8" />
                <circle cx="298" cy="26" r="1.8" />
                <path className="fdr-strip__tan" d="M318 12 330 20" />
                <rect x="316.5" y="10.5" width="3" height="3" />
                <rect x="328.5" y="18.5" width="3" height="3" />
              </g>
              <circle className="fdr-strip__ring" cx="344" cy="26" r="9" />
              <path className="fdr-strip__sh fdr-strip__sh--1" d="M5.72 24.57 L22.28 15 L5.72 37Z" />
              <path className="fdr-strip__sh fdr-strip__sh--2" d="M121.33 15 L130.67 20.4 L130.67 37Z" />
              <path
                className="fdr-strip__sh fdr-strip__sh--3"
                d="M227 22.15 L249 24.85 L240.33 29.85Z"
              />
              <path
                className="fdr-strip__sh fdr-strip__sh--4 fdr-strip__sh--c"
                d="M344 14.74 L357 37.26 L331 37.26Z"
              />
            </svg>
          </div>

          <div className="fdt__say">
            <figure
              className="fdr-q fdr-q--t"
              data-fdr-q
              data-reveal
              style={{ '--y': '32px' } as React.CSSProperties}
            >
              <blockquote className="fdr-q__b">
                <p className="fdr-q__t">
                  Clear goals. Practical scope. Human review.
                  <span className="fdr-q__o">
                    <svg
                      className="fdr-q__m"
                      viewBox="0 0 42 32"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M0.5 22C0.5 12.5 6 5 16 1.5L17.5 4C11.5 7 9 10.5 9 13.5A8.5 8.5 0 1 1 0.5 22ZM24.5 22C24.5 12.5 30 5 40 1.5L41.5 4C35.5 7 33 10.5 33 13.5A8.5 8.5 0 1 1 24.5 22Z" />
                    </svg>
                  </span>
                </p>
              </blockquote>
            </figure>

            <p className="fdt__more" data-reveal style={{ '--d': '240ms' } as React.CSSProperties}>
              <a
                className="who-link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenContact('Talk to Dilux (Founder)');
                }}
              >
                <span className="who-link__t">Meet the </span>
                <span className="who-nw">
                  <span className="who-link__t">founder</span>
                  <svg
                    className="who-arr"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>
                </span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
