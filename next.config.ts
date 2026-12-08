import type { NextConfig } from "next";

const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const apiBaseUrl = (configuredApiUrl || "http://localhost:4000/api/").replace(
  /\/+$/,
  "",
);

// Baseline hardening for every response. The CSP below deliberately sets only the
// directives that cannot break Next.js inline bootstrap scripts (clickjacking,
// <base> injection, plugins, form targets). A full script-src policy needs
// per-request nonces and is a separate piece of work.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // Resizing/re-encoding is delegated to Cloudinary through a custom loader, so
    // `sizes` on <Image> really changes the bytes downloaded (see lib/imageLoader.ts).
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
  },
  async rewrites() {
    return [
      // Refresh and logout must use /api/auth because the backend deliberately
      // scopes its refresh cookie to Path=/api/auth.
      {
        source: "/api/auth/:path*",
        destination: `${apiBaseUrl}/auth/:path*`,
      },
      {
        source: "/api/backend/:path*",
        destination: `${apiBaseUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
