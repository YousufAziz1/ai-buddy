import { CharacterSVG } from "@/components/CharacterSVG";
import ShareButton from "@/components/ShareButton";
import { supabaseServer } from "@/lib/supabaseServer";
import { Character } from "@/lib/types";
import { notFound } from "next/navigation";

export default async function CharacterPage({ params }: { params: { id: string } }) {
  const sb = supabaseServer();
  const { data, error } = await sb
    .from("characters")
    .select("id, shape, color, face, mood, skill, accessories, likes")
    .eq("id", params.id)
    .single();

  if (error || !data) return notFound();

  const c = data as Character & { likes?: number };
  const url = `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/character/${data.id}`;

  return (
    <div className="min-h-screen p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Your AI Buddy</h1>
      <CharacterSVG shape={c.shape} color={c.color} face={c.face} accessories={c.accessories} mood={c.mood} skill={c.skill} />
      <div className="mt-4 flex gap-3 items-center">
        <ShareButton url={url} />
        <span className="text-sm text-gray-600">Mood: {c.mood ?? "-"} • Skill: {c.skill ?? "-"}</span>
      </div>
    </div>
  );
}
