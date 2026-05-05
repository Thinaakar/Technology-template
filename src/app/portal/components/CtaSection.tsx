'use client';
import React, { useState } from 'react';
import { useTranslations } from '@/app/TranslationProvider';

export default function CtaSection() {
  const t = useTranslations('cta');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="download"
      className="relative py-32 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A0A0F 0%, #0C0C18 100%)',
      }}
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Label */}
        <span
          className="font-mono text-[10px] tracking-[0.5em] uppercase mb-6 block"
          style={{ color: '#94A3B8' }}
        >
          {t('label')}
        </span>

        {/* Headline */}
        <h2
          className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8"
          style={{ color: '#F1F5F9' }}
        >
          {t('title')}
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            className="italic"
          >
            {t('titleHighlight')}
          </span>
        </h2>

        <p
          className="text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto"
          style={{ color: '#94A3B8' }}
        >
          {t('subtitle')}
        </p>

        {/* CTA group */}
        {!submitted ? (
          <div className="flex flex-col items-center gap-6">
            <a
              href="#"
              className="cta-btn-primary px-10 py-5 rounded-xl text-lg font-bold inline-flex items-center gap-3"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3V13M10 13L6 9M10 13L14 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 16H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {t('downloadBtn')}
            </a>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="flex-1 px-4 py-3 rounded-lg font-mono text-sm focus:outline-none transition-all"
                style={{
                  background: 'rgba(10,10,15,0.8)',
                  border: '1px solid rgba(56,189,248,0.2)',
                  color: '#F1F5F9',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(56,189,248,0.5)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(56,189,248,0.2)')}
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg font-mono text-sm font-bold transition-all duration-200"
                style={{
                  background: 'rgba(14,165,233,0.2)',
                  border: '1px solid rgba(56,189,248,0.3)',
                  color: '#38BDF8',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(14,165,233,0.35)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(14,165,233,0.2)')}
              >
                {t('demoBtn')}
              </button>
            </form>
            <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: 'rgba(100,116,139,0.4)' }}>
              {t('freeForever')}
            </p>
          </div>
        ) : (
          <div
            className="inline-flex flex-col items-center gap-3 px-10 py-8 rounded-2xl"
            style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10L8 14L16 6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-mono text-sm font-bold" style={{ color: '#10B981' }}>{t('success.title')} {email}</p>
            <p className="font-mono text-[10px]" style={{ color: '#94A3B8' }}>{t('success.subtitle')}</p>
          </div>
        )}

        {/* Trust signals */}
        <div
          className="flex flex-wrap justify-center gap-8 mt-16 pt-12"
          style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }}
        >
          {[
            { value: t('statValues.organizations'), label: t('stats.organizations') },
            { value: t('statValues.tracked'), label: t('stats.tracked') },
            { value: t('statValues.hours'), label: t('stats.hours') },
            { value: t('statValues.uptime'), label: t('stats.uptime') },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-mono text-2xl font-bold tabular-num" style={{ color: '#38BDF8' }}>
                {stat.value}
              </p>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase mt-1" style={{ color: '#94A3B8' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}