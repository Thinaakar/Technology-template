'use client';
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroTabSwitcher from './components/HeroTabSwitcher';
import GraveyardSection from './components/GraveyardSection';
import ComparisonTable from './components/ComparisonTable';
import CtaSection from './components/CtaSection';
import StickyCta from './components/StickyCta';

export default function PortalPage() {
  // Scroll reveal observer for hero elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-hidden')?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <div style={{ backgroundColor: '#09090F', minHeight: '100vh' }}>
      <Header />
      <StickyCta />

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(108,43,217,0.12) 0%, #09090F 60%)' }}
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(183,148,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(183,148,246,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Ambient orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(108,43,217,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(183,148,246,0.05) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto">
          {/* Status bar */}
          <div className="flex justify-center mb-8 reveal-hidden">
            <div
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(30,30,46,0.8)',
                border: '1px solid rgba(183,148,246,0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: '#9090B8' }}>
                Portal v2.4 · Now available for nonprofits
              </span>
            </div>
          </div>

          {/* Main headline */}
          <div className="text-center mb-6 reveal-hidden">
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.88]"
              style={{ color: '#EAEAFC' }}
            >
              Mission Control
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #6C2BD9 0%, #B794F6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
                className="italic"
              >
                for Nonprofits.
              </span>
            </h1>
          </div>

          {/* Sub headline */}
          <p
            className="text-center text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12 reveal-hidden reveal-delay-1"
            style={{ color: '#9090B8' }}
          >
            Donors. Volunteers. Grants. One glass cockpit instead of seventeen scattered spreadsheets.
            Board-ready impact reports in under ninety seconds.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 reveal-hidden reveal-delay-2">
            <a
              href="#download"
              className="cta-btn-primary px-8 py-4 rounded-xl text-base font-bold inline-flex items-center gap-3"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 3V12M9 12L5.5 8.5M9 12L12.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 14.5H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Download Portal Free
            </a>
            <a
              href="#compare"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all duration-200"
              style={{
                background: 'rgba(30,30,46,0.6)',
                border: '1px solid rgba(183,148,246,0.15)',
                color: '#9090B8',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(183,148,246,0.35)';
                e.currentTarget.style.color = '#EAEAFC';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(183,148,246,0.15)';
                e.currentTarget.style.color = '#9090B8';
              }}
            >
              See the comparison
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* App window tab switcher */}
          <div className="reveal-hidden reveal-delay-3">
            <HeroTabSwitcher />
          </div>

          {/* Caption below app window */}
          <p
            className="text-center font-mono text-[10px] tracking-[0.3em] uppercase mt-6 reveal-hidden reveal-delay-4"
            style={{ color: 'rgba(144,144,184,0.4)' }}
          >
            Live data · Updated every 30 seconds · Click the tabs above to explore
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 reveal-hidden reveal-delay-4">
          <span className="font-mono text-[9px] tracking-[0.4em] uppercase" style={{ color: 'rgba(144,144,184,0.3)' }}>
            Scroll
          </span>
          <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(183,148,246,0.3), transparent)' }} />
        </div>
      </section>

      {/* ─── Spreadsheet Graveyard ─── */}
      <GraveyardSection />

      {/* ─── Comparison Table ─── */}
      <ComparisonTable />

      {/* ─── Final CTA ─── */}
      <CtaSection />

      <Footer />
    </div>
  );
}