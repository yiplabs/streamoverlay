import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function PATCH(req: Request) {
  const patch = (await req.json()) as Record<string, unknown>;
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('stream_state')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', 1)
    .select()
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}
