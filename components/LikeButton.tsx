"use client";
import React, { useState } from "react";

export default function LikeButton({ id, initialLikes = 0 }: { id: string; initialLikes?: number }) {
  const [likes, setLikes] = useState<number>(initialLikes);
  const [loading, setLoading] = useState(false);

  async function like() {
    setLoading(true);
    try {
      const res = await fetch("/api/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) setLikes(data.likes);
      else alert(data?.error || "Failed to like");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={like} disabled={loading} className="px-3 py-1 rounded border bg-white hover:bg-gray-50">
      ❤️ {likes}
    </button>
  );
}
