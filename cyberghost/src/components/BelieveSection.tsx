import React from 'react';
import { BELIEVE_TILES } from '../data/siteData';

interface BelieveSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const BelieveSection: React.FC<BelieveSectionProps> = ({ onNavigate }) => {
  return (
    <section
      className="bel section"
      id="believe"
      aria-labelledby="believe-title"
      data-chapter="dark"
      data-tone="dark"
    >
      <div className="container bel__in">
        <p className="bel__eyebrow" data-reveal style={{ '--y': '20px' } as React.CSSProperties}>
          <span className="bel__dot" aria-hidden="true" />
          What We Believe
        </p>

        <h2 className="bel__title" id="believe-title" data-split>
          <span className="bel__line">Creative by nature.</span>{' '}
          <span className="bel__line">Purposeful by design.</span>
        </h2>

        <ul className="bel__strip" role="list">
          {BELIEVE_TILES.map((tile, idx) => (
            <li
              key={tile.caption}
              className={`bel__fig ${tile.className}`}
              data-reveal
              style={{ '--d': `${idx * 90}ms` } as React.CSSProperties}
            >
              <figure>
                <div className="bel__media">
                  <img
                    className="bel__img"
                    src={tile.src}
                    alt={tile.alt}
                    width={tile.width}
                    height={tile.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="bel__cap">{tile.caption}</figcaption>
              </figure>
            </li>
          ))}
          <li
            className="bel__corner bel__corner--l"
            data-reveal="fade"
            style={{ '--d': '620ms' } as React.CSSProperties}
          >
            <p>
              <span>Digital experiences</span> <span>built around your business</span>
            </p>
          </li>
          <li
            className="bel__corner bel__corner--r"
            data-reveal="fade"
            style={{ '--d': '700ms' } as React.CSSProperties}
          >
            <p>
              <span>Build beyond</span> <span>the ordinary</span>
            </p>
          </li>
        </ul>

        <div className="bel__divider" data-reveal aria-hidden="true" />

        <div className="bel__grid">
          <p className="bel__index" data-reveal="fade" aria-hidden="true">
            <span className="bel__dot" />
            01
          </p>

          <div className="bel__statement" data-split data-bel-ink>
            <h3 className="bel__lead">A website should not make people think too hard.</h3>{' '}
            <p className="bel__cont">
              <span className="bel__nw">It should</span> be easy to understand,{' '}
              <i>easy to</i> explore and{' '}
              <span className="bel__nw">
                easy to <i>remember.</i>
              </span>
            </p>
          </div>

          <p className="bel__side" data-reveal style={{ '--d': '80ms', '--y': '24px' } as React.CSSProperties}>
            <span>ZYBERLANE</span> <span>Technology &amp; Innovation Company</span>{' '}
            <span>Philosophy</span>
          </p>

          <div
            className="bel__col bel__col--l"
            data-reveal
            style={{ '--d': '160ms', '--y': '32px' } as React.CSSProperties}
          >
            <p>
              Behind every beautiful experience, there should be a clear purpose.{' '}
              <strong>We make complex things feel simple.</strong>
            </p>
            <a
              className="bel__link"
              href="#agency"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('agency');
              }}
            >
              Read how we think
              <svg
                className="bel__arrow"
                viewBox="0 0 16 16"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div
            className="bel__col bel__col--r"
            data-reveal
            style={{ '--d': '260ms', '--y': '32px' } as React.CSSProperties}
          >
            <h3 className="bel__sub" id="believe-numbers">
              Zyberlane at a Glance
            </h3>
            <p>
              With over a year of experience, we have completed 33+ projects, including concept
              projects alongside client work. We offer direct, one-to-one collaboration and are
              available to work with people and businesses worldwide.
            </p>
          </div>

          <dl className="bel__stats">
            <div className="bel__stat" data-reveal style={{ '--d': '0ms', '--y': '24px' } as React.CSSProperties}>
              <dt>Projects Completed</dt>
              <dd>
                <span className="bel__num" data-count="33" data-suffix="+" aria-label="33 plus">
                  33+
                </span>
              </dd>
            </div>
            <div className="bel__stat" data-reveal style={{ '--d': '110ms', '--y': '24px' } as React.CSSProperties}>
              <dt>Of Experience</dt>
              <dd>
                <span className="bel__num" data-count="1" data-suffix="+ Year" aria-label="1 plus year">
                  1+ Year
                </span>
              </dd>
            </div>
            <div className="bel__stat" data-reveal style={{ '--d': '220ms', '--y': '24px' } as React.CSSProperties}>
              <dt>Direct Collaboration</dt>
              <dd>
                <span className="bel__num">1:1</span>
              </dd>
            </div>
            <div className="bel__stat" data-reveal style={{ '--d': '330ms', '--y': '24px' } as React.CSSProperties}>
              <dt>Available Worldwide</dt>
              <dd>
                <span className="bel__num">Global</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="bel__red" data-reveal aria-hidden="true" />
      </div>
    </section>
  );
};
