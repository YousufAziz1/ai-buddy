import { CharacterSVG } from "@/components/CharacterSVG";
import LikeButton from "@/components/LikeButton";
import { supabaseServer } from "@/lib/supabaseServer";

export default async function CommunityPage() {
  const sb = supabaseServer();
  const { data = [] } = await sb
    .from("characters")
    .select("id, shape, color, face, mood, skill, accessories, likes")
    .order("likes", { ascending: false })
    .limit(100);

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Community</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((c: any) => (
          <div key={c.id} className="rounded border p-4 bg-white">
            <CharacterSVG shape={c.shape} color={c.color} face={c.face} accessories={c.accessories} mood={c.mood} skill={c.skill} />
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-gray-700">Mood: {c.mood ?? "-"} • Skill: {c.skill ?? "-"}</div>
              <LikeButton id={c.id} initialLikes={c.likes ?? 0} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
