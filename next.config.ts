import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "(?:nisa-shindan|kabupokke)\\.vercel\\.app" }],
      destination: "https://kabupokke.com/:path*",
      permanent: true,
    }];
  },
};

export default nextConfig;
