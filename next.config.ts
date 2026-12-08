import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add your image host here (e.g. Cloudinary) when you upload real decor photos
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
