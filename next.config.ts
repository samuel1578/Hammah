import type { NextConfig } from "next";

const LEGACY_PRODUCTION_HOST = "slhammah.vercel.app";
const PRODUCTION_ORIGIN = "https://www.hammah.store";

// Media is served from the Cloudflare R2 public bucket configured in env.
const R2_PUBLIC_HOST = process.env.CLOUDFLARE_R2_PUBLIC_BASE_URL
  ? new URL(process.env.CLOUDFLARE_R2_PUBLIC_BASE_URL).hostname
  : null;

const nextConfig: NextConfig = {
  // The retired deployment host must never serve the site again (duplicate-host
  // risk). Scoped to this exact hostname only — every other *.vercel.app
  // preview deployment is unaffected. Pathname and query string are preserved.
  redirects: async () => [
    {
      source: "/",
      has: [{ type: "host", value: LEGACY_PRODUCTION_HOST }],
      destination: `${PRODUCTION_ORIGIN}/`,
      permanent: true,
    },
    {
      source: "/:path*",
      has: [{ type: "host", value: LEGACY_PRODUCTION_HOST }],
      destination: `${PRODUCTION_ORIGIN}/:path*`,
      permanent: true,
    },
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pixieset.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      ...(R2_PUBLIC_HOST
        ? [{ protocol: "https" as const, hostname: R2_PUBLIC_HOST }]
        : []),
    ],
  },
};

export default nextConfig;
