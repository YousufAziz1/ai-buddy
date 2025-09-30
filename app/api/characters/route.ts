import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { Character } from "@/lib/types";

export async function POST(req: Request) {
  const payload = (await req.json()) as Character;
  const sb = supabaseServer();

  const { data, error } = await sb
    .from("characters")
    .insert({
      shape: payload.shape,
      color: payload.color,
      face: payload.face,
      mood: payload.mood || null,
      skill: payload.skill || null,
      accessories: payload.accessories || null,
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ id: data?.id });
}
