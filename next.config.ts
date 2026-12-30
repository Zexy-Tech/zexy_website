import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  redirects: async () => [
    // The creator app shares profiles as zexy.live/@username
    { source: "/@:username", destination: "https://fan.zexy.live/creator/:username", permanent: false },
    { source: "/privacy", destination: "/privacy-policy", permanent: true },
    { source: "/terms", destination: "/terms-of-service", permanent: true },
  ],
};

export default nextConfig;
