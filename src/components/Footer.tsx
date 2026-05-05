'use client';
import React from 'react';
import { useTranslations } from '@/app/TranslationProvider';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t py-8 px-6" style={{ borderColor: 'rgba(56,189,248,0.08)', backgroundColor: '#0A0A0F' }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo + links */}
        <div className="flex items-center gap-8">
          <AppLogo size={24} text={t('logo')} iconName="SignalIcon" className="text-accent-light" />
          {(t('links') as unknown as string[]).map((item: string) => (
            <a
              key={item}
              href="#"
              className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200"
              style={{ color: '#94A3B8' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F1F5F9')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: 'rgba(100,116,139,0.4)' }}>
          {t('copyright')}
        </p>
      </div>
    </footer>
  );
}