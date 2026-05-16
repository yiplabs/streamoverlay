'use client';

import { useEffect } from 'react';
import { Clock } from 'lucide-react';
import { Glass } from '@/components/Glass';
import { useCountdown } from '@/components/Countdown';
import { useStreamState } from '@/components/useStreamState';

function formatBackAt(startedAt: string | null, minutes: number) {
  if (!startedAt) return '—:—';
  const end = new Date(new Date(startedAt).getTime() + minutes * 60_000);
  return end.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export default function BrbOverlay() {
  const state = useStreamState();
  const { mm, ss, done } = useCountdown(state?.brb_started_at ?? null, state?.brb_minutes ?? 5);

  useEffect(() => {
    document.body.classList.add('overlay');
    document.body.style.background = '#070a14';
    return () => {
      document.body.classList.remove('overlay');
      document.body.style.background = '';
    };
  }, []);

  if (!state) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(900px 700px at 35% 30%, rgba(0,212,255,0.18) 0%, transparent 60%), radial-gradient(800px 700px at 70% 75%, rgba(124,58,237,0.16) 0%, transparent 60%), #070a14',
        }}
      />
      <div className="noise" />

      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center">
        <Glass
          className="w-[120px] h-[120px] grid place-items-center mb-10 animate-breathe fade-in"
          style={{ borderRadius: 32 }}
        >
          <Clock
            className="w-12 h-12"
            style={{ color: 'var(--accent)' }}
            strokeWidth={1.5}
          />
        </Glass>

        <h1
          className="text-[96px] leading-[1] text-center fade-in"
          style={{
            fontFamily: 'Cabinet Grotesk',
            fontWeight: 900,
            letterSpacing: '-0.045em',
            animationDelay: '120ms',
          }}
        >
          Be right back.
        </h1>

        <p
          className="mt-4 text-[18px] text-[var(--text-dim)] text-center max-w-[560px] fade-in"
          style={{ animationDelay: '220ms' }}
        >
          Quick break. Stay in chat — be back in a few minutes.
        </p>

        <Glass
          className="mt-10 px-6 py-4 flex items-center gap-4 fade-in"
          style={{ borderRadius: 9999, animationDelay: '320ms' }}
        >
          <span className="label" style={{ color: 'var(--accent)' }}>
            Back at
          </span>
          <span className="w-px h-5" style={{ background: 'var(--glass-border)' }} />
          <span
            className="text-[28px] font-medium tabular font-mono leading-none"
            style={{ letterSpacing: '-0.01em' }}
          >
            {formatBackAt(state.brb_started_at, state.brb_minutes)}
          </span>
          <span className="w-px h-5" style={{ background: 'var(--glass-border)' }} />
          <span
            className="text-[14px] font-mono tabular text-[var(--text-dim)]"
          >
            {done ? '00:00' : `${mm}:${ss}`}
          </span>
        </Glass>

        <div
          className="fixed bottom-10 left-1/2 -translate-x-1/2 label fade-in"
          style={{ animationDelay: '420ms' }}
        >
          @hunteryip · YipLabs
        </div>
      </div>
    </>
  );
}
