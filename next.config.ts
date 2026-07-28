import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  assetPrefix: './',
  allowedDevOrigins: ['*.tunnelmole.net', '*.loca.lt']
};

export default nextConfig;
