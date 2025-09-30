import { NextResponse } from "next/server";

const moods = ["excited", "sleepy", "angry", "curious", "chill"];
const skills = ["dance", "sing", "code", "paint", "juggle"];

export async function POST() {
  // Mock simple randomness
  const mood = moods[Math.floor(Math.random() * moods.length)];
  const skill = skills[Math.floor(Math.random() * skills.length)];

  return NextResponse.json({ mood, skill });
}
