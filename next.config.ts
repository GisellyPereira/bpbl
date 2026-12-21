import type { NextConfig } from "next";

const SITE_OFICIAL = "https://bpbl.ma.gov.br";
const api = process.env.BPBL_API_URL;

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [...new Set([SITE_OFICIAL, api].filter(Boolean) as string[])].map(
      (url) => new URL(`${new URL(url).pathname.replace(/\/+$/, "")}/uploads/**`, url),
    ),
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
