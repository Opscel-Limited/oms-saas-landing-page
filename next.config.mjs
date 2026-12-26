/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            // People type this address. Temporary, so a real pricing page can take it over later.
            { source: '/pricing', destination: '/#pricing', permanent: false },
            // Same searches as the software page and older facts, so the two were merged (2026-12-26).
            { source: '/blog/job-management-software-electrical-contractors', destination: '/job-management-software-electrical-contractors', permanent: true },
        ];
    },
};

export default nextConfig;
