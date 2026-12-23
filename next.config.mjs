/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            // People type this address. Temporary, so a real pricing page can take it over later.
            { source: '/pricing', destination: '/#pricing', permanent: false },
        ];
    },
};

export default nextConfig;
