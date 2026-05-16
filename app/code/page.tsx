'use client';

import { useEffect } from 'react';
import { BrandBadge, LivePill } from '@/components/BrandBadge';
import { Glass } from '@/components/Glass';
import { LiveTimer } from '@/components/LiveTimer';
import { useStreamState } from '@/components/useStreamState';

export default function CodeOverlay() {
  const state = useStreamState();

  useEffect(() => {
    document.body.classList.add('overlay');
    return () => {
      document.body.classList.remove('overlay');
    };
  }, []);

  useEffect(() => {
    const onKey = async (e: KeyboardEvent) => {
      if (!state) return;
      if (e.key === 'd' || e.key === 'D') {
        const next = state.mode === 'day' ? 'night' : 'day';
        await fetch('/api/state', {
          method: 'PATCH',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mode: next }),
        });
      }
      if (e.code === 'Space') {
        e.preventDefault();
        await fetch('/api/state', {
          method: 'PATCH',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ goal_done: Math.min(state.goal_total, state.goal_done + 1) }),
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state]);

  if (!state) return null;

  const goalPercent = state.goal_total > 0 ? (state.goal_done / state.goal_total) * 100 : 0;

  return (
    <>
      <div className="fixed top-6 left-8 flex items-center gap-2.5 z-10 fade-in">
        <BrandBadge />
        <LivePill />
      </div>

      <div className="fixed top-6 right-8 flex gap-2.5 z-10">
        <LiveTimer />
        <Glass
          className="px-[18px] py-2.5 fade-in min-w-[280px] max-w-[420px] flex items-center"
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
            <span
              className="font-bold text-sm tracking-tight whitespace-nowrap overflow-hidden text-ellipsis"
              style={{ fontFamily: 'Cabinet Grotesk' }}
            >
              {state.now_building_title}
            </span>
          </div>
        </Glass>
      </div>

      <Glass
        className="fixed bottom-7 left-1/2 -translate-x-1/2 w-[580px] px-5 py-3 z-10 fade-in"
        style={{ animationDelay: '300ms' }}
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
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${goalPercent}%`,
              background: 'linear-gradient(90deg, var(--accent), rgba(0,212,255,0.55))',
              boxShadow: '0 0 12px rgba(0,212,255,0.4)',
            }}
          />
        </div>
      </Glass>

      <Glass
        className="fixed bottom-6 right-8 w-[280px] h-[210px] z-[8] fade-in"
        style={{ animationDelay: '400ms', borderRadius: '20px' }}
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
