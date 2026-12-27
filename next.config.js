/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        mode: process.env.NODE_ENV,
    },
    compress: true,
    experimental: {
        optimizePackageImports: ['date-fns'],
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60 * 60 * 24 * 365,
    },
    // Enable Turbopack (now stable)
    turbopack: {
        rules: {
            '*.svg': {
                loaders: ['@svgr/webpack'],
                as: '*.js',
            },
        },
    },
    async redirects() {
        return [
            {
                source: '/graveyard.json',
                destination: '/api/graveyard',
                permanent: true,
            },
        ];
    },
};

module.exports = nextConfig;
