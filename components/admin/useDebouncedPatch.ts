'use client';

import { useCallback, useEffect, useRef } from 'react';

export function useDebouncedPatch<T extends Record<string, unknown>>(
  endpoint: string,
  delay = 400,
) {
  const pending = useRef<T>({} as T);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flush = useRef<() => Promise<void>>(() => Promise.resolve());

  flush.current = async () => {
    if (Object.keys(pending.current).length === 0) return;
    const payload = pending.current;
    pending.current = {} as T;
    try {
      await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      /* network — silent in admin; toast fires from caller if it cares */
    }
  };

  useEffect(() => {
    const onUnload = () => {
      if (Object.keys(pending.current).length > 0) {
        navigator.sendBeacon?.(
          endpoint,
          new Blob([JSON.stringify(pending.current)], { type: 'application/json' }),
        );
      }
    };
    window.addEventListener('beforeunload', onUnload);
    return () => window.removeEventListener('beforeunload', onUnload);
  }, [endpoint]);

  return useCallback(
    (patch: Partial<T>) => {
      pending.current = { ...pending.current, ...patch } as T;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        flush.current();
      }, delay);
    },
    [delay],
  );
}
