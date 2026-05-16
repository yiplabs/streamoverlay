'use client';

import { useEffect } from 'react';
import { Lock } from 'lucide-react';
import { BrandBadge, LivePill } from '@/components/BrandBadge';
import { Glass } from '@/components/Glass';
import { LiveTimer } from '@/components/LiveTimer';
import { useNdaTasks, useStreamState } from '@/components/useStreamState';

export default function NdaOverlay() {
  const state = useStreamState();
  const tasks = useNdaTasks();

  useEffect(() => {
    document.body.classList.add('overlay');
    return () => {
      document.body.classList.remove('overlay');
    };
  }, []);

  if (!state) return null;

  return (
    <>
      <div className="fixed top-6 left-8 flex items-center gap-2.5 z-10 fade-in">
        <BrandBadge />
        <LivePill />
      </div>

      <div className="fixed top-6 right-8 flex gap-2.5 z-10">
        <LiveTimer />
      </div>

      <div
        className="fixed curtain-stripes"
        style={{
          top: 80,
          left: 32,
          right: 380,
          bottom: 260,
          backdropFilter: 'blur(60px) saturate(150%)',
          WebkitBackdropFilter: 'blur(60px) saturate(150%)',
          background:
            'linear-gradient(135deg, rgba(8,12,24,0.55) 0%, rgba(6,9,18,0.45) 50%, rgba(8,12,24,0.55) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 28,
          boxShadow:
            '0 24px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(0,0,0,0.3)',
        }}
      >
        <div className="absolute inset-0 grid place-items-center px-12">
          <div className="flex flex-col items-center max-w-[760px] fade-in">
            <Glass
              className="w-24 h-24 grid place-items-center mb-8"
              style={{ borderRadius: 28 }}
            >
              <Lock className="w-10 h-10" style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
            </Glass>
            <span
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.32em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              Confidential client work
            </span>
            <h1
              className="text-center leading-[1.05]"
              style={{
                fontFamily: 'Cabinet Grotesk',
                fontWeight: 900,
                fontSize: 56,
                letterSpacing: '-0.035em',
              }}
            >
              {state.nda_title}
            </h1>
            <p className="mt-5 text-[18px] text-[var(--text-dim)] text-center max-w-[560px] leading-relaxed">
              {state.nda_subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="fixed top-[88px] right-8 w-[320px] flex flex-col gap-2.5 z-10">
        <Glass className="px-4 py-3.5 fade-in" style={{ animationDelay: '120ms' }}>
          <div className="label">Client</div>
          <div className="mt-1 heading text-[18px]">{state.nda_client_name}</div>
          <div className="mt-1 text-[12px] text-[var(--text-dim)] leading-snug">
            {state.nda_client_desc}
          </div>
        </Glass>

        <Glass className="px-4 py-3.5 fade-in" style={{ animationDelay: '200ms' }}>
          <div className="label mb-2.5">Today&apos;s Focus</div>
          <div className="flex flex-col gap-2">
            {tasks.length === 0 && <div className="label">no tasks yet</div>}
            {tasks.map((t) => {
              const isDone = t.status === 'done';
              const isActive = t.status === 'active';
              return (
                <div key={t.id} className="flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      background: isActive
                        ? 'var(--accent)'
                        : isDone
                        ? 'rgba(255,255,255,0.25)'
                        : 'rgba(255,255,255,0.18)',
                      boxShadow: isActive ? '0 0 10px var(--accent)' : 'none',
                    }}
                  />
                  <span
                    className="text-[13px] leading-snug flex-1"
                    style={{
                      color: isDone
                        ? 'var(--text-faint)'
                        : isActive
                        ? 'var(--text)'
                        : 'var(--text-dim)',
                      textDecoration: isDone ? 'line-through' : undefined,
                    }}
                  >
                    {t.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Glass>
      </div>

      <Glass
        className="fixed bottom-6 right-8 w-[320px] h-[240px] z-[8] fade-in"
        style={{ animationDelay: '300ms', borderRadius: '22px' }}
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
