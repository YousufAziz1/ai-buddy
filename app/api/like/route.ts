import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const sb = supabaseServer();

  // naive increment: read -> update
  const { data: existing, error: selErr } = await sb.from("characters").select("likes").eq("id", id).single();
  if (selErr) return NextResponse.json({ error: selErr.message }, { status: 400 });

  const likes = (existing?.likes || 0) + 1;
  const { error: updErr } = await sb.from("characters").update({ likes }).eq("id", id);
  if (updErr) return NextResponse.json({ error: updErr.message }, { status: 400 });

  return NextResponse.json({ likes });
}
