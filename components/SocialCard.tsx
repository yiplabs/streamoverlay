import Image from 'next/image';
import { Youtube, Twitch } from 'lucide-react';
import type { SocialCount } from '@/lib/types';
import { Glass } from './Glass';

const platformLabel: Record<string, string> = {
  youtube: 'YouTube',
  twitter: 'X',
  twitch: 'Twitch',
  dvc: 'DVC',
};

function PlatformGlyph({ platform }: { platform: string }) {
  if (platform === 'youtube') return <Youtube className="w-3 h-3" strokeWidth={2.5} />;
  if (platform === 'twitch') return <Twitch className="w-3 h-3" strokeWidth={2.5} />;
  if (platform === 'twitter')
    return (
      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  return <span className="text-[10px] font-black leading-none">$</span>;
}

function avatarUrl(platform: string, handle: string) {
  const clean = handle.replace(/^@/, '');
  if (platform === 'youtube') return `https://unavatar.io/youtube/${clean}`;
  if (platform === 'twitter') return `https://unavatar.io/x/${clean}`;
  if (platform === 'twitch') return `https://unavatar.io/twitch/${clean}`;
  return `https://unavatar.io/?fallback=https://hunteryip.com/dvc-avatar.png`;
}

export function SocialCard({ social, delay = 0 }: { social: SocialCount; delay?: number }) {
  return (
    <Glass
      className="flex items-center gap-3 px-3 py-2.5 fade-in min-w-[200px]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative w-11 h-11 shrink-0">
        <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/15">
          <Image
            src={avatarUrl(social.platform, social.handle)}
            alt={social.handle}
            fill
            sizes="44px"
            className="object-cover"
            unoptimized
          />
        </div>
        <div
          className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full grid place-items-center text-white"
          style={{
            background: 'var(--accent)',
            boxShadow: '0 0 0 2px rgba(6,9,18,0.95)',
          }}
        >
          <PlatformGlyph platform={social.platform} />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] uppercase tracking-[0.22em] font-mono font-semibold text-[var(--text-faint)]">
          {platformLabel[social.platform] ?? social.platform}
        </div>
        <div className="text-[13px] font-semibold leading-tight truncate" style={{ fontFamily: 'Geist' }}>
          {social.handle}
        </div>
        <div className="flex items-baseline gap-1 mt-0.5">
          <span className="text-base font-bold tabular leading-none" style={{ fontFamily: 'Cabinet Grotesk' }}>
            {social.count}
          </span>
          <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-[0.18em] font-mono">
            {social.label}
          </span>
        </div>
      </div>
    </Glass>
  );
}
