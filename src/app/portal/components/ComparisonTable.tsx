'use client';
import React, { useRef, useEffect } from 'react';
import { useTranslations } from '@/app/TranslationProvider';

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="8.5" stroke="#38BDF8" strokeOpacity="0.3" />
      <path d="M5.5 9L7.5 11L12.5 6.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M6 6L12 12M12 6L6 12" stroke="rgba(144,144,184,0.25)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PartialIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M5 9H13" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ComparisonTable() {
  const t = useTranslations('comparison');
  const sectionRef = useRef<HTMLDivElement>(null);
  const rows = t('rows') as unknown as any[];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05 }
    );

    const el = sectionRef?.current;
    if (el) {
      el?.querySelectorAll('.reveal-hidden')?.forEach((child) => observer?.observe(child));
    }

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="py-24 px-6 relative"
      style={{ background: 'linear-gradient(180deg, #0C0C18 0%, #0A0A0F 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal-hidden">
          <span
            className="font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block"
            style={{ color: '#9090B8' }}
          >
            {t('label')}
          </span>
          <h2
            className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase"
            style={{ color: '#F1F5F9' }}
          >
            {t('title')}
            <br />
            <span style={{ color: '#38BDF8' }} className="italic">
              {t('titleHighlight')}
            </span>
          </h2>
          <p className="mt-5 text-base font-light max-w-lg mx-auto" style={{ color: '#9090B8' }}>
            {t('subtitle')}
          </p>
        </div>

        {/* Table container */}
        <div
          className="rounded-2xl overflow-hidden reveal-hidden reveal-delay-1"
          style={{ border: '1px solid rgba(56,189,248,0.12)' }}
        >
          <div className="overflow-x-auto">
            <table className="compare-table w-full" style={{ borderCollapse: 'collapse' }}>
              {/* Header */}
              <thead>
                <tr>
                  <th
                    className="text-left px-6 py-5 font-mono text-[10px] tracking-[0.3em] uppercase"
                    style={{ color: '#94A3B8', background: '#0A0A0F', minWidth: '240px' }}
                  >
                    {t('problem')}
                  </th>
                  {/* Portal — glowing column */}
                  <th
                    className="portal-col-header px-6 py-5 text-center"
                    style={{ minWidth: '200px' }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className="font-mono text-[10px] tracking-[0.3em] uppercase"
                        style={{ color: '#38BDF8' }}
                      >
                        {t('nexus')}
                      </span>
                      <span
                        className="font-mono text-[9px] px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(14,165,233,0.3)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.3)' }}
                      >
                        {t('recommended')}
                      </span>
                    </div>
                  </th>
                  {['Bloomerang', 'Salesforce NPSP', 'Spreadsheets']?.map((comp) => (
                    <th
                      key={comp}
                      className="px-6 py-5 text-center font-mono text-[10px] tracking-[0.3em] uppercase"
                      style={{ color: 'rgba(56,189,248,0.5)', background: '#0A0A0F', minWidth: '160px' }}
                    >
                      {comp}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {rows?.map((row: any, i: number) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? 'compare-row-odd' : 'compare-row-even'}
                    style={{ borderTop: '1px solid rgba(56,189,248,0.05)' }}
                  >
                    {/* Pain point */}
                    <td className="px-6 py-5">
                      <p className="font-mono text-[11px] font-medium leading-relaxed" style={{ color: '#F1F5F9' }}>
                        {row?.painPoint}
                      </p>
                    </td>

                    {/* Portal solution */}
                    <td className="portal-col-cell px-6 py-5 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <CheckIcon />
                        <p className="font-mono text-[10px] font-medium leading-relaxed text-center" style={{ color: '#38BDF8' }}>
                          {row?.nexus}
                        </p>
                        <p className="font-mono text-[9px] text-center leading-relaxed" style={{ color: 'rgba(56,189,248,0.5)' }}>
                          {row?.nexusDetail}
                        </p>
                      </div>
                    </td>

                    {/* Bloomerang */}
                    <td className="px-6 py-5 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <PartialIcon />
                        <p className="font-mono text-[10px] leading-relaxed text-center" style={{ color: 'rgba(100,116,139,0.4)' }}>
                          {row?.bloomerang}
                        </p>
                      </div>
                    </td>

                    {/* Salesforce */}
                    <td className="px-6 py-5 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <PartialIcon />
                        <p className="font-mono text-[10px] leading-relaxed text-center" style={{ color: 'rgba(100,116,139,0.4)' }}>
                          {row?.salesforce}
                        </p>
                      </div>
                    </td>

                    {/* Spreadsheets */}
                    <td className="px-6 py-5 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <XIcon />
                        <p className="font-mono text-[10px] leading-relaxed text-center" style={{ color: 'rgba(100,116,139,0.25)' }}>
                          {row?.spreadsheets}
                        </p>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing callout below table */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 reveal-hidden reveal-delay-2">
          <div className="flex items-center gap-6">
            {[
              { label: t('bloomerang'), price: t('pricing.bloomerang') },
              { label: t('salesforce'), price: t('pricing.salesforce') },
              { label: t('spreadsheets'), price: t('pricing.spreadsheets') },
            ]?.map((item: any) => (
              <div key={item?.label} className="flex items-center gap-2">
                <span className="font-mono text-[10px]" style={{ color: 'rgba(100,116,139,0.35)' }}>
                  {item?.label}:
                </span>
                <span className="font-mono text-[10px] line-through" style={{ color: 'rgba(239,68,68,0.4)' }}>
                  {item?.price}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px]" style={{ color: '#94A3B8' }}>{t('nexus')}:</span>
            <span className="font-mono text-lg font-bold" style={{ color: '#38BDF8' }}>{t('pricing.nexus')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'rgba(16,185,129,0.7)' }}>{t('pricing.noCard')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}