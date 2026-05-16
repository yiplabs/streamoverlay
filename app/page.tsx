import Link from 'next/link';
import { Code2, Layers, Timer, Coffee, Lock, ArrowUpRight, Settings } from 'lucide-react';
import { Glass } from '@/components/Glass';

const scenes = [
  {
    href: '/code',
    title: 'Code Focus',
    desc: 'Minimal HUD for heads-down coding. Goal bar, timer, now-building card.',
    icon: Code2,
    hotkey: 'F1',
  },
  {
    href: '/showcase',
    title: 'Showcase',
    desc: 'Full HUD with metrics, showcase queue, and social counts.',
    icon: Layers,
    hotkey: 'F2',
  },
  {
    href: '/starting-soon',
    title: 'Starting Soon',
    desc: 'Pre-stream countdown with animated mesh background.',
    icon: Timer,
    hotkey: 'F3',
  },
  {
    href: '/brb',
    title: 'Be Right Back',
    desc: 'Break scene with calm radial glow and back-at timer.',
    icon: Coffee,
    hotkey: 'F4',
  },
  {
    href: '/nda',
    title: 'NDA / Client',
    desc: 'Blur curtain over the IDE. Confidential work mode.',
    icon: Lock,
    hotkey: 'F5',
  },
];

export default function LandingPage() {
  return (
    <main
      className="min-h-screen w-full relative overflow-hidden"
      style={{
        background:
          'radial-gradient(900px 700px at 25% 20%, rgba(0,212,255,0.16) 0%, transparent 60%), radial-gradient(800px 700px at 80% 70%, rgba(124,58,237,0.14) 0%, transparent 60%), #060912',
      }}
    >
      <div className="noise" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <header className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <Glass
              className="w-12 h-12 grid place-items-center text-[26px] font-black"
              style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.05em' }}
            >
              Y
            </Glass>
            <div>
              <div
                className="text-xl leading-none"
                style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 900, letterSpacing: '-0.03em' }}
              >
                YipLabs Overlay
              </div>
              <div className="mt-1.5 label">vibecoding live · @hunteryip</div>
            </div>
          </div>
          <Link href="/admin">
            <Glass className="px-4 py-2.5 flex items-center gap-2 hover:bg-white/5 transition" style={{ borderRadius: 12 }}>
              <Settings className="w-4 h-4" />
              <span className="text-sm font-medium">Admin</span>
            </Glass>
          </Link>
        </header>

        <div className="mb-12 max-w-2xl">
          <h1
            className="text-[52px] leading-[1.05]"
            style={{
              fontFamily: 'Cabinet Grotesk',
              fontWeight: 900,
              letterSpacing: '-0.035em',
            }}
          >
            Five scenes. One overlay.{' '}
            <span style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 700 }}>
              Live everywhere.
            </span>
          </h1>
          <p className="mt-5 text-[17px] text-white/55 leading-relaxed">
            Paste each scene URL into Streamlabs as a Browser Source at 1920×1080. Update everything live
            from <code className="font-mono text-white/75">/admin</code> on your phone — Supabase
            Realtime pushes the changes in under a second.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenes.map((scene) => {
            const Icon = scene.icon;
            return (
              <Link key={scene.href} href={scene.href} target="_blank" className="group block">
                <Glass className="px-5 py-5 h-full transition-transform group-hover:-translate-y-0.5">
                  <div className="flex items-start justify-between mb-3">
                    <Glass
                      className="w-10 h-10 grid place-items-center"
                      style={{ borderRadius: 12 }}
                    >
                      <Icon className="w-4 h-4" style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    </Glass>
                    <div className="flex items-center gap-2">
                      <span
                        className="label px-2 py-1 rounded-md"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        {scene.hotkey}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/40 group-hover:text-white transition"
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                  <div
                    className="text-[20px] leading-tight"
                    style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 700, letterSpacing: '-0.02em' }}
                  >
                    {scene.title}
                  </div>
                  <div className="mt-1.5 text-[13px] text-white/55 leading-snug">{scene.desc}</div>
                  <div className="mt-3 label font-mono">{scene.href}</div>
                </Glass>
              </Link>
            );
          })}
        </div>

        <footer className="mt-16 text-center label">
          Built by{' '}
          <a href="https://hunteryip.com" className="hover:text-white transition">
            @hunteryip
          </a>{' '}
          · YipLabs
        </footer>
      </div>
    </main>
  );
}
