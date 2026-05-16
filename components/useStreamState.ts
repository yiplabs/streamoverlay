'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import type { NdaTask, QueueItem, SocialCount, StreamState } from '@/lib/types';

function applyMode(mode: string | null | undefined) {
  if (typeof document === 'undefined') return;
  const isDay = mode === 'day';
  document.body.classList.toggle('day', isDay);
  document.body.classList.toggle('night', !isDay);
}

export function useStreamState() {
  const [state, setState] = useState<StreamState | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    supabase
      .from('stream_state')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (cancelled || !data) return;
        const next = data as unknown as StreamState;
        setState(next);
        applyMode(next.mode);
      });

    const channel = supabase
      .channel('stream_state_changes')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'stream_state' },
        (payload) => {
          const next = payload.new as StreamState;
          setState(next);
          applyMode(next.mode);
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return state;
}

export function useQueueItems() {
  const [items, setItems] = useState<QueueItem[]>([]);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    const load = async () => {
      const { data } = await supabase
        .from('queue_items')
        .select('*')
        .order('position', { ascending: true });
      if (!cancelled && data) setItems(data as unknown as QueueItem[]);
    };
    load();

    const channel = supabase
      .channel('queue_items_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'queue_items' }, () => load())
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return items;
}

export function useSocialCounts() {
  const [items, setItems] = useState<SocialCount[]>([]);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    const load = async () => {
      const { data } = await supabase.from('social_counts').select('*');
      if (!cancelled && data) setItems(data as unknown as SocialCount[]);
    };
    load();

    const channel = supabase
      .channel('social_counts_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'social_counts' }, () => load())
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return items;
}

export function useNdaTasks() {
  const [items, setItems] = useState<NdaTask[]>([]);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    const load = async () => {
      const { data } = await supabase
        .from('nda_tasks')
        .select('*')
        .order('position', { ascending: true });
      if (!cancelled && data) setItems(data as unknown as NdaTask[]);
    };
    load();

    const channel = supabase
      .channel('nda_tasks_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'nda_tasks' }, () => load())
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return items;
}
