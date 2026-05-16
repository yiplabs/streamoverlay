import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function PATCH(req: Request) {
  const { platform, ...patch } = (await req.json()) as {
    platform: string;
  } & Record<string, unknown>;
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('social_counts')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('platform', platform)
    .select()
    .single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}
