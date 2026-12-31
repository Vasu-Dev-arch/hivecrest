import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The product index lives on the home page. Temporary, in case it earns its own page.
  redirects() {
    return [
      { source: "/products", destination: "/#products", permanent: false },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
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
