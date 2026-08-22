import type { NextConfig } from "next";

const productionCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.tiktok.com https://www.tiktokcdn.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.tiktokcdn.com https://*.tiktokcdn-us.com https://www.tiktok.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.groq.com https://www.tiktok.com https://*.tiktok.com",
  "media-src 'self' blob: https://*.tiktokcdn.com https://*.tiktokcdn-us.com",
  "frame-src 'self' https://www.tiktok.com https://www.tiktokw.us",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    const headers = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];

    if (process.env.NODE_ENV === "production") {
      headers.push(
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: productionCsp },
      );
    }

    return [{ source: "/:path*", headers }];
  },
};

export default nextConfig;
