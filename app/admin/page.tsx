'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  ChevronUp,
  ChevronDown,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { Glass } from '@/components/Glass';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Section } from '@/components/admin/Section';
import { useDebouncedPatch } from '@/components/admin/useDebouncedPatch';
import {
  useNdaTasks,
  useQueueItems,
  useSocialCounts,
  useStreamState,
} from '@/components/useStreamState';
import type { NdaTaskStatus, SocialCount, StreamState } from '@/lib/types';

const SCENES = [
  { href: '/code', label: 'Code' },
  { href: '/showcase', label: 'Showcase' },
  { href: '/starting-soon', label: 'Starting Soon' },
  { href: '/brb', label: 'BRB' },
  { href: '/nda', label: 'NDA' },
];

export default function AdminPage() {
  const router = useRouter();
  const state = useStreamState();
  const queue = useQueueItems();
  const tasks = useNdaTasks();
  const socials = useSocialCounts();

  const patchState = useDebouncedPatch<Partial<StreamState>>('/api/state');

  const [local, setLocal] = useState<Partial<StreamState>>({});
  useEffect(() => {
    if (state) setLocal(state);
  }, [state?.updated_at]); // eslint-disable-line react-hooks/exhaustive-deps

  function update<K extends keyof StreamState>(key: K, value: StreamState[K]) {
    setLocal((prev) => ({ ...prev, [key]: value }));
    patchState({ [key]: value } as Partial<StreamState>);
  }

  async function logout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.replace('/admin/login');
    router.refresh();
  }

  if (!state || !local) {
    return (
      <main className="min-h-screen grid place-items-center text-white/40 text-sm">Loading…</main>
    );
  }

  const goalPercent =
    (local.goal_total ?? 0) > 0
      ? ((local.goal_done ?? 0) / (local.goal_total ?? 1)) * 100
      : 0;

  return (
    <main
      className="min-h-screen w-full pb-20 admin-scroll"
      style={{
        background:
          'radial-gradient(900px 700px at 20% 0%, rgba(0,212,255,0.14) 0%, transparent 60%), radial-gradient(800px 700px at 80% 100%, rgba(124,58,237,0.12) 0%, transparent 60%), #060912',
      }}
    >
      <div className="noise" />
      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-8 flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Glass
              className="w-10 h-10 grid place-items-center text-[20px] font-black"
              style={{ fontFamily: 'Cabinet Grotesk', letterSpacing: '-0.05em' }}
            >
              Y
            </Glass>
            <div>
              <div
                className="text-[18px] leading-none"
                style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 900, letterSpacing: '-0.03em' }}
              >
                Admin
              </div>
              <div className="mt-1 label">live control</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </Button>
        </header>

        <Glass className="px-4 py-3">
          <div className="label mb-2.5">Open scene</div>
          <div className="flex flex-wrap gap-2">
            {SCENES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[12px] font-medium px-3 py-1.5 rounded-md border border-white/10 hover:bg-white/[0.06] transition flex items-center gap-1.5"
              >
                {s.label}
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </Glass>

        <Section title="Mode" desc="Day or night theme across every overlay.">
          <div className="flex items-center justify-between">
            <Label>Day mode</Label>
            <Switch
              checked={local.mode === 'day'}
              onCheckedChange={(checked) => update('mode', checked ? 'day' : 'night')}
            />
          </div>
        </Section>

        <Section title="Now Building" desc="Shown in the top-right of Code and Showcase.">
          <div>
            <Label>Title</Label>
            <Input
              className="mt-1.5"
              value={local.now_building_title ?? ''}
              onChange={(e) => update('now_building_title', e.target.value)}
              placeholder="VITAL — fixing IAP paywall"
            />
          </div>
          <div>
            <Label>Tech stack / meta</Label>
            <Input
              className="mt-1.5"
              value={local.now_building_meta ?? ''}
              onChange={(e) => update('now_building_meta', e.target.value)}
              placeholder="Next.js · Supabase · RevenueCat"
            />
          </div>
        </Section>

        <Section title="Stream Goal" desc="Bottom bar across Code and Showcase.">
          <div>
            <Label>Goal title</Label>
            <Input
              className="mt-1.5"
              value={local.goal_title ?? ''}
              onChange={(e) => update('goal_title', e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label>Done</Label>
              <Input
                className="mt-1.5"
                type="number"
                min={0}
                value={local.goal_done ?? 0}
                onChange={(e) => update('goal_done', Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="flex-1">
              <Label>Total</Label>
              <Input
                className="mt-1.5"
                type="number"
                min={1}
                value={local.goal_total ?? 1}
                onChange={(e) => update('goal_total', Math.max(1, Number(e.target.value)))}
              />
            </div>
          </div>
          <div className="flex gap-2 mt-1">
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={() =>
                update(
                  'goal_done',
                  Math.min(local.goal_total ?? 1, (local.goal_done ?? 0) + 1),
                )
              }
            >
              +1 shipped
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => update('goal_done', Math.max(0, (local.goal_done ?? 0) - 1))}
            >
              −1
            </Button>
            <Button variant="ghost" size="sm" onClick={() => update('goal_done', 0)}>
              <RotateCcw className="w-3 h-3" />
              Reset
            </Button>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${goalPercent}%`,
                background: 'linear-gradient(90deg, var(--accent), rgba(0,212,255,0.55))',
              }}
            />
          </div>
        </Section>

        <Section title="Today's Build" desc="Shown on the Starting Soon scene.">
          <Input
            value={local.todays_build ?? ''}
            onChange={(e) => update('todays_build', e.target.value)}
            placeholder="VITAL — App Store rejection fixes"
          />
        </Section>

        <Section title="Scene Timers" desc="Countdowns for Starting Soon and BRB.">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Label>Starting Soon (min)</Label>
              <Input
                className="mt-1.5"
                type="number"
                min={1}
                value={local.starting_soon_minutes ?? 5}
                onChange={(e) =>
                  update('starting_soon_minutes', Math.max(1, Number(e.target.value)))
                }
              />
            </div>
            <Button
              variant="primary"
              size="default"
              onClick={() => {
                update('starting_soon_started_at', new Date().toISOString());
                toast.success('Starting Soon countdown reset');
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </Button>
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Label>BRB (min)</Label>
              <Input
                className="mt-1.5"
                type="number"
                min={1}
                value={local.brb_minutes ?? 5}
                onChange={(e) => update('brb_minutes', Math.max(1, Number(e.target.value)))}
              />
            </div>
            <Button
              variant="primary"
              size="default"
              onClick={() => {
                update('brb_started_at', new Date().toISOString());
                toast.success('Break started');
              }}
            >
              Start break
            </Button>
          </div>
        </Section>

        <Section
          title="Showcase Queue"
          desc="Up next projects shown on the Showcase scene."
        >
          <QueueEditor items={queue} />
        </Section>

        <Section title="NDA / Client" desc="Confidential client work scene.">
          <div>
            <Label>Title</Label>
            <Input
              className="mt-1.5"
              value={local.nda_title ?? ''}
              onChange={(e) => update('nda_title', e.target.value)}
            />
          </div>
          <div>
            <Label>Subtitle</Label>
            <Input
              className="mt-1.5"
              value={local.nda_subtitle ?? ''}
              onChange={(e) => update('nda_subtitle', e.target.value)}
            />
          </div>
          <div>
            <Label>Client name</Label>
            <Input
              className="mt-1.5"
              value={local.nda_client_name ?? ''}
              onChange={(e) => update('nda_client_name', e.target.value)}
            />
          </div>
          <div>
            <Label>Client description</Label>
            <Input
              className="mt-1.5"
              value={local.nda_client_desc ?? ''}
              onChange={(e) => update('nda_client_desc', e.target.value)}
            />
          </div>
          <div className="pt-2 border-t border-white/[0.06]">
            <div className="label mb-2">Tasks</div>
            <TaskEditor tasks={tasks} />
          </div>
        </Section>

        <Section title="Social Counts" desc="Cards shown on the Showcase scene.">
          <div className="flex flex-col gap-3">
            {socials.map((s) => (
              <SocialRow key={s.platform} social={s} />
            ))}
          </div>
        </Section>

        <div className="text-center label mt-6">YipLabs · @hunteryip</div>
      </div>
    </main>
  );
}

function QueueEditor({ items }: { items: ReturnType<typeof useQueueItems> }) {
  const [handle, setHandle] = useState('');
  const [project, setProject] = useState('');
  const [tech, setTech] = useState('');
  const [saving, setSaving] = useState(false);

  async function add() {
    if (!handle || !project) {
      toast.error('Handle and project are required');
      return;
    }
    setSaving(true);
    const tech_stack = tech.split(',').map((t) => t.trim()).filter(Boolean);
    const position = items.length;
    const res = await fetch('/api/queue', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ handle, project, tech_stack, position }),
    });
    setSaving(false);
    if (res.ok) {
      setHandle('');
      setProject('');
      setTech('');
      toast.success('Added to queue');
    } else {
      toast.error('Failed to add');
    }
  }

  async function patch(id: string, body: Record<string, unknown>) {
    await fetch('/api/queue', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, ...body }),
    });
  }

  async function remove(id: string) {
    await fetch('/api/queue', {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    toast.success('Removed');
  }

  async function move(idx: number, dir: -1 | 1) {
    const next = idx + dir;
    if (next < 0 || next >= items.length) return;
    const a = items[idx];
    const b = items[next];
    await Promise.all([
      patch(a.id, { position: b.position }),
      patch(b.id, { position: a.position }),
    ]);
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div
            key={item.id}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.03]"
          >
            <div className="flex flex-col gap-0.5 shrink-0">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="text-white/55 hover:text-white disabled:opacity-25"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                className="text-white/55 hover:text-white disabled:opacity-25"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1 min-w-0">
              <div
                className="text-[13px] truncate"
                style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 700 }}
              >
                {item.project}
              </div>
              <div className="text-[11px] text-white/55 truncate">
                {item.handle}
                {item.tech_stack?.length ? ` · ${item.tech_stack.join(', ')}` : ''}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                patch(item.id, { status: 'shown' });
                remove(item.id);
              }}
              aria-label="Mark shown"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        ))}
        {items.length === 0 && (
          <div className="label text-center py-3">queue empty</div>
        )}
      </div>

      <div className="pt-3 mt-1 border-t border-white/[0.06] flex flex-col gap-2">
        <Input placeholder="handle (e.g. @sara)" value={handle} onChange={(e) => setHandle(e.target.value)} />
        <Input placeholder="project name" value={project} onChange={(e) => setProject(e.target.value)} />
        <Input
          placeholder="tech stack, comma separated"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
        />
        <Button variant="primary" onClick={add} disabled={saving}>
          <Plus className="w-3.5 h-3.5" />
          {saving ? 'Adding…' : 'Add to queue'}
        </Button>
      </div>
    </>
  );
}

function TaskEditor({ tasks }: { tasks: ReturnType<typeof useNdaTasks> }) {
  const [label, setLabel] = useState('');

  async function add() {
    if (!label) return;
    await fetch('/api/nda-tasks', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ label, position: tasks.length }),
    });
    setLabel('');
    toast.success('Task added');
  }

  async function patch(id: string, body: Record<string, unknown>) {
    await fetch('/api/nda-tasks', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, ...body }),
    });
  }

  async function remove(id: string) {
    await fetch('/api/nda-tasks', {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id }),
    });
  }

  async function move(idx: number, dir: -1 | 1) {
    const next = idx + dir;
    if (next < 0 || next >= tasks.length) return;
    const a = tasks[idx];
    const b = tasks[next];
    await Promise.all([
      patch(a.id, { position: b.position }),
      patch(b.id, { position: a.position }),
    ]);
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {tasks.map((t, i) => (
          <div
            key={t.id}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.03]"
          >
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="text-white/55 hover:text-white disabled:opacity-25"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === tasks.length - 1}
                className="text-white/55 hover:text-white disabled:opacity-25"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1 min-w-0 text-[13px] truncate">{t.label}</div>
            <Select
              value={t.status}
              onValueChange={(v) => patch(t.id, { status: v as NdaTaskStatus })}
            >
              <SelectTrigger className="w-[112px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={() => remove(t.id)} aria-label="Remove task">
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        ))}
        {tasks.length === 0 && <div className="label text-center py-2">no tasks</div>}
      </div>

      <div className="flex gap-2 mt-2">
        <Input
          placeholder="new task label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') add();
          }}
        />
        <Button variant="primary" onClick={add}>
          <Plus className="w-3.5 h-3.5" />
          Add
        </Button>
      </div>
    </>
  );
}

function SocialRow({ social }: { social: SocialCount }) {
  const [count, setCount] = useState(social.count);
  const [label, setLabel] = useState(social.label);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setCount(social.count);
    setLabel(social.label);
  }, [social.count, social.label]);

  async function save() {
    setSaving(true);
    const res = await fetch('/api/social', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ platform: social.platform, count, label }),
    });
    setSaving(false);
    if (res.ok) toast.success(`${social.platform} updated`);
    else toast.error('Failed to save');
  }

  return (
    <div className="flex items-end gap-2">
      <div className="w-[68px] shrink-0">
        <Label>{social.platform}</Label>
        <div className="mt-1.5 text-[12px] text-white/65 truncate">{social.handle}</div>
      </div>
      <div className="flex-1">
        <Label>Count</Label>
        <Input className="mt-1.5" value={count} onChange={(e) => setCount(e.target.value)} />
      </div>
      <div className="w-[110px]">
        <Label>Label</Label>
        <Input className="mt-1.5" value={label} onChange={(e) => setLabel(e.target.value)} />
      </div>
      <Button variant="primary" size="default" onClick={save} disabled={saving}>
        Save
      </Button>
    </div>
  );
}
