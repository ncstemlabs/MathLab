import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allow the preview proxy hostname to load dev resources (development only).
  allowedDevOrigins: [
    "pv-8f4184aee131-agent37-f929e184-7792-433c-9848-82586edd13bf.freebuff.site",
  ],
};

export default nextConfig;
