import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://images.unsplash.com https://www.google-analytics.com https://www.googletagmanager.com",
      // GA4 posts hits to a REGIONAL collector (region1.google-analytics.com,
      // region2…) chosen per visitor, not to www — without the wildcard every
      // page_view is refused by CSP and analytics silently records nothing.
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://v3dl2k9r.api.sanity.io https://v3dl2k9r.apicdn.sanity.io",
      "frame-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // 90 is for website screenshots with thin type (the homepage work section), which blur at the default 75.
    qualities: [75, 90],
  },
  async redirects() {
    // The old brand domains send every path to the same path on the new domain in one hop. Both stay attached to this
    // project in Vercel, so the request reaches the app and is answered here instead of chaining through nidus.no.
    const oldHosts = ["nidus.no", "www.nidus.no", "idweb.no", "www.idweb.no"];
    const fromOldDomains = oldHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.ilyassolutions.no/:path*",
      permanent: true,
    }));
    return [
      ...fromOldDomains,
      // /priser was indexed and linked externally; the page is gone, so send
      // that traffic to the contact form rather than 404.
      {
        source: "/priser",
        destination: "/kontakt",
        permanent: true,
      },
      // The 15 industry pages and 6 town pages were one template with a word
      // swapped. They were cut; send their indexed URLs to the page that
      // covers the same search.
      {
        source: "/nettside/:path*",
        destination: "/tjenester/nettside",
        permanent: true,
      },
      {
        source: "/webutvikler/:path*",
        destination: "/webbyra-oslo",
        permanent: true,
      },
      // /tjenester/webutvikler-oslo competed with /webbyra-oslo for the same Oslo searches; one page now owns them.
      {
        source: "/tjenester/webutvikler-oslo",
        destination: "/webbyra-oslo",
        permanent: true,
      },
      // The first 15 articles (January to March 2026) brought no visits and were removed on 2026-12-11.
      // Each URL goes to the service page that covers the same search.
      { source: "/blogg/hva-koster-en-nettside", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/tegn-paa-ny-nettside", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/wordpress-vs-skreddersydd", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/vanlige-feil-med-nettsiden", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/mobiloptimalisering", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/konverteringsoptimalisering", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/webdesigntrender-2026", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/hvordan-velge-domenenavn", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/nettside-som-genererer-leads", destination: "/tjenester/nettside", permanent: true },
      { source: "/blogg/velge-riktig-webdesignbyra", destination: "/webbyra-oslo", permanent: true },
      { source: "/blogg/nettbutikk-guide", destination: "/tjenester/nettbutikk", permanent: true },
      { source: "/blogg/seo-for-nybegynnere", destination: "/tjenester/seo", permanent: true },
      { source: "/blogg/google-analytics-guide", destination: "/tjenester/seo", permanent: true },
      { source: "/blogg/google-bedriftsprofil-guide", destination: "/tjenester/seo", permanent: true },
      { source: "/blogg/sosiale-medier-for-bedrifter", destination: "/tjenester/annonsering", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/og/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // Files in public/images were served with max-age=0, so every visit re-checked every logo and picture. A day
      // fresh plus a week of stale-while-revalidate; replaced pictures already get new file names (see git history).
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/favicon.ico",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/site.webmanifest",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
