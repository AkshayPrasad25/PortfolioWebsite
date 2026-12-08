import type { NextConfig } from "next";

/**
 * Security headers. Rationale and threat model: docs/THREAT_MODEL.md and
 * docs/SECURITY_REVIEW.md. Keep this list in sync with docs/SECURITY_CHECKLIST.md.
 *
 * CSP notes:
 * - No nonces: a nonce needs a fresh value per request, which forces dynamic
 *   rendering and breaks the prerendered (Cache Components) shell.
 * - No hashes: every page streams ~30 inline `self.__next_f.push(...)` RSC
 *   payload scripts whose contents change with every content edit and build,
 *   and headers() is evaluated before the build output exists. So
 *   script-src needs 'unsafe-inline'. Residual risk is low: there is no user
 *   input, no dangerouslySetInnerHTML and no third-party script anywhere.
 * - style-src 'unsafe-inline': React server-renders style="" attributes
 *   (~30-50 per page: CSS custom properties that drive the CSS-only motion,
 *   e.g. --delay / --node-delay / --ack / --i, plus mask-image on the hero and
 *   system-flow grids, view-timeline on section headings, view-transition-name
 *   on the header). These are content constants, never user input. JS writes
 *   through el.style (CSSOM) are not governed by CSP. Re-checked after
 *   framer-motion was removed (motion pass, 2026-12-08): still required.
 * - object-src / frame-src 'self': /resume embeds the same-origin PDF in <object>.
 * - Dev only: React needs 'unsafe-eval' for error overlays, HMR uses a websocket.
 */
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'self'",
  "frame-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const permissionsPolicy = [
  "accelerometer=()",
  "browsing-topics=()",
  "camera=()",
  "display-capture=()",
  "geolocation=()",
  "gyroscope=()",
  "hid=()",
  "magnetometer=()",
  "microphone=()",
  "payment=()",
  "serial=()",
  "usb=()",
].join(", ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Ignored by browsers over plain http (localhost); takes effect on Vercel's HTTPS.
  // No `preload`: that is a hard-to-undo commitment for a domain that doesn't exist yet.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Default is already false; pinned so it isn't switched on by accident.
  productionBrowserSourceMaps: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // "/(.*)" (not "/:path*") so the bare "/" is matched too.
      { source: "/(.*)", headers: securityHeaders },
      {
        // The resume PDF is embedded by /resume via <object>, so it must be
        // frameable by its own origin. Later rules override the same keys above.
        // The PDF gets a minimal CSP: browser PDF viewers don't need the page policy.
        source: "/resume/:file*.pdf",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
