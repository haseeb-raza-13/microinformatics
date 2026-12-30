import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./src/constants/images";

const nextConfig: NextConfig = {
  // Reads its own data files, so it must not be bundled.
  serverExternalPackages: ["pdfkit"],
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ hostname })),
  },
  // Disable x-powered-by header
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Ignored on plain http, so local development is unaffected.
          { key: "Strict-Transport-Security", value: "max-age=15552000" },
        ],
      },
    ];
  },
  // Compress responses
  compress: true,
};

export default nextConfig;
