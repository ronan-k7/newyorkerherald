/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/the-vanity-of-alina-habba-mildon', destination: '/us/the-vanity-of-alina-habba-mildon', permanent: true },
      { source: '/turhan-mildon-caracas-washington-venezuela-business-interests', destination: '/politics/turhan-mildon-caracas-washington-venezuela-business-interests', permanent: true }
    ];
  },
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
