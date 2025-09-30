"use client";
import React, { useMemo, useState } from "react";
import { CharacterSVG } from "@/components/CharacterSVG";
import { Accessories, Character, Color, Face, Shape } from "@/lib/types";
import { useRouter } from "next/navigation";

const shapes: Shape[] = ["circle", "square", "blob"];
const colors: Color[] = ["blue", "pink", "green"];
const faces: Face[] = ["happy", "sad", "surprised"];

export default function BuilderPage() {
  const router = useRouter();
  const [shape, setShape] = useState<Shape>("circle");
  const [color, setColor] = useState<Color>("blue");
  const [face, setFace] = useState<Face>("happy");
  const [accessories, setAccessories] = useState<Accessories>({ hat: false, glasses: false });
  const [mood, setMood] = useState<string>("");
  const [skill, setSkill] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [evolving, setEvolving] = useState(false);

  const characterPreview = useMemo(() => ({ shape, color, face, accessories, mood, skill }), [shape, color, face, accessories, mood, skill]);

  async function evolve() {
    setEvolving(true);
    try {
      const res = await fetch("/api/evolve", { method: "POST" });
      const data = await res.json();
      setMood(data.mood);
      setSkill(data.skill);
    } finally {
      setEvolving(false);
    }
  }

  async function saveCharacter() {
    setSaving(true);
    try {
      const body: Character = { shape, color, face, mood, skill, accessories } as Character;
      const res = await fetch("/api/characters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data?.id) {
        router.push(`/character/${data.id}`);
      } else {
        alert(data?.error || "Failed to save character");
      }
    } catch (e: any) {
      alert(e?.message || "Failed to save character");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Build Your AI Buddy</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <CharacterSVG {...characterPreview} />
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="font-semibold mb-2">Body Shape</h2>
            <div className="flex gap-2">
              {shapes.map((s) => (
                <button
                  key={s}
                  onClick={() => setShape(s)}
                  className={`px-3 py-2 rounded border ${shape === s ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-2">Color</h2>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`px-3 py-2 rounded border ${color === c ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-2">Face</h2>
            <div className="flex gap-2">
              {faces.map((f) => (
                <button
                  key={f}
                  onClick={() => setFace(f)}
                  className={`px-3 py-2 rounded border ${face === f ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-2">Accessories</h2>
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={!!accessories.hat}
                onChange={(e) => setAccessories((a) => ({ ...a, hat: e.target.checked }))}
              />
              Hat
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={!!accessories.glasses}
                onChange={(e) => setAccessories((a) => ({ ...a, glasses: e.target.checked }))}
              />
              Glasses
            </label>
          </div>

          <div className="flex gap-3">
            <button onClick={evolve} className="px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-50" disabled={evolving}>
              {evolving ? "Evolving..." : "Evolve with AI"}
            </button>
            <button onClick={saveCharacter} className="px-4 py-2 rounded bg-green-600 text-white disabled:opacity-50" disabled={saving}>
              {saving ? "Saving..." : "Save & Share"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
