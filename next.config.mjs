/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'hyperpc.ru' },
      { protocol: 'https', hostname: 'hyperpc.ru', pathname: '/cache/**' },
    ],
  },
};
export default nextConfig;
