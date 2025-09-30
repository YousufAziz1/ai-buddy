import type { NextConfig } from "next";

// Extend type to include `turbopack.root` which isn't in NextConfig TS typing yet.
type NextConfigWithTurbopack = NextConfig & { turbopack?: { root?: string } };

const nextConfig: NextConfigWithTurbopack = {
  turbopack: {
    // Ensure Turbopack uses this project as the root, avoiding multi-lockfile warnings
    root: __dirname,
  },
};

export default nextConfig;
