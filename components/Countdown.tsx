'use client';

import { useEffect, useState } from 'react';

export function useCountdown(startedAt: string | null, minutes: number) {
  const [remaining, setRemaining] = useState({ mm: '00', ss: '00', done: false, totalSec: 0 });

  useEffect(() => {
    if (!startedAt) return;
    const target = new Date(startedAt).getTime() + minutes * 60 * 1000;
    const tick = () => {
      const ms = target - Date.now();
      const sec = Math.max(0, Math.floor(ms / 1000));
      setRemaining({
        mm: String(Math.floor(sec / 60)).padStart(2, '0'),
        ss: String(sec % 60).padStart(2, '0'),
        done: sec <= 0,
        totalSec: sec,
      });
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [startedAt, minutes]);

  return remaining;
}
