import type { NextConfig } from "next";

// Uploaded images are served by the backend.
const media = new URL(process.env.NEXT_PUBLIC_MEDIA_ORIGIN ?? "https://auto-gallery.amlakemoon.com");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: media.protocol === "http:" ? "http" : "https", hostname: media.hostname, port: media.port },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
