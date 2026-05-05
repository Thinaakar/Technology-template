'use client';
import React, { useState, useEffect } from 'react';
import { useTranslations } from '@/app/TranslationProvider';

type Tab = 'donors' | 'volunteers' | 'grants';

/* ─── Donors Screen ─── */
function DonorsScreen() {
  const t = useTranslations('donors');
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setFilled(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  const donors = [
    { name: 'Margaret Chen', amount: '$12,500', date: '02/26', status: 'recurring', trend: '+' },
    { name: 'James Okafor', amount: '$5,000', date: '02/25', status: 'new', trend: '+' },
    { name: 'Sofia Reyes', amount: '$2,200', date: '02/24', status: 'lapsed', trend: '↑' },
    { name: 'David Kim', amount: '$8,750', date: '02/23', status: 'recurring', trend: '+' },
  ];

  return (
    <div className="p-5 space-y-5">
      {/* Campaign thermometer */}
      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: '#94A3B8' }}>
            {t('campaign')}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-xl font-bold tabular-num" style={{ color: '#38BDF8' }}>
              {t('goal').split(' / ')[0]}
            </span>
            <span className="font-mono text-[10px]" style={{ color: '#94A3B8' }}>{t('goal').split(' / ')[1]}</span>
          </div>
        </div>
        <div className="thermometer-bar">
          <div
            className="thermometer-fill"
            style={{
              width: filled ? '73%' : '0%',
              transition: 'width 2s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>
        <div className="flex justify-between">
          <span className="font-mono text-[9px]" style={{ color: '#94A3B8' }}>{t('progress')}</span>
          <span className="font-mono text-[9px]" style={{ color: '#10B981' }}>{t('vsLastYear')}</span>
        </div>
      </div>

      {/* Donor pipeline */}
      <div>
        <div className="grid grid-cols-4 pb-2 mb-1" style={{ borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
          {[t('headers.donor'), t('headers.amount'), t('headers.date'), t('headers.status')].map((h) => (
            <span key={h} className="font-mono text-[9px] tracking-[0.25em] uppercase" style={{ color: '#94A3B8' }}>
              {h}
            </span>
          ))}
        </div>
        {donors.map((d, i) => (
          <div
            key={i}
            className="grid grid-cols-4 py-2 rounded"
            style={{
              backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(24,24,36,0.4)',
            }}
          >
            <span className="font-mono text-[10px] font-medium" style={{ color: '#F1F5F9' }}>{d.name}</span>
            <span className="font-mono text-[10px] tabular-num" style={{ color: '#38BDF8' }}>{d.amount}</span>
            <span className="font-mono text-[10px] tabular-num" style={{ color: '#94A3B8' }}>{d.date}</span>
            <span
              className="font-mono text-[9px] px-2 py-0.5 rounded-full w-fit"
              style={{
                background:
                  d.status === 'recurring' ?'rgba(16,185,129,0.1)'
                    : d.status === 'new' ?'rgba(14,165,233,0.2)' :'rgba(245,158,11,0.1)',
                color:
                  d.status === 'recurring' ?'#10B981'
                    : d.status === 'new' ?'#38BDF8' :'#F59E0B',
              }}
            >
              {t(`status.${d.status}`)}
            </span>
          </div>
        ))}
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-3 pt-2" style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }}>
        {[
          { label: t('stats.avgGift'), value: t('statValues.avgGift') },
          { label: t('stats.retention'), value: t('statValues.retention') },
          { label: t('stats.pipeline'), value: t('statValues.pipeline') },
        ].map((s) => (
          <div key={s.label} className="space-y-1">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: '#94A3B8' }}>{s.label}</p>
            <p className="font-mono text-sm font-bold tabular-num" style={{ color: '#F1F5F9' }}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Volunteers Screen ─── */
function VolunteersScreen() {
  const t = useTranslations('volunteers');
  const days = [t('days.mon'), t('days.tue'), t('days.wed'), t('days.thu'), t('days.fri'), t('days.sat'), t('days.sun')];
  const shifts = [
    { name: t('shifts.morning'), times: ['covered', 'covered', 'partial', 'covered', 'covered', 'partial', 'empty'] },
    { name: t('shifts.afternoon'), times: ['partial', 'covered', 'covered', 'empty', 'covered', 'covered', 'covered'] },
    { name: t('shifts.evening'), times: ['covered', 'empty', 'covered', 'covered', 'partial', 'empty', 'covered'] },
    { name: t('shifts.weekend'), times: ['empty', 'empty', 'empty', 'empty', 'empty', 'covered', 'covered'] },
  ];

  const cellClass: Record<string, string> = {
    covered: 'shift-cell-covered',
    partial: 'shift-cell-partial',
    empty: 'shift-cell-empty',
  };

  const cellLabel: Record<string, string> = {
    covered: '✓',
    partial: '~',
    empty: '—',
  };

  return (
    <div className="p-5 space-y-4">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: t('stats.active'), value: t('statValues.active'), delta: t('deltas.active') },
          { label: t('stats.hours'), value: t('statValues.hours'), delta: t('deltas.hours') },
          { label: t('stats.shifts'), value: t('statValues.shifts'), delta: t('deltas.shifts') },
        ].map((s) => (
          <div key={s.label} className="rounded-lg p-3" style={{ background: 'rgba(24,24,36,0.6)', border: '1px solid rgba(56,189,248,0.08)' }}>
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: '#94A3B8' }}>{s.label}</p>
            <p className="font-mono text-lg font-bold tabular-num" style={{ color: '#F1F5F9' }}>{s.value}</p>
            <p className="font-mono text-[9px]" style={{ color: '#10B981' }}>{s.delta}</p>
          </div>
        ))}
      </div>

      {/* Shift calendar */}
      <div>
        <div className="grid gap-1" style={{ gridTemplateColumns: '100px repeat(7, 1fr)' }}>
          {/* Header row */}
          <div />
          {days.map((d) => (
            <div key={d} className="font-mono text-[9px] text-center tracking-[0.2em] pb-1" style={{ color: '#94A3B8' }}>
              {d}
            </div>
          ))}
          {/* Shift rows */}
          {shifts.map((shift) => (
            <React.Fragment key={shift.name}>
              <div className="font-mono text-[9px] pr-2 flex items-center" style={{ color: '#94A3B8' }}>
                {shift.name}
              </div>
              {shift.times.map((status, i) => (
                <div
                  key={i}
                  className={`rounded text-center py-1 font-mono text-[9px] font-bold ${cellClass[status]}`}
                  style={{ color: status === 'covered' ? '#10B981' : status === 'partial' ? '#F59E0B' : '#EF4444' }}
                >
                  {cellLabel[status]}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
        {/* Legend */}
        <div className="flex gap-4 mt-3">
          {[
            { color: '#10B981', label: t('legend.covered') },
            { color: '#F59E0B', label: t('legend.partial') },
            { color: '#EF4444', label: t('legend.open') },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
              <span className="font-mono text-[9px]" style={{ color: '#94A3B8' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Grants Screen ─── */
function GrantsScreen() {
  const t = useTranslations('grants');
  const grants = [
    { name: 'Kresge Foundation', amount: '$75,000', deadline: 'Mar 15', daysLeft: 16, status: 'amber', progress: 65 },
    { name: 'MacArthur Fund', amount: '$120,000', deadline: 'Apr 02', daysLeft: 34, status: 'green', progress: 30 },
    { name: 'FEMA BRIC Grant', amount: '$250,000', deadline: 'Feb 28', daysLeft: 1, status: 'red', progress: 88 },
    { name: 'Robert Wood Johnson', amount: '$50,000', deadline: 'May 10', daysLeft: 72, status: 'green', progress: 10 },
  ];

  const statusColors: Record<string, { bg: string; color: string; label: string }> = {
    amber: { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', label: t('status.dueSoon') },
    green: { bg: 'rgba(16,185,129,0.1)', color: '#10B981', label: t('status.onTrack') },
    red: { bg: 'rgba(239,68,68,0.12)', color: '#EF4444', label: t('status.urgent') },
  };

  return (
    <div className="p-5 space-y-3">
      <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: '#94A3B8' }}>
          {t('title')}
        </span>
        <span className="font-mono text-[9px]" style={{ color: '#38BDF8' }}>{t('active')}</span>
      </div>
      {grants.map((g, i) => (
        <div key={i} className="rounded-lg p-3 space-y-2" style={{ background: 'rgba(24,24,36,0.5)', border: '1px solid rgba(56,189,248,0.06)' }}>
          <div className="flex justify-between items-start">
            <div>
              <p className="font-mono text-[10px] font-semibold" style={{ color: '#F1F5F9' }}>{g.name}</p>
              <p className="font-mono text-[9px]" style={{ color: '#94A3B8' }}>{t('due')} {g.deadline} · {g.daysLeft} {t('daysLeft')}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold tabular-num" style={{ color: '#38BDF8' }}>{g.amount}</span>
              <span
                className="font-mono text-[9px] px-2 py-0.5 rounded-full"
                style={{ background: statusColors[g.status].bg, color: statusColors[g.status].color }}
              >
                {statusColors[g.status].label}
              </span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${g.progress}%`,
                background:
                  g.status === 'red' ?'linear-gradient(90deg, #EF4444, #F59E0B)'
                    : g.status === 'amber' ?'linear-gradient(90deg, #F59E0B, #38BDF8)' :'linear-gradient(90deg, #0EA5E9, #10B981)',
              }}
            />
          </div>
          <p className="font-mono text-[9px]" style={{ color: '#94A3B8' }}>{g.progress}% {t('complete')}</p>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Tab Switcher ─── */
export default function HeroTabSwitcher() {
  const t = useTranslations('tabs');
  const [activeTab, setActiveTab] = useState<Tab>('donors');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'donors', label: t('donors') },
    { id: 'volunteers', label: t('volunteers') },
    { id: 'grants', label: t('grants') },
  ];

  return (
    <div className="app-window w-full max-w-2xl mx-auto" style={{ minHeight: '420px' }}>
      {/* Window chrome bar */}
      <div className="app-window-bar px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ background: '#EF4444' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#F59E0B' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#10B981' }} />
        </div>
        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(10,10,15,0.6)' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Status indicator */}
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#10B981' }} />
          <span className="font-mono text-[9px] tracking-[0.2em]" style={{ color: '#94A3B8' }}>{t('live')}</span>
        </div>
      </div>

      {/* Screen content */}
      <div className="relative overflow-hidden" style={{ minHeight: '360px' }}>
        {activeTab === 'donors' && <DonorsScreen />}
        {activeTab === 'volunteers' && <VolunteersScreen />}
        {activeTab === 'grants' && <GrantsScreen />}
      </div>
    </div>
  );
}