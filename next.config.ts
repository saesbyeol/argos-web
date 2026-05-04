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
    // WebP only — AVIF was visibly softening the hero sky gradient and
    // façade detail at small panel sizes. WebP at q=90 holds up much
    // better on photographs without giving up much on file size.
    formats: ["image/webp"],
    // Next 16 defaults qualities to [75]. Photographic hero plates need
    // more detail retention; we allow opt-in q=90 for them.
    qualities: [75, 90],
  },
};

export default nextConfig;
