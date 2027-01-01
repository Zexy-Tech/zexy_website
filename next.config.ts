import type { NextConfig } from "next";

// Plain files in out/. Headers and redirects live in netlify.toml.
const nextConfig: NextConfig = { output: "export", images: { unoptimized: true } };

export default nextConfig;
