import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the legacy site's brand logos through next/image's optimizer.
    // TODO(asset): replace with high-quality SVGs from each brand's press kit,
    // at which point this remote pattern can be removed.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.argoshellas.rs",
        pathname: "/img_argos_one_page/**",
      },
      {
        protocol: "https",
        hostname: "argoshellas.rs",
        pathname: "/img_argos_one_page/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
