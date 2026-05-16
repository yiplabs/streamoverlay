import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function GET() {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('nda_tasks')
    .select('*')
    .order('position', { ascending: true });
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}

export async function POST(req: Request) {
  const body = (await req.json()) as { label: string; position?: number };
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('nda_tasks')
    .insert({
      label: body.label,
      position: body.position ?? 0,
      status: 'pending',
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
    .from('nda_tasks')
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
  const { error } = await supabase.from('nda_tasks').delete().eq('id', id);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
