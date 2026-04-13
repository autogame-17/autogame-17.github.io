import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // If deploying to a subpath, uncomment and set basePath
  // basePath: "/autogame-17.github.io",
};

export default nextConfig;
