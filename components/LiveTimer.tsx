'use client';

import { useEffect, useState } from 'react';
import { Glass } from './Glass';

export function LiveTimer({ delayMs = 100 }: { delayMs?: number }) {
  const [time, setTime] = useState('0:00:00');

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const s = Math.floor((Date.now() - start) / 1000);
      const h = Math.floor(s / 3600);
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      setTime(`${h}:${m}:${sec}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Glass className="px-4 py-2.5 fade-in" style={{ animationDelay: `${delayMs}ms` }}>
      <div className="label">Time</div>
      <div className="mt-0.5 text-base font-medium tabular tracking-tight font-mono">{time}</div>
    </Glass>
  );
}
