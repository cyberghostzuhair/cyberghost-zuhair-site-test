import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface PagePayload {
  key?: string;
  slug?: string;
  bodyClass: string;
  title: string;
  html: string;
}

const PAGE_CACHE = new Map<string, PagePayload>();

interface OriginalPageViewProps {
  pageKey: string;
  fallbackBodyClass?: string;
  defaultTone?: 'dark' | 'light';
  onToneChange: (tone: 'dark' | 'light') => void;
}

export const OriginalPageView: React.FC<OriginalPageViewProps> = ({
  pageKey,
  fallbackBodyClass = 'page-sub',
  defaultTone = 'dark',
  onToneChange,
}) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<PagePayload | null>(() => PAGE_CACHE.get(pageKey) || null);
  const [error, setError] = useState<string | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    const cached = PAGE_CACHE.get(pageKey);
    if (cached) {
      setData(cached);
      return;
    }
    setData(null);
    fetch(`/data/pages/${pageKey}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PagePayload>;
      })
      .then((payload) => {
        PAGE_CACHE.set(pageKey, payload);
        if (active) setData(payload);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, [pageKey]);

  // Apply body class, document title, default tone, reveal animations, and interactive handlers
  useEffect(() => {
    if (!data) return;
    document.body.className = data.bodyClass || fallbackBodyClass;
    document.title = data.title || 'Zyberlane';

    const html = document.documentElement;
    html.setAttribute('data-tone-state', defaultTone);
    html.setAttribute('data-canvas', defaultTone);
    onToneChange(defaultTone);

    const root = containerRef.current;
    if (!root) return;

    // 0. Mirror every [data-chapter] to [data-tone] so dark/light theme tokens ALWAYS apply cleanly!
    root.querySelectorAll<HTMLElement>('[data-chapter]').forEach((sec) => {
      const ch = sec.getAttribute('data-chapter');
      if (ch === 'dark' || ch === 'light') {
        sec.setAttribute('data-tone', ch);
      }
    });
    // Also force eager image loading on visible grids so /work/ & project galleries never wait blank
    root.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
      img.loading = 'eager';
    });

    // 1. Intercept internal links to navigate cleanly via React Router
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (!href) return;
        if (
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('javascript:')
        ) {
          return;
        }
        if (href.startsWith('#')) {
          e.preventDefault();
          const id = href.slice(1);
          const el = document.getElementById(id);
          if (el) {
            const lenis = (window as unknown as Record<string, { scrollTo: (t: HTMLElement | number, o?: object) => void }>).__zlLenis;
            if (lenis) lenis.scrollTo(el, { offset: -72, duration: 0.9 });
            else el.scrollIntoView({ behavior: 'smooth' });
          }
          return;
        }
        if (href.startsWith('/')) {
          e.preventDefault();
          navigate(href);
          return;
        }
      }

      // 2. Click-to-zoom lightbox for project gallery images
      const zoomImg = target?.closest<HTMLImageElement>(
        '.pj-zoom img, .pj-shot img, .pj-gal img, .pj-media img, .wk-card__img img'
      );
      if (zoomImg && !anchor) {
        setLightboxSrc({ src: zoomImg.currentSrc || zoomImg.src, alt: zoomImg.alt || '' });
      }
    };

    // 3. Wire live contact form submission if present (.ct-form)
    const handleSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!form || !form.matches('form')) return;
      e.preventDefault();
      const statusEl =
        form.querySelector<HTMLElement>('.ct-status, [role="status"], [data-status]') ||
        (() => {
          const d = document.createElement('p');
          d.className = 'ct-status';
          d.setAttribute('role', 'status');
          d.style.cssText =
            'margin-top:14px;padding:12px 16px;border-radius:12px;font-size:14px;line-height:1.5;';
          form.appendChild(d);
          return d;
        })();

      const nameInput = form.querySelector<HTMLInputElement>('input#ct-name, input[name="name"][type="text"]');
      const emailInput = form.querySelector<HTMLInputElement>('input[type="email"]');
      const msgInput = form.querySelector<HTMLTextAreaElement>('textarea');
      if (emailInput && !emailInput.value.includes('@')) {
        statusEl.style.background = 'rgba(251,38,41,0.12)';
        statusEl.style.color = '#ff5c5e';
        statusEl.style.border = '1px solid rgba(251,38,41,0.32)';
        statusEl.textContent = 'Please enter a valid email address so we can reply.';
        statusEl.style.display = 'block';
        return;
      }
      if (msgInput && !msgInput.value.trim()) {
        statusEl.style.background = 'rgba(251,38,41,0.12)';
        statusEl.style.color = '#ff5c5e';
        statusEl.style.border = '1px solid rgba(251,38,41,0.32)';
        statusEl.textContent = 'Please tell us a little about your project or idea.';
        statusEl.style.display = 'block';
        return;
      }
      const who = nameInput?.value?.trim() || 'there';
      statusEl.style.background = 'rgba(16,185,129,0.14)';
      statusEl.style.color = '#34d399';
      statusEl.style.border = '1px solid rgba(16,185,129,0.35)';
      statusEl.innerHTML = `Thanks, ${who}! Your brief has been captured in this preview. To reach Zyberlane directly, email <a href="mailto:contact@zyberlane.com" style="text-decoration:underline;color:#fff">contact@zyberlane.com</a>.`;
      statusEl.style.display = 'block';
      form.reset();
    };

    root.addEventListener('click', handleClick);
    root.addEventListener('submit', handleSubmit);

    // 4. Mark immediate hero/above-fold elements visible + observe all reveals
    root.querySelectorAll('[data-appear]').forEach((el, i) => {
      window.setTimeout(() => el.classList.add('is-in'), 60 + i * 50);
    });

    const revealSelector =
      '[data-reveal], [data-split], [data-agc-in], [data-fdr-in], [data-fdr-strip], [data-ap-in], .reveal-image, [data-who-in], [data-wk-in]';
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    root.querySelectorAll(revealSelector).forEach((el) => io.observe(el));

    // Also safely reveal anything already inside viewport after a beat
    const safeReveal = window.setTimeout(() => {
      root.querySelectorAll(revealSelector).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15) el.classList.add('is-in');
      });
    }, 280);

    // 5. Ensure tone switches cleanly at [data-chapter] sections on subpages
    const triggers: ScrollTrigger[] = [];
    root.querySelectorAll<HTMLElement>('[data-chapter]').forEach((sec) => {
      const tone = (sec.getAttribute('data-chapter') as 'dark' | 'light') || defaultTone;
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => {
            html.setAttribute('data-tone-state', tone);
            html.setAttribute('data-canvas', tone);
            onToneChange(tone);
          },
          onEnterBack: () => {
            html.setAttribute('data-tone-state', tone);
            html.setAttribute('data-canvas', tone);
            onToneChange(tone);
          },
        })
      );
    });

    // 6. Animate numeric counters inside subpages
    root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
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
              duration: 1.1,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = `${Math.round(counter.val)}${suffix}`;
              },
            });
          },
        })
      );
    });

    // 7. Autoplay videos gently when in view
    root.querySelectorAll<HTMLVideoElement>('video[src]').forEach((vid) => {
      vid.muted = true;
      vid.playsInline = true;
      vid.play().catch(() => {});
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(safeReveal);
      window.clearTimeout(refreshId);
      root.removeEventListener('click', handleClick);
      root.removeEventListener('submit', handleSubmit);
      io.disconnect();
      triggers.forEach((t) => t.kill());
    };
  }, [data, defaultTone, fallbackBodyClass, navigate, onToneChange]);

  // Escape key closes lightbox
  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxSrc]);

  if (error) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'grid',
          placeItems: 'center',
          padding: '120px 24px 60px',
          textAlign: 'center',
        }}
      >
        <div>
          <h1 style={{ fontSize: '36px', fontWeight: 600, marginBottom: '12px' }}>
            Page could not be loaded
          </h1>
          <p style={{ opacity: 0.65, marginBottom: '20px' }}>{error}</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              padding: '12px 24px',
              borderRadius: '14px',
              background: '#f4f4f2',
              color: '#0b0b0b',
              fontWeight: 500,
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        style={{
          minHeight: '85vh',
          display: 'grid',
          placeItems: 'center',
          paddingTop: '80px',
        }}
        aria-busy="true"
      >
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.18)',
            borderTopColor: '#FB2629',
            animation: 'zlRingSpin 0.8s linear infinite',
          }}
        />
      </div>
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className="zl-original-page"
        data-tone={defaultTone}
        dangerouslySetInnerHTML={{ __html: data.html }}
      />

      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setLightboxSrc(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 180,
            background: 'rgba(0,0,0,0.92)',
            backdropFilter: 'blur(14px)',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxSrc(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '44px',
              height: '44px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.12)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={20} />
          </button>
          <img
            src={lightboxSrc.src}
            alt={lightboxSrc.alt}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '94vw',
              maxHeight: '88vh',
              borderRadius: '14px',
              objectFit: 'contain',
            }}
          />
        </div>
      )}
    </>
  );
};
