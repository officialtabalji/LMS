/** @type {import('next').NextConfig} */
const nextConfig = {
    // optimizePackageImports: ['lucide-react', 'date-fns', 'lodash'] // Next.js 14+ optimizes these automatically?
    // Actually, let's just make sure we are not doing anything weird.
    // Turbopack is the main fix.
};

export default nextConfig;
