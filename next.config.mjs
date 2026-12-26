import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const staticExport = process.env.STATIC_EXPORT === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy-URL der alten statischen Demo → Enterprise-Demo (nur `next dev`; im Static Export ersetzt
      // experience.html selbst die alte Seite, siehe src/app/experience/page.tsx).
      { source: '/experience.html', destination: '/experience/', permanent: false },
    ];
  },
  // Nur `next dev`: statische Marketing-Unterseiten (Ordner mit index.html aus public/) erreichbar machen.
  // Auf GitHub Pages liefert der Host index.html selbst aus; im Static Export werden Rewrites nicht genutzt.
  ...(staticExport
    ? {}
    : {
        async rewrites() {
          return {
            // KI-FAQ: Worker erlaubt per CORS nur dppflash.de; lokal deshalb serverseitig durchreichen.
            beforeFiles: [{ source: '/api/faq-chat', destination: 'https://dppflash-faq-chat.kontakt-e16.workers.dev' }],
            fallback: [
              { source: '/:section(blog|pricing|ueber-uns|karriere|plattform)', destination: '/:section/index.html' },
              {
                source: '/:section(blog|pricing|ueber-uns|karriere|plattform)/:rest*',
                destination: '/:section/:rest*/index.html',
              },
            ],
          };
        },
      }),
  // Eigener Build-Ordner für den Export, damit ein parallel laufendes `next dev` (.next) nicht kollidiert.
  ...(staticExport ? { output: 'export', trailingSlash: true, distDir: '.next-export' } : {}),
  outputFileTracingRoot: path.join(__dirname),
  typescript: {
    // Legacy Supabase repos, sample DPP route builds independently
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: staticExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.join(__dirname, 'src');
    return config;
  },
};

export default nextConfig;
