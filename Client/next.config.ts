import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://tagmanager.google.com https://www.google.com https://www.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://tagmanager.google.com",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com",
      "frame-src 'self' https://www.googletagmanager.com",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Pin the project root: a second package-lock.json in the parent folder made Turbopack pick the wrong root
  turbopack: { root: __dirname },
  // Allow images from your backend and external services
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: 'https', hostname: '**.netlify.app' },
      { protocol: 'https', hostname: 'i.ibb.co' },
      { protocol: 'https', hostname: 'ibb.co' },
      // Add your Render backend hostname here after deploying:
      // { protocol: 'https', hostname: 'mailstora-server.onrender.com' },
    ],
  },

  // Keep utility areas out of search results. A noindex header (not a robots.txt block) is used,
  // because search engines must be able to fetch a URL to see that it should be dropped.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, noimageindex' }];
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/Email_Template', headers: noindex },
      { source: '/Email_Template/:path*', headers: noindex },
      { source: '/Email_Template_Index/:path*', headers: noindex },
      { source: '/checkout/:path*', headers: noindex },
    ];
  },

  async redirects() {
    return [
      {
        source: '/portfolio/investment-programes-passport-legacy/',
        destination: '/portfolio/investment-programs-passport-legacy/',
        statusCode: 301,
      },
      {
        source: '/portfolio/investment-programes/',
        destination: '/portfolio/investment-programs-passport-legacy/',
        statusCode: 301,
      },
      { source: '/portfolio/black-friday-sale-email/', destination: '/portfolio/e-commerce-seasonal-promo/', statusCode: 301 },
      { source: '/portfolio/black-friday-sale-email', destination: '/portfolio/e-commerce-seasonal-promo/', statusCode: 301 },
      { source: '/portfolio/fashion-new-collection-launch-email/', destination: '/portfolio/e-commerce-seasonal-promo/', statusCode: 301 },
      { source: '/portfolio/fashion-new-collection-launch-email', destination: '/portfolio/e-commerce-seasonal-promo/', statusCode: 301 },
      { source: '/portfolio/professional-html-email-signature/', destination: '/portfolio/professional-html-email-signature-for-insurance-agent/', statusCode: 301 },
      { source: '/portfolio/professional-html-email-signature', destination: '/portfolio/professional-html-email-signature-for-insurance-agent/', statusCode: 301 },
      { source: '/portfolio/abandoned-cart-recovery-email/', destination: '/portfolio/klaviyo-abandoned-cart-recovery-flow/', statusCode: 301 },
      { source: '/portfolio/abandoned-cart-recovery-email', destination: '/portfolio/klaviyo-abandoned-cart-recovery-flow/', statusCode: 301 },
      { source: '/portfolio/order-confirmation-transactional-email/', destination: '/portfolio/equipple-transactional-notification-email/', statusCode: 301 },
      { source: '/portfolio/order-confirmation-transactional-email', destination: '/portfolio/equipple-transactional-notification-email/', statusCode: 301 },
      { source: '/portfolio/saas-welcome-onboarding-email/', destination: '/portfolio/klaviyo-welcome-series-automation/', statusCode: 301 },
      { source: '/portfolio/saas-welcome-onboarding-email', destination: '/portfolio/klaviyo-welcome-series-automation/', statusCode: 301 },
      { source: '/portfolio/weekly-marketing-newsletter-email/', destination: '/newsletter-email-templates/', statusCode: 301 },
      { source: '/portfolio/weekly-marketing-newsletter-email', destination: '/newsletter-email-templates/', statusCode: 301 },
      { source: '/blog/why-your-emails-land-in-spam-and-what-to-do-about-it/', destination: '/blog/why-emails-go-to-spam/', statusCode: 301 },
      { source: '/blog/why-your-emails-land-in-spam-and-what-to-do-about-it', destination: '/blog/why-emails-go-to-spam/', statusCode: 301 },
      // Merged service pages (duplicate intent) point to the page that now covers them
      { source: '/psd-to-html-email/', destination: '/figma-to-html-email/', permanent: true },
      { source: '/responsive-email-template-design/', destination: '/html-email-template-development/', permanent: true },
      { source: '/email-design/', destination: '/html-email-design/', permanent: true },
      { source: '/html-email-template-design/', destination: '/html-email-design/', permanent: true },
      { source: '/email-template-design/', destination: '/html-email-design/', permanent: true },
      { source: '/company-email-signature-deployment/', destination: '/html-email-signature-design/', permanent: true },
      { source: '/process/', destination: '/', permanent: true },
      { source: '/zoho-campaigns-email-templates/', destination: '/html-email-template-development/', permanent: true },
      // trailingSlash makes the opengraph file route 404. This URL serves the real 1200×630 image.
      { source: '/opengraph-image', destination: '/images/og/mailstora-og.jpg', permanent: true },
      { source: '/opengraph-image/', destination: '/images/og/mailstora-og.jpg', permanent: true },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          // Proxy requests that have a file extension directly to the backend
          // This keeps the URL as mailstora.com while streaming the image directly
          source: '/Email_Template/:path([^/]+\\.[a-zA-Z0-9]+)',
          destination: `${process.env.NEXT_PUBLIC_API_URL}/Email_Template/:path`,
        },
        {
          source: '/Email_Template/:folder*/:file([^/]+\\.[a-zA-Z0-9]+)',
          destination: `${process.env.NEXT_PUBLIC_API_URL}/Email_Template/:folder*/:file`,
        }
      ],
      afterFiles: [],
      fallback: [
        {
          source: '/Email_Template/:path*',
          destination: '/Email_Template_Index/:path*',
        },
      ],
    };
  },

  // Required for Netlify's Next.js adapter
  output: 'standalone',
};

export default nextConfig;
