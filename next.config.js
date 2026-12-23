const isDev = process.env.NODE_ENV === "development";

// What a page may load and where it may send data. The inline scripts are the
// ones Next.js and the theme need on pages that are prepared in advance.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        // Only our own Cloudinary account, so nobody else can use up the quota.
        pathname: "/dcub9lrfu/**",
      },
    ],
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        // No other website may show this one in a frame, so nobody can trick
        // the admin into clicking something in the dashboard.
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
    {
      // Not for the resume, because some browsers then can't show the PDF.
      source: "/((?!api/|resume.pdf).*)",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
      ],
    },
  ],
};

module.exports = nextConfig;
