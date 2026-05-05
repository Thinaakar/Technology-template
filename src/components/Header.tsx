'use client';
import React, { useState, useEffect } from 'react';
import { useTranslations } from '@/app/TranslationProvider';
import { useRouter, usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-dark/90 backdrop-blur-xl border-b border-accent/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={32}
            text={t('logo')}
            iconName="SignalIcon"
            className="text-accent-light"
          />
          <span
            className="font-mono text-xs font-medium tracking-[0.3em] uppercase"
            style={{ color: 'rgba(56, 189, 248, 0.5)' }}
          >
            {t('version')}
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-10">
          {[t('features'), t('compare'), t('pricing'), t('docs')].map((item) => (
            <a
              key={item}
              href={`#${item?.toLowerCase()}`}
              className="font-mono text-[11px] font-medium tracking-[0.25em] uppercase transition-colors duration-200"
              style={{ color: '#94A3B8' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#38BDF8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#download"
            className="cta-btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold hidden sm:inline-block"
          >
            {t('download')}
          </a>
        </div>
      </div>
    </header>
  );
}