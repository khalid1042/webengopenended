import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite ships WebAssembly files; Next.js must load it as an external
  // server package instead of trying to bundle it (Lab 9 pattern).
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
