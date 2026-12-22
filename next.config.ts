import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'
const { protocol, hostname, port } = new URL(apiUrl)

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: false,
    // Only needed when the API runs on localhost during development
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== 'production',
    remotePatterns: [
      {
        protocol: protocol.replace(':', '') as 'http' | 'https',
        hostname,
        port: port || undefined,
      },
    ],
  },
};

export default nextConfig;
