import type { QueueItem } from '@/lib/types';
import { Glass } from './Glass';

export function QueueCard({
  item,
  isNext = false,
  delay = 0,
}: {
  item: QueueItem;
  isNext?: boolean;
  delay?: number;
}) {
  return (
    <Glass
      className="px-4 py-3 fade-in"
      style={{
        animationDelay: `${delay}ms`,
        borderColor: isNext ? 'rgba(0,212,255,0.32)' : undefined,
        boxShadow: isNext
          ? '0 8px 32px rgba(0,0,0,0.28), 0 0 0 1px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.2)'
          : undefined,
      }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="label" style={{ color: isNext ? 'var(--accent)' : undefined }}>
          {isNext ? 'Next up' : 'Up next'}
        </span>
        {isNext && (
          <span
            className="text-[9px] font-semibold uppercase tracking-[0.22em] px-2 py-0.5 rounded-full font-mono"
            style={{
              background: 'rgba(0,212,255,0.16)',
              color: 'var(--accent)',
              border: '1px solid rgba(0,212,255,0.32)',
            }}
          >
            on deck
          </span>
        )}
      </div>
      <div className="heading text-[15px] leading-tight">{item.project}</div>
      <div className="mt-0.5 text-[12px] text-[var(--text-dim)] truncate">{item.handle}</div>
      {item.tech_stack?.length ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {item.tech_stack.map((t) => (
            <span
              key={t}
              className="text-[9px] font-mono font-semibold uppercase tracking-[0.18em] px-1.5 py-0.5 rounded-md"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-dim)' }}
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </Glass>
  );
}
