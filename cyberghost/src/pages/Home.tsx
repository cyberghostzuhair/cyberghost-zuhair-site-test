import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Camera, Cpu, Film, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BRAND_FAQS,
  BRAND_RELATIONSHIP_COPY,
  BRANDS,
  EQUIPMENT_ITEMS,
  PERSONAL_PROFILE,
  PORTFOLIO_ITEMS,
  SERVICE_CATEGORIES,
} from '../data/brand';
import { BrandMark } from '../components/BrandMark';
import { SocialShowcase } from '../components/SocialShowcase';

gsap.registerPlugin(ScrollTrigger);

const PILL_PHRASES = [
  'Digital Creator & Technologist.',
  'SkyGhost Zuhair · Drone Cinematography.',
  'DJI Mini 5 Pro · DaVinci Resolve.',
  'Web · AI · Cybersecurity · Visual Media.',
];

const MARQUEE_WORDS = [
  'Drone Photography',
  'Aerial Cinematography',
  'Video Editing',
  'DaVinci Resolve',
  'DJI Mini 5 Pro',
  'Weddings & Events',
  'Real Estate',
  'Promotions',
  'Web Development',
  'AI & Cybersecurity',
];

export const Home: React.FC<{ onToneChange: (t: 'dark' | 'light') => void }> = ({
  onToneChange,
}) => {
  const [pillIdx, setPillIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 800 : false
  );

  useEffect(() => {
    document.body.className = 'page-home';
    document.title = 'Cyberghost Zuhair | Digital Creator & SkyGhost Zuhair Drone Cinematography';
    document.documentElement.setAttribute('data-tone-state', 'dark');
    document.documentElement.setAttribute('data-canvas', 'dark');
    onToneChange('dark');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const triggers: ScrollTrigger[] = [];
    document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((sec) => {
      const tone = (sec.getAttribute('data-chapter') as 'dark' | 'light') || 'dark';
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => {
            document.documentElement.setAttribute('data-tone-state', tone);
            document.documentElement.setAttribute('data-canvas', tone);
            onToneChange(tone);
          },
          onEnterBack: () => {
            document.documentElement.setAttribute('data-tone-state', tone);
            document.documentElement.setAttribute('data-canvas', tone);
            onToneChange(tone);
          },
        })
      );
    });

    return () => triggers.forEach((t) => t.kill());
  }, [onToneChange]);

  useEffect(() => {
    const id = window.setInterval(() => setPillIdx((i) => (i + 1) % PILL_PHRASES.length), 2500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 800);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Build 4 balanced columns from our real portfolio items
  const cols = [0, 1, 2, 3].map((ci) => {
    const slice = PORTFOLIO_ITEMS.filter((_, idx) => idx % 4 === ci);
    return {
      direction: ci % 2 === 0 ? 'down' : 'up',
      duration: 28 + ci * 5,
      items: [...slice, ...slice],
    };
  });

  const marqueeRepeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <>
      {/* 1. HERO — Cyberghost Zuhair Personal Brand */}
      <section
        className="hero section"
        id="hero"
        data-chapter="dark"
        data-tone="dark"
        aria-labelledby="hero-title"
      >
        <div className="hero__inner">
          <div className="hero__lockup">
            <div className="hero-pill" aria-live="off">
              {PILL_PHRASES.map((phrase, idx) => (
                <span
                  key={phrase}
                  className={`hero-pill__row${idx === pillIdx ? ' is-active' : ''}`}
                >
                  <span className="hero-pill__av" style={{ display: 'grid', placeItems: 'center', background: '#111' }}>
                    <BrandMark size={18} />
                  </span>
                  <span className="hero-pill__bubble">{phrase}</span>
                </span>
              ))}
            </div>

            <h1 className="hero__title" id="hero-title">
              <span className="hero__kicker">{PERSONAL_PROFILE.heroKicker}</span>{' '}
              <span className="hero__headline">{PERSONAL_PROFILE.heroHeadline}</span>
            </h1>

            <div className="hero__copy">
              <p className="hero__lead">{PERSONAL_PROFILE.heroLead}</p>
              <p className="hero__body">{PERSONAL_PROFILE.heroBody}</p>
            </div>
          </div>

          <div className="hero__cta">
            <div className="hero__buttons">
              <Link className="btn btn--dark hero-cta hero-cta--start" to="/contact/">
                <span className="btn__lead" aria-hidden="true">
                  <BrandMark size={20} />
                  <span className="hero-cta__plus">+</span>
                  <span className="hero-cta__you">You</span>
                </span>
                <span className="btn__label">
                  <span className="roll" aria-hidden="true">
                    <span>Book or Collaborate</span>
                    <span>Book or Collaborate</span>
                  </span>
                </span>
              </Link>

              <Link className="btn btn--light hero-cta hero-cta--work" to="/portfolio/">
                <span className="btn__label">
                  <span className="roll" aria-hidden="true">
                    <span>Explore Portfolio</span>
                    <span>Explore Portfolio</span>
                  </span>
                </span>
              </Link>
            </div>

            <p className="hero-badge">
              <span className="hero-badge__dot" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="hero-badge__text">
                {PERSONAL_PROFILE.handle} · {BRANDS.skyghost.handle}
              </span>
            </p>
          </div>

          {/* Cinematic real personal portrait banner */}
          <div
            style={{
              marginTop: '44px',
              width: '100%',
              maxWidth: '1080px',
              marginInline: 'auto',
              borderRadius: '28px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.14)',
              position: 'relative',
              background: '#0b0b0b',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              alignItems: 'center',
            }}
          >
            <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative' }}>
              <img
                src={PERSONAL_PROFILE.heroPortrait}
                alt="Cyberghost Zuhair flying his DJI drone at golden sunset"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 35%',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.62) 100%)',
                }}
              />
            </div>
            <div style={{ padding: 'clamp(24px, 4vw, 44px)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <p className="cg-eyebrow">
                <span className="cg-dot" /> Behind the Controls
              </p>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                {PERSONAL_PROFILE.fullName}
              </h2>
              <p style={{ fontSize: '14.5px', lineHeight: 1.6, opacity: 0.78 }}>
                Founder of <strong>SkyGhost Zuhair</strong> — capturing golden-hour aerials on the{' '}
                <strong>DJI Mini 5 Pro</strong>, grading films in <strong>DaVinci Resolve</strong>,
                and building creative digital projects.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
                <Link to="/about/" className="cg-btn cg-btn--light">
                  About Me <ArrowUpRight size={15} />
                </Link>
                <Link to="/drone-services/" className="cg-btn cg-btn--outline">
                  SkyGhost Zuhair <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__media">
          {/* Discipline Marquee */}
          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee__track">
              <ul
                className="hero-marquee__list"
                role="list"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  width: 'max-content',
                  animationName: 'zlMarqueeLeft',
                  animationDuration: '36s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                  animationPlayState: paused ? 'paused' : 'running',
                }}
              >
                {marqueeRepeated.map((word, idx) => (
                  <li key={`${word}-${idx}`} className="hero-marquee__item">
                    <span className="hero-marquee__word">{word}</span>
                    <span className="cg-dot" style={{ width: '5px', height: '5px', marginInline: '12px' }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4-column scrolling portfolio gallery (2 cols on mobile) */}
          <div className="hero-gallery" role="group" aria-label="Featured portfolio showcase">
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

            {cols.map((col, colIdx) => {
              if (isMobile && colIdx >= 2) return null;
              return (
                <div key={colIdx} className={`hero-col hero-col--${colIdx + 1}`}>
                  <ul
                    className="hero-col__list"
                    role="list"
                    style={{
                      animationName: col.direction === 'down' ? 'zlScrollDown' : 'zlScrollUp',
                      animationDuration: `${col.duration}s`,
                      animationTimingFunction: 'linear',
                      animationIterationCount: 'infinite',
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                  >
                    {col.items.map((item, idx) => (
                      <li key={`${item.slug}-${idx}`} className="hero-col__item">
                        <Link
                          className="hero-tile"
                          to={`/portfolio/${item.slug}/`}
                          data-cursor="View Work"
                          style={{ '--ar': '16/10' }}
                        >
                          <span className="hero-tile__media">
                            <img
                              src={item.image}
                              alt={item.title}
                              width={640}
                              height={400}
                              loading={idx < 2 ? 'eager' : 'lazy'}
                            />
                          </span>
                          <span className="hero-tile__tag">{item.title}</span>
                          <span className="hero-tile__note">
                            {item.category} ·{' '}
                            {item.status === 'Real Project Asset'
                              ? 'Real Asset'
                              : item.status === 'Verified Instagram Post'
                              ? 'IG Linked'
                              : 'Showcase'}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. DUAL BRAND ELEVATED SHEET — Cyberghost Zuhair × SkyGhost Zuhair */}
      <section className="section" data-chapter="dark" data-tone="dark" style={{ paddingBlock: 'clamp(40px, 5vw, 72px)', background: '#000' }}>
        <div className="container">
          <div className="cg-sheet">
            <div style={{ maxWidth: '820px', marginBottom: '44px' }}>
              <p className="cg-eyebrow">
                <span className="cg-dot" /> {BRAND_RELATIONSHIP_COPY.eyebrow}
              </p>
              <h2 className="cg-h2" style={{ marginTop: '14px' }}>
                {BRAND_RELATIONSHIP_COPY.title}
              </h2>
              <p className="cg-lead" style={{ marginTop: '16px' }}>
                {BRAND_RELATIONSHIP_COPY.lead}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '20px',
              }}
            >
              {[BRANDS.cyberghost, BRANDS.skyghost].map((brand) => (
                <div
                  key={brand.id}
                  style={{
                    padding: '32px',
                    borderRadius: '28px',
                    background: '#111111',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.06)',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        color: brand.accent,
                      }}
                    >
                      {brand.shortName} · {brand.handle}
                    </div>
                    <h3 style={{ fontSize: '30px', fontWeight: 600, letterSpacing: '-0.03em', marginTop: '16px' }}>
                      {brand.name}
                    </h3>
                    <p style={{ fontSize: '13.5px', opacity: 0.62, marginTop: '4px' }}>{brand.role}</p>
                    <p style={{ fontSize: '15px', lineHeight: 1.6, opacity: 0.82, marginTop: '14px' }}>
                      {brand.summary}
                    </p>
                    <ul role="list" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {brand.focusAreas.map((f) => (
                        <li key={f} style={{ fontSize: '14px', opacity: 0.78, display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: brand.accent }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <Link to={brand.route} className="cg-btn cg-btn--light">
                      Explore {brand.name} <ArrowUpRight size={15} />
                    </Link>
                    <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="cg-btn cg-btn--outline">
                      Instagram <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIGHT CHAPTER — Services Overview */}
      <section
        id="services"
        className="section"
        data-chapter="light"
        data-tone="light"
        style={{ background: '#ffffff', color: '#0b0b0b', paddingBlock: 'clamp(72px, 8vw, 128px)' }}
      >
        <div className="container">
          <div style={{ maxWidth: '760px', marginBottom: '48px' }}>
            <p className="cg-eyebrow" style={{ color: '#0b0b0b' }}>
              <span className="cg-dot" /> What I Create
            </p>
            <h2 className="cg-h2" style={{ marginTop: '14px' }}>
              Four focused service disciplines.
            </h2>
            <p className="cg-lead" style={{ marginTop: '14px', color: 'rgba(11,11,11,0.72)' }}>
              From aerial drone cinematography under SkyGhost Zuhair to DaVinci Resolve editing,
              creative promotions and modern digital projects.
            </p>
          </div>

          <div className="cg-services-2x2">
            {SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                data-cursor="Explore"
                className="cg-card--light"
                style={{
                  textDecoration: 'none',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', background: '#0b0b0b' }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: cat.image.includes('poster') ? 'contain' : 'cover',
                      transition: 'transform 0.55s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  />
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: '#970102' }}>
                    {cat.number} · {cat.brand === 'skyghost' ? 'SKYGHOST ZUHAIR' : cat.brand === 'cyberghost' ? 'CYBERGHOST ZUHAIR' : 'BOTH BRANDS'}
                  </span>
                  <h3 style={{ fontSize: '26px', fontWeight: 600, letterSpacing: '-0.03em' }}>
                    {cat.title}
                  </h3>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.55, opacity: 0.76 }}>{cat.summary}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '10px' }}>
                    {cat.offerings.slice(0, 3).map((off) => (
                      <span key={off} className="cg-chip cg-chip--light">
                        {off}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link to="/services/" className="cg-btn cg-btn--dark">
              View All Services <ArrowUpRight size={15} />
            </Link>
            <Link to="/pricing/" className="cg-btn cg-btn--outline-dark">
              Explore Pricing Packages <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DARK CHAPTER — Equipment & Workflow Highlight */}
      <section
        className="section"
        data-chapter="dark"
        data-tone="dark"
        style={{ background: '#000', color: '#f4f4f2', paddingBlock: 'clamp(72px, 8vw, 120px)' }}
      >
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '40px' }}>
            <div>
              <p className="cg-eyebrow">
                <span className="cg-dot" /> Confirmed Core Workflow
              </p>
              <h2 className="cg-h2" style={{ marginTop: '12px' }}>
                Tools built for crisp storytelling.
              </h2>
            </div>
            <Link to="/equipment-workflow/" className="cg-btn cg-btn--outline">
              Full Equipment &amp; Workflow <ArrowUpRight size={15} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
            }}
          >
            {EQUIPMENT_ITEMS.slice(0, 3).map((eq, i) => {
              const Icon = i === 0 ? Camera : i === 1 ? Film : Cpu;
              return (
                <div key={eq.id} className="cg-card" style={{ padding: '28px' }}>
                  <Icon size={24} color="#FB2629" />
                  <p style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.56, marginTop: '18px' }}>
                    {eq.category}
                  </p>
                  <h3 style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.03em', marginTop: '6px' }}>
                    {eq.name}
                  </h3>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.55, opacity: 0.76, marginTop: '10px' }}>
                    {eq.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Curated Real Instagram Posts Showcase */}
      <SocialShowcase />

      {/* 6. FAQs */}
      <section
        id="faq"
        className="home-faq section"
        data-chapter="dark"
        data-tone="dark"
        style={{ background: '#000', paddingBlock: 'clamp(56px, 6vw, 96px)' }}
      >
        <div className="faq__panel">
          <div className="faq__aside">
            <header className="faq__head">
              <span className="pill-label pill-label--dark">
                <i aria-hidden="true" />
                <span>FAQs</span>
                <i aria-hidden="true" />
              </span>
              <h2 className="faq__title">Quick answers.</h2>
            </header>
            <div className="faq-card">
              <Sparkles size={22} color="#FB2629" />
              <div className="faq-card__copy">
                <h3 className="faq-card__title">Need a custom quote?</h3>
                <p className="faq-card__text">
                  Send your date, location or editing brief — or message directly on Instagram.
                </p>
              </div>
              <div className="faq-card__actions">
                <Link to="/contact/" className="cg-btn cg-btn--light" style={{ width: '100%' }}>
                  Open Contact Form <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="faq__list">
            {BRAND_FAQS.map((item) => {
              const isOpen = openFaq.includes(item.id);
              return (
                <div key={item.id} className="faq__cell">
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`}>
                    <h3 className="faq-item__h">
                      <button
                        className="faq-item__btn"
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaq((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((x) => x !== item.id)
                              : [...prev, item.id]
                          )
                        }
                      >
                        <span className="faq-item__q">{item.question}</span>
                        <span className="faq-item__icon" aria-hidden="true">
                          <span
                            className="faq-item__plus"
                            style={{
                              transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                              transition: 'transform 0.32s cubic-bezier(0.22,1,0.36,1)',
                            }}
                          >
                            <svg viewBox="0 0 256 256">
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
                      style={{
                        display: 'grid',
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                        opacity: isOpen ? 1 : 0,
                        transition: 'grid-template-rows 0.38s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease',
                      }}
                    >
                      <div style={{ overflow: 'hidden' }}>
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
    </>
  );
};
