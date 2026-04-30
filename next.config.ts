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
    // Next 16 defaults qualities to [75]. Photographic hero plates need
    // more detail retention — AVIF at q=75 visibly smooths edges. We add
    // 90 so the hero photograph and the divisions previews can opt up
    // explicitly via `quality={90}`.
    qualities: [75, 90],
  },
};

export default nextConfig;
