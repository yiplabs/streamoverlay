'use client';

import { useEffect } from 'react';
import { BrandBadge, LivePill } from '@/components/BrandBadge';
import { Glass } from '@/components/Glass';
import { LiveTimer } from '@/components/LiveTimer';
import { QueueCard } from '@/components/QueueCard';
import { SocialCard } from '@/components/SocialCard';
import { useQueueItems, useSocialCounts, useStreamState } from '@/components/useStreamState';

const metrics = [
  { label: 'Lines today', value: '1,284', sub: 'committed' },
  { label: 'Deploys', value: '7', sub: 'to prod' },
  { label: 'AI tokens', value: '184K', sub: 'used' },
  { label: 'Stream', value: '#42', sub: 'this week' },
];

export default function ShowcaseOverlay() {
  const state = useStreamState();
  const queue = useQueueItems();
  const socials = useSocialCounts();

  useEffect(() => {
    document.body.classList.add('overlay');
    return () => {
      document.body.classList.remove('overlay');
    };
  }, []);

  if (!state) return null;

  const goalPercent = state.goal_total > 0 ? (state.goal_done / state.goal_total) * 100 : 0;
  const queueTop = queue.slice(0, 3);
  const socialOrder = ['youtube', 'twitter', 'twitch', 'dvc'];
  const sortedSocials = [...socials].sort(
    (a, b) => socialOrder.indexOf(a.platform) - socialOrder.indexOf(b.platform),
  );

  return (
    <>
      <div className="fixed top-6 left-8 flex items-center gap-3 z-10 fade-in">
        <BrandBadge large />
        <LivePill />
      </div>

      <div className="fixed top-6 right-8 flex gap-2.5 z-10">
        <LiveTimer />
        <Glass
          className="px-[18px] py-2.5 fade-in min-w-[300px] max-w-[420px] flex items-center"
          style={{ animationDelay: '180ms' }}
        >
          <div className="flex items-center gap-2.5 w-full">
            <span
              className="text-[9px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap font-mono"
              style={{ color: 'var(--accent)' }}
            >
              Building
            </span>
            <span className="w-px h-3.5 shrink-0" style={{ background: 'var(--glass-border)' }} />
            <div className="min-w-0">
              <div
                className="font-bold text-sm tracking-tight truncate"
                style={{ fontFamily: 'Cabinet Grotesk' }}
              >
                {state.now_building_title}
              </div>
              <div className="text-[10px] text-[var(--text-dim)] truncate font-mono tracking-wider mt-0.5">
                {state.now_building_meta}
              </div>
            </div>
          </div>
        </Glass>
      </div>

      <div className="fixed top-[120px] left-8 flex flex-col gap-2.5 w-[220px] z-10">
        {metrics.map((m, i) => (
          <Glass
            key={m.label}
            className="px-4 py-3 fade-in"
            style={{ animationDelay: `${220 + i * 60}ms` }}
          >
            <div className="label">{m.label}</div>
            <div
              className="mt-1 text-[28px] font-black leading-none tabular"
              style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.03em' }}
            >
              {m.value}
            </div>
            <div className="mt-1 text-[10px] text-[var(--text-dim)] font-mono uppercase tracking-[0.18em]">
              {m.sub}
            </div>
          </Glass>
        ))}
      </div>

      <div className="fixed top-[120px] right-8 w-[300px] z-10">
        <div className="flex items-center justify-between mb-2.5 pl-1">
          <span className="label">Showcase Queue</span>
          <span
            className="text-[10px] font-semibold tabular font-mono"
            style={{ color: 'var(--accent)' }}
          >
            {queue.length} in line
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          {queueTop.map((q, i) => (
            <QueueCard key={q.id} item={q} isNext={i === 0} delay={300 + i * 90} />
          ))}
          {queueTop.length === 0 && (
            <Glass className="px-4 py-6 text-center label">queue empty</Glass>
          )}
        </div>
      </div>

      <Glass
        className="fixed bottom-[140px] left-1/2 -translate-x-1/2 w-[580px] px-5 py-3 z-10 fade-in"
        style={{ animationDelay: '380ms' }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="label">Stream Goal</span>
          <span
            className="text-[11px] font-semibold tabular font-mono"
            style={{ color: 'var(--accent)' }}
          >
            {state.goal_done} / {state.goal_total} shipped
          </span>
        </div>
        <div className="heading text-[15px] mb-2.5">{state.goal_title}</div>
        <div
          className="relative w-full h-1.5 rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-700"
            style={{
              width: `${goalPercent}%`,
              background: 'linear-gradient(90deg, var(--accent), rgba(0,212,255,0.55))',
              boxShadow: '0 0 12px rgba(0,212,255,0.4)',
            }}
          />
        </div>
      </Glass>

      <div className="fixed bottom-6 left-8 grid grid-cols-2 gap-2.5 z-10">
        {sortedSocials.map((s, i) => (
          <SocialCard key={s.platform} social={s} delay={460 + i * 60} />
        ))}
      </div>

      <Glass
        className="fixed bottom-6 right-8 w-[280px] h-[210px] z-[8] fade-in"
        style={{ animationDelay: '420ms', borderRadius: '20px' }}
      >
        <div className="w-full h-full grid place-items-center label">camera feed</div>
        <div
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[9px] font-semibold tracking-[0.22em] px-2.5 py-1 rounded-full z-[3] font-mono"
          style={{
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          HUNTER · ANTWERP
        </div>
      </Glass>
    </>
  );
}
