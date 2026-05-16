'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import { Glass } from '@/components/Glass';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      router.replace('/admin');
      router.refresh();
    } else {
      setError('Wrong password. Try again.');
    }
  }

  return (
    <main
      className="min-h-screen w-full grid place-items-center px-6"
      style={{
        background:
          'radial-gradient(900px 700px at 30% 25%, rgba(0,212,255,0.18) 0%, transparent 60%), radial-gradient(800px 700px at 75% 75%, rgba(124,58,237,0.14) 0%, transparent 60%), #060912',
      }}
    >
      <div className="noise" />
      <Glass className="px-7 py-8 w-full max-w-sm relative z-10">
        <Glass
          className="w-12 h-12 grid place-items-center mb-5"
          style={{ borderRadius: 14 }}
        >
          <Lock className="w-5 h-5" style={{ color: 'var(--accent)' }} strokeWidth={2} />
        </Glass>
        <div
          className="text-[26px] leading-tight"
          style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 900, letterSpacing: '-0.03em' }}
        >
          Admin
        </div>
        <div className="mt-1 text-[13px] text-white/55">
          Sign in to control the live overlay.
        </div>

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoFocus
              required
              className="mt-1.5"
            />
          </div>
          {error && (
            <div className="text-[12px] text-red-400 font-mono tracking-wide">{error}</div>
          )}
          <Button type="submit" variant="primary" size="lg" disabled={loading} className="mt-2">
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Glass>
    </main>
  );
}
