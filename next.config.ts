import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "nisa-shindan\\.vercel\\.app" }],
      destination: "https://kabupokke.vercel.app/:path*",
      permanent: true,
    }];
  },
};

export default nextConfig;
