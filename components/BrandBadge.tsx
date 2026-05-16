import { Glass } from './Glass';

export function BrandBadge({ large = false }: { large?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 fade-in">
      <Glass
        className={`grid place-items-center font-black ${large ? 'w-12 h-12 text-[26px]' : 'w-9 h-9 text-[19px]'}`}
        style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.05em' }}
      >
        Y
      </Glass>
      {large ? (
        <div>
          <div className="heading text-base leading-none">YipLabs</div>
          <div className="label mt-1.5">vibecoding live</div>
        </div>
      ) : null}
    </div>
  );
}

export function LivePill() {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-semibold text-[10px] uppercase tracking-[0.22em] text-white"
      style={{
        background: 'rgba(255, 59, 48, 0.88)',
        fontFamily: 'JetBrains Mono',
        boxShadow: '0 4px 16px rgba(255, 59, 48, 0.35)',
      }}
    >
      <span className="live-dot" />
      LIVE
    </div>
  );
}
