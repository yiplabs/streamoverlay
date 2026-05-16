'use client';

import { useEffect } from 'react';
import { Youtube } from 'lucide-react';
import { useStreamState } from '@/components/useStreamState';
import { useCountdown } from '@/components/Countdown';
import { Glass } from '@/components/Glass';

export default function StartingSoonOverlay() {
  const state = useStreamState();
  const { mm, ss } = useCountdown(
    state?.starting_soon_started_at ?? null,
    state?.starting_soon_minutes ?? 5,
  );

  useEffect(() => {
    document.body.classList.add('overlay');
    document.body.style.background = '#060912';
    return () => {
      document.body.classList.remove('overlay');
      document.body.style.background = '';
    };
  }, []);

  if (!state) return null;

  return (
    <>
      <div className="mesh-bg">
        <div
          className="mesh-blob animate-float"
          style={{
            width: 720,
            height: 720,
            left: '-12%',
            top: '-10%',
            background: 'radial-gradient(circle, #00d4ff 0%, transparent 60%)',
            animationDuration: '22s',
          }}
        />
        <div
          className="mesh-blob animate-float"
          style={{
            width: 820,
            height: 820,
            right: '-10%',
            top: '20%',
            background: 'radial-gradient(circle, #2563eb 0%, transparent 65%)',
            animationDuration: '26s',
            animationDelay: '-8s',
            opacity: 0.38,
          }}
        />
        <div
          className="mesh-blob animate-float"
          style={{
            width: 680,
            height: 680,
            left: '30%',
            bottom: '-18%',
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 60%)',
            animationDuration: '24s',
            animationDelay: '-4s',
            opacity: 0.34,
          }}
        />
      </div>
      <div className="noise" />

      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center px-12">
        <Glass
          className="px-4 py-2 flex items-center gap-2 mb-12 fade-in"
          style={{ borderRadius: 9999 }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)' }}
          />
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.32em]">
            Starting Soon
          </span>
        </Glass>

        <div className="flex flex-col items-center gap-4 mb-10 fade-in" style={{ animationDelay: '120ms' }}>
          <Glass
            className="w-24 h-24 grid place-items-center text-[64px] font-black"
            style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.06em' }}
          >
            Y
          </Glass>
          <div className="text-center">
            <div
              className="text-[40px] leading-none"
              style={{
                fontFamily: 'Cabinet Grotesk',
                fontWeight: 900,
                letterSpacing: '-0.04em',
              }}
            >
              YipLabs
            </div>
            <div className="mt-2 label text-[11px]">Vibecoding Live</div>
          </div>
        </div>

        <h1
          className="text-[68px] leading-[1.05] text-center max-w-[920px] fade-in"
          style={{
            fontFamily: 'Cabinet Grotesk',
            fontWeight: 900,
            letterSpacing: '-0.035em',
            animationDelay: '200ms',
          }}
        >
          Stream starts in{' '}
          <span style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 700 }}>
            {mm}:{ss}
          </span>
        </h1>

        <p
          className="mt-5 text-[17px] text-[var(--text-dim)] text-center max-w-[640px] leading-relaxed fade-in"
          style={{ animationDelay: '280ms' }}
        >
          Building real products in real time. No filters, no edits — just the thinking, the bugs, and the ship.
        </p>

        <div
          className="mt-12 flex items-center gap-4 fade-in"
          style={{ animationDelay: '360ms' }}
        >
          <Glass className="w-[140px] h-[140px] flex flex-col items-center justify-center">
            <div
              className="text-[56px] font-medium tabular leading-none font-mono"
              style={{ letterSpacing: '-0.02em' }}
            >
              {mm}
            </div>
            <div className="mt-2 label">Minutes</div>
          </Glass>
          <div className="text-[40px] font-mono text-[var(--text-faint)]">:</div>
          <Glass className="w-[140px] h-[140px] flex flex-col items-center justify-center">
            <div
              className="text-[56px] font-medium tabular leading-none font-mono"
              style={{ letterSpacing: '-0.02em' }}
            >
              {ss}
            </div>
            <div className="mt-2 label">Seconds</div>
          </Glass>
        </div>

        <Glass
          className="mt-12 px-5 py-3 flex items-center gap-3 fade-in"
          style={{ borderRadius: 9999, animationDelay: '440ms' }}
        >
          <span className="label" style={{ color: 'var(--accent)' }}>
            Today&apos;s Build
          </span>
          <span className="w-px h-3.5" style={{ background: 'var(--glass-border)' }} />
          <span
            className="text-[14px] font-bold"
            style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.01em' }}
          >
            {state.todays_build}
          </span>
        </Glass>

        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10 fade-in" style={{ animationDelay: '520ms' }}>
          <Glass className="px-4 py-2.5 flex items-center gap-2.5" style={{ borderRadius: 14 }}>
            <Youtube className="w-3.5 h-3.5" style={{ color: '#ff3b30' }} strokeWidth={2.5} />
            <span className="text-[12px] font-medium">YouTube</span>
            <span className="label">@hunteryip</span>
          </Glass>
          <Glass className="px-4 py-2.5 flex items-center gap-2.5" style={{ borderRadius: 14 }}>
            <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span className="text-[12px] font-medium">X</span>
            <span className="label">@hunteryip</span>
          </Glass>
          <Glass className="px-4 py-2.5 flex items-center gap-2.5" style={{ borderRadius: 14 }}>
            <span
              className="text-[11px] font-bold"
              style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono' }}
            >
              ↗
            </span>
            <span className="text-[12px] font-medium">hunteryip.com</span>
          </Glass>
        </div>
      </div>
    </>
  );
}
