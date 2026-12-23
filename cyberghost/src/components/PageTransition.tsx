import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const [phase, setPhase] = useState<'idle' | 'entering'>('idle');

  useEffect(() => {
    setPhase('entering');
    const raf = requestAnimationFrame(() => {
      const lenis = (window as unknown as Record<string, { scrollTo: (t: HTMLElement | number, o?: object) => void }>).__zlLenis;
      if (hash) {
        const id = hash.slice(1);
        window.setTimeout(() => {
          const target = document.getElementById(id);
          if (target) {
            if (lenis) lenis.scrollTo(target, { offset: -72, duration: 0.7 });
            else target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 120);
      } else {
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
      const timer = window.setTimeout(() => setPhase('idle'), 320);
      return () => window.clearTimeout(timer);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return (
    <div
      style={{
        opacity: phase === 'entering' ? 0.92 : 1,
        transition: 'opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </div>
  );
};
