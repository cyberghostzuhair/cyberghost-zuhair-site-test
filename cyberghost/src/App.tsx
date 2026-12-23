import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { CursorPill } from './components/CursorPill';
import { AskAssistant } from './components/AskAssistant';
import { PrivacyBanner } from './components/PrivacyBanner';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { DroneServices } from './pages/DroneServices';
import { VideoEditing } from './pages/VideoEditing';
import { Promotions } from './pages/Promotions';
import { Portfolio } from './pages/Portfolio';
import { PortfolioDetail } from './pages/PortfolioDetail';
import { Pricing } from './pages/Pricing';
import { EquipmentWorkflow } from './pages/EquipmentWorkflow';
import { Contact } from './pages/Contact';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const location = useLocation();
  const [currentTone, setCurrentTone] = useState<'dark' | 'light'>('dark');
  const [menuOpen, setMenuOpen] = useState(false);

  // Global Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('is-ready');
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as Record<string, unknown>).__zlLenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as Record<string, unknown>).__zlLenis;
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(id);
  }, [location.pathname]);

  const handleToneChange = useCallback((tone: 'dark' | 'light') => {
    setCurrentTone(tone);
  }, []);

  const isContactPage = location.pathname.startsWith('/contact');

  return (
    <>
      <Navbar
        currentTone={currentTone}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main id="main" tabIndex={-1}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home onToneChange={handleToneChange} />} />
            <Route path="/about" element={<About onToneChange={handleToneChange} />} />
            <Route path="/about/" element={<About onToneChange={handleToneChange} />} />
            <Route path="/services" element={<Services onToneChange={handleToneChange} />} />
            <Route path="/services/" element={<Services onToneChange={handleToneChange} />} />
            <Route path="/drone-services" element={<DroneServices onToneChange={handleToneChange} />} />
            <Route path="/drone-services/" element={<DroneServices onToneChange={handleToneChange} />} />
            <Route path="/video-editing" element={<VideoEditing onToneChange={handleToneChange} />} />
            <Route path="/video-editing/" element={<VideoEditing onToneChange={handleToneChange} />} />
            <Route path="/promotions" element={<Promotions onToneChange={handleToneChange} />} />
            <Route path="/promotions/" element={<Promotions onToneChange={handleToneChange} />} />
            <Route path="/portfolio" element={<Portfolio onToneChange={handleToneChange} />} />
            <Route path="/portfolio/" element={<Portfolio onToneChange={handleToneChange} />} />
            <Route path="/portfolio/:slug" element={<PortfolioDetail onToneChange={handleToneChange} />} />
            <Route path="/portfolio/:slug/" element={<PortfolioDetail onToneChange={handleToneChange} />} />
            <Route path="/pricing" element={<Pricing onToneChange={handleToneChange} />} />
            <Route path="/pricing/" element={<Pricing onToneChange={handleToneChange} />} />
            <Route path="/equipment-workflow" element={<EquipmentWorkflow onToneChange={handleToneChange} />} />
            <Route path="/equipment-workflow/" element={<EquipmentWorkflow onToneChange={handleToneChange} />} />
            <Route path="/contact" element={<Contact onToneChange={handleToneChange} />} />
            <Route path="/contact/" element={<Contact onToneChange={handleToneChange} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer hideCta={isContactPage} />

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <CursorPill />
      <AskAssistant />
      <PrivacyBanner />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
