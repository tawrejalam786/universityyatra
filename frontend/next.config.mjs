/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const studyAbroadCountries = [
      'usa', 'canada', 'uk', 'germany', 'australia',
      'ireland', 'france', 'uae', 'russia', 'new-zealand',
      'japan', 'singapore',
    ];
    return [
      { source: '/contact', destination: '/contact-us', permanent: true },
      { source: '/career-counselling', destination: '/student-services/career-counselling', permanent: true },
      { source: '/admission-application-support', destination: '/student-services/admission-application-support', permanent: true },
      { source: '/addmission-application', destination: '/student-services/admission-application-support', permanent: true },
      { source: '/addmission-application-support', destination: '/student-services/admission-application-support', permanent: true },
      { source: '/scholarship-finalcial', destination: '/scholarship-financial', permanent: true },
      { source: '/study-abroad/study-in-new-japan', destination: '/study-abroad/study-in-japan', permanent: true },
      { source: '/study-abroad/study-in-new-singapore', destination: '/study-abroad/study-in-singapore', permanent: true },
      { source: '/study-in-new-japan', destination: '/study-abroad/study-in-japan', permanent: true },
      { source: '/study-in-new-singapore', destination: '/study-abroad/study-in-singapore', permanent: true },
      ...studyAbroadCountries.map((country) => ({
        source: `/study-in-${country}`,
        destination: `/study-abroad/study-in-${country}`,
        permanent: true,
      })),
      ...studyAbroadCountries.map((country) => ({
        source: `/study-in-${country}/:guide`,
        destination: `/study-abroad/study-in-${country}/:guide`,
        permanent: true,
      })),
    ];
  },
  // Disable React Compiler for production builds (memory intensive)
  reactCompiler: false,
  
  // Empty Turbopack config to silence warning in dev mode
  turbopack: {},
  
  // Optimize for limited build resources
  experimental: {
    // Reduce worker count to limit memory usage
    workerThreads: false,
    cpus: 1,
  },
  
  // Disable source maps in production to save memory
  productionBrowserSourceMaps: false,
  
  // Webpack optimizations for limited memory (production only)
  webpack: (config, { isServer }) => {
    // Limit memory usage during build
    config.optimization = {
      ...config.optimization,
      minimize: true,
    };
    
    return config;
  },
  
  images: {
    // Vercel returns OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED for uncached
    // image variants. Serve public assets directly instead of using /_next/image.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },
};

export default nextConfig;
