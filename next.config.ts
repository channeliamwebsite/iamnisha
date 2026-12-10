import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All photography is served by Cloudinary, which resizes and picks AVIF/WebP itself.
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
  },
};

export default nextConfig;
