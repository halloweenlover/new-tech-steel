
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  reactStrictMode: true,
  trailingSlash: true,
  htmlLimitedBots: /.*/,

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'source.unsplash.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'media.istockphoto.com' },
      { protocol: 'https', hostname: 'cpimg.tistatic.com' },
    ],
  },

  webpack: (config) => {
    config.snapshot = {
      ...(config.snapshot || {}),
      managedPaths: [/^(.+?[\\/]node_modules[\\/])((?!next).)*$/],
    };
    return config;
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google.com https://www.gstatic.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "frame-src 'self' https://www.google.com",
              "img-src 'self' data: https:",
              "connect-src 'self' http://localhost:5000 http://127.0.0.1:5000 https://api.newtechsteels.com https://www.google-analytics.com https://analytics.google.com https://www.google.com https://stats.g.doubleclick.net",
            ].join('; '),
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://127.0.0.1:5003/api/:path*',
      },
      {
        source: '/uploads/:path*',
        destination: 'http://127.0.0.1:5003/uploads/:path*',
      },
    ];
  },

  async redirects() {
    return [
      { source: '/contact.php', destination: '/contact', permanent: true },
      { source: '/career.php', destination: '/career', permanent: true },
      { source: '/about.php', destination: '/about', permanent: true },
      { source: '/gallery.php', destination: '/gallery', permanent: true },
      { source: '/blog-4.php', destination: '/blogs', permanent: true },
      { source: '/blog.php', destination: '/blogs', permanent: true },

      { source: '/index.php', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/digital-marketing-agency', destination: '/', permanent: true },
      { source: '/get-quote', destination: '/', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'trk', value: 'public_post-text' }], destination: '/', permanent: true },
      { source: '/blog-6.php', destination: '/blogs', permanent: true },
    ];
  },
};

export default nextConfig;
