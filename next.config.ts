import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Only bundle the specific icons used, not the entire icon libraries
    optimizePackageImports: ["react-icons", "lucide-react"],
  },
  images: {
    // Serve AVIF first (best compression), then WebP — browser picks what it supports
    formats: ['image/avif', 'image/webp'],
    // Standard device breakpoints for responsive srcsets
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Sizes for images that don't fill the full viewport
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // All quality values used across the site
    qualities: [25, 50, 75, 85, 90, 95, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/services/uk-company-formation',
        destination: '/services/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/fr/services/uk-company-formation',
        destination: '/fr/services/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/services/uk-company-formation-non-residents',
        destination: '/services/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/fr/services/uk-company-formation-non-residents',
        destination: '/fr/services/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/fr/countries/france/uk-company-formation',
        destination: '/countries/france/uk-company-formation',
        permanent: true,
      },
      {
        source: '/fr/countries/india/uk-company-formation',
        destination: '/countries/india/uk-company-formation',
        permanent: true,
      },
      {
        source: '/fr/countries/germany/uk-company-formation',
        destination: '/countries/germany/uk-company-formation',
        permanent: true,
      },
      {
        source: '/fr/countries/iraq/uk-company-formation',
        destination: '/countries/iraq/uk-company-formation',
        permanent: true,
      },
      {
        source: '/blog/uk-company-formation-from-abroad',
        destination: '/blog/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/fr/blog/uk-company-formation-from-abroad',
        destination: '/blog/uk-company-formation-for-non-residents',
        permanent: true,
      },
      {
        source: '/fr/blog/:path*',
        destination: '/blog/:path*',
        permanent: true,
      },
      {
        source: '/services/companies-house-verification',
        destination: '/services/companies-house-identity-verification',
        permanent: true,
      },
      {
        source: '/fr/services/companies-house-verification',
        destination: '/fr/services/companies-house-identity-verification',
        permanent: true,
      },
      {
        source: '/services/uk-accounting-services',
        destination: '/services/uk-accounting-non-residents',
        permanent: true,
      },
      {
        source: '/fr/services/uk-accounting-services',
        destination: '/fr/services/uk-accounting-non-residents',
        permanent: true,
      },
      {
        source: '/services/fintech-banking-guidance',
        destination: '/resources/uk-business-banking-readiness-assessment',
        permanent: true,
      },
      {
        source: '/fr/services/fintech-banking-guidance',
        destination: '/fr/resources/uk-business-banking-readiness-assessment',
        permanent: true,
      },
      {
        source: '/uk-nominee-director-service',
        destination: '/services/uk-nominee-director-service',
        permanent: true,
      },
      {
        source: '/fr/uk-nominee-director-service',
        destination: '/fr/services/uk-nominee-director-service',
        permanent: true,
      },
      {
        source: '/buy-shelf-company-uk',
        destination: '/services/buy-shelf-company-uk',
        permanent: true,
      },
      {
        source: '/fr/buy-shelf-company-uk',
        destination: '/fr/services/buy-shelf-company-uk',
        permanent: true,
      },
      {
        source: '/ar/uk-company-formation-iraq',
        destination: '/countries/iraq/uk-company-formation',
        permanent: true,
      },
      {
        source: '/uk-company-formation-iraq',
        destination: '/countries/iraq/uk-company-formation',
        permanent: true,
      },
      {
        source: '/countries_/germany/uk-company-formation',
        destination: '/countries/germany/uk-company-formation',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
