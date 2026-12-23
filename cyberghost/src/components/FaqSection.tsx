import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

interface FaqSectionProps {
  onOpenContact: (topic?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenContact }) => {
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      className="home-faq section"
      id="faq"
      aria-labelledby="faq-title"
      data-chapter="dark"
      data-tone="dark"
    >
      <div className="faq__panel">
        <div className="faq__aside">
          <header className="faq__head">
            <span className="pill-label pill-label--dark" data-reveal>
              <i aria-hidden="true" />
              <span>FAQs</span>
              <i aria-hidden="true" />
            </span>
            <h2 className="faq__title" id="faq-title" data-split>
              Have questions?
            </h2>
          </header>

          <div className="faq-card" data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
            <span className="faq-card__dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="faq-card__avatar">
              <img
                className="faq-card__mark"
                src="/assets/brand/logo-mark-3d-96.webp"
                srcSet="/assets/brand/logo-mark-3d-96.webp 96w, /assets/brand/logo-mark-3d-192.webp 192w"
                sizes="56px"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
              />
            </span>
            <div className="faq-card__copy">
              <h3 className="faq-card__title">
                Don't have everything figured out? That's okay.
              </h3>
              <p className="faq-card__text">
                You don't need a perfect brief. Tell us what you have in mind. We'll take it from
                there.
              </p>
            </div>
            <div className="faq-card__actions">
              <a
                className="faq-btn"
                href="mailto:contact@zyberlane.com"
                aria-label="Email us at contact@zyberlane.com"
              >
                <span className="faq-btn__blob" aria-hidden="true" />
                <span className="faq-btn__win" aria-hidden="true">
                  <span className="faq-btn__row faq-btn__row--main">
                    <span className="faq-btn__ic">
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <rect
                          x="2.5"
                          y="4.5"
                          width="15"
                          height="11"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="m3.5 6 6.5 5 6.5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>Email Us</span>
                  </span>
                  <span className="faq-btn__row faq-btn__row--alt">
                    <span className="faq-btn__ic">
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <rect
                          x="2.5"
                          y="4.5"
                          width="15"
                          height="11"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="m3.5 6 6.5 5 6.5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>Email Us</span>
                  </span>
                </span>
              </a>

              <a
                className="faq-btn faq-btn--pri"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenContact('Project question from FAQ');
                }}
              >
                <span className="faq-btn__blob" aria-hidden="true" />
                <span className="faq-btn__win" aria-hidden="true">
                  <span className="faq-btn__row faq-btn__row--main">
                    <span>Start a Project</span>
                    <span className="faq-btn__ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path
                          d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                  <span className="faq-btn__row faq-btn__row--alt">
                    <span>Start a Project</span>
                    <span className="faq-btn__ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path
                          d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="faq__list" data-faq>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="faq__cell"
                data-reveal
                style={{ '--y': '60px', '--d': `${Math.min(idx * 25, 220)}ms` } as React.CSSProperties}
              >
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} data-faq-item>
                  <h3 className="faq-item__h">
                    <button
                      className="faq-item__btn"
                      type="button"
                      id={`faq-q-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="faq-item__q">{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <span
                          className="faq-item__plus"
                          style={{
                            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                            transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">
                            <path
                              fill="currentColor"
                              d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"
                            />
                          </svg>
                        </span>
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-item__panel"
                    id={`faq-a-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-q-${item.id}`}
                    style={{
                      display: 'grid',
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                      transition:
                        'grid-template-rows 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
                    }}
                  >
                    <div className="faq-item__clip" style={{ overflow: 'hidden' }}>
                      <p className="faq-item__a">{item.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
