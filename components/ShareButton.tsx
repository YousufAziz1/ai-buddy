"use client";
import React from "react";

export default function ShareButton({ url }: { url: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied!");
    } catch (e) {
      alert("Failed to copy");
    }
  }
  return (
    <button onClick={copy} className="px-3 py-2 rounded bg-blue-600 text-white">
      Share
    </button>
  );
}
