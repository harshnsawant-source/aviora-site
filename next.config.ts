import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so the stray up-tree package-lock.json
  // doesn't get picked as the root (silences the multiple-lockfiles warning).
  turbopack: { root: __dirname },
};

export default nextConfig;
