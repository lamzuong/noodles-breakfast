import path from "node:path";
import type { NextConfig } from "next";

// Monorepo root (two levels up from apps/customer)
const repoRoot = path.resolve(process.cwd(), "../..");

const nextConfig: NextConfig = {
  turbopack: {
    root: repoRoot,
  },
  transpilePackages: ["@noodles/shared"],
};

export default nextConfig;
