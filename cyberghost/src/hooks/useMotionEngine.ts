import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MotionEngineOptions {
  onSectionChange: (sectionId: string) => void;
  onToneChange: (tone: 'dark' | 'light') => void;
}

export function useMotionEngine({ onSectionChange, onToneChange }: MotionEngineOptions) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const html = document.documentElement;
    html.classList.add('is-ready');

    // Immediate hero appearance
    const appearEls = Array.from(document.querySelectorAll<HTMLElement>('[data-appear]'));
    appearEls.forEach((el, idx) => {
      window.setTimeout(() => {
        el.classList.add('is-in');
      }, 80 + idx * 60);
    });

    if (prefersReduced) {
      document.querySelectorAll('[data-reveal], [data-split], [data-agc-in], [data-fdr-in], [data-idea], [data-idea-title], [data-idea-diagram], [data-idea-copy]').forEach((el) => {
        el.classList.add('is-in');
      });
      return;
    }

    // Dark / Light chapter tone switching via ScrollTrigger (Lenis is managed globally in AppShell)
    const chapterSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-chapter]')
    );
    const triggers: ScrollTrigger[] = [];

    const setTone = (tone: 'dark' | 'light') => {
      html.setAttribute('data-tone-state', tone);
      html.setAttribute('data-canvas', tone);
      onToneChange(tone);
    };

    chapterSections.forEach((section) => {
      const tone = (section.getAttribute('data-chapter') as 'dark' | 'light') || 'dark';
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setTone(tone),
          onEnterBack: () => setTone(tone),
        })
      );
    });

    // Track active section for navbar pill
    const trackedIds = ['hero', 'services', 'believe', 'founder-teaser', 'agency', 'faq'];
    trackedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => onSectionChange(id),
          onEnterBack: () => onSectionChange(id),
        })
      );
    });

    // 3. Staggered reveals via IntersectionObserver (fast & crisp)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document
      .querySelectorAll(
        '[data-reveal], [data-split], [data-agc-in], [data-fdr-in], [data-fdr-strip], [data-idea-title], [data-idea-diagram], [data-idea-copy], [data-idea]'
      )
      .forEach((el) => io.observe(el));

    // 4. GSAP ScrollTrigger — Idea laptop subtle rise & scale
    const ideaDevice = document.querySelector<HTMLElement>('.idea__device');
    if (ideaDevice) {
      gsap.fromTo(
        ideaDevice,
        { y: 42, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#idea',
            start: 'top 25%',
            end: 'bottom 85%',
            scrub: 0.8,
          },
        }
      );
    }

    // 5. GSAP ScrollTrigger — Believe statement ink illumination
    const belStmt = document.querySelector<HTMLElement>('[data-bel-ink]');
    if (belStmt) {
      gsap.fromTo(
        belStmt,
        { '--p': 0 } as gsap.TweenVars,
        {
          '--p': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: belStmt,
            start: 'top 86%',
            end: 'center 48%',
            scrub: 0.5,
          },
        } as gsap.TweenVars
      );
    }

    // 6. GSAP animated counters for Believe stats (33+, 1+ Year)
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const target = Number(el.getAttribute('data-count') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const counter = { val: 0 };
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: target,
              duration: 1.25,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = `${Math.round(counter.val)}${suffix}`;
              },
            });
          },
        })
      );
    });

    // 7. GSAP ScrollTrigger — Agency astronaut layered parallax drift
    const agcStage = document.querySelector<HTMLElement>('[data-agc-fig]');
    if (agcStage) {
      const body = agcStage.querySelector<HTMLElement>('.agc-fig__body');
      const splash = agcStage.querySelector<HTMLElement>('.agc-fig__splash');
      const shadow = agcStage.querySelector<HTMLElement>('.agc-fig__shadow');
      if (body) {
        gsap.fromTo(
          body,
          { y: -18 },
          {
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: agcStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
      if (splash) {
        gsap.fromTo(
          splash,
          { y: 14, scale: 0.98 },
          {
            y: -14,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: agcStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
      if (shadow) {
        gsap.fromTo(
          shadow,
          { scaleX: 0.94, opacity: 0.7 },
          {
            scaleX: 1.05,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: agcStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
    }

    // 8. Agency leader lines & callout points reveal
    const agcPts = document.querySelectorAll<HTMLElement>('[data-agc-pt]');
    const agcLns = document.querySelectorAll<HTMLElement>('[data-agc-ln]');
    const ptObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = e.target.getAttribute('data-agc-pt');
            e.target.classList.add('is-in');
            const ln = document.querySelector(`[data-agc-ln="${idx}"]`);
            ln?.classList.add('is-in');
            ptObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    agcPts.forEach((pt) => ptObserver.observe(pt));
    agcLns.forEach((ln) => {
      // ensure fallback visibility if already in view
      io.observe(ln);
    });

    // 9. Agency meeting photo subtle float
    const agcScene = document.querySelector<HTMLElement>('[data-agc-scene]');
    if (agcScene) {
      const img = agcScene.querySelector<HTMLElement>('.agc-scene__img');
      if (img) {
        gsap.fromTo(
          img,
          { y: 20 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: agcScene,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }

    // Trigger refresh once images settle
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refreshId);
      io.disconnect();
      ptObserver.disconnect();
      triggers.forEach((t) => t.kill());
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [onSectionChange, onToneChange]);
}
