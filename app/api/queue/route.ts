import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function GET() {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('queue_items')
    .select('*')
    .order('position', { ascending: true });
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    handle: string;
    project: string;
    tech_stack?: string[];
    position?: number;
  };
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('queue_items')
    .insert({
      handle: body.handle,
      project: body.project,
      tech_stack: body.tech_stack ?? [],
      position: body.position ?? 0,
      status: 'queued',
    })
    .select()
    .single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}

export async function PATCH(req: Request) {
  const { id, ...patch } = (await req.json()) as { id: string } & Record<string, unknown>;
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('queue_items')
    .update(patch)
    .eq('id', id)
    .select()
    .single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}

export async function DELETE(req: Request) {
  const { id } = (await req.json()) as { id: string };
  const supabase = createServiceClient();
  const { error } = await supabase.from('queue_items').delete().eq('id', id);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
