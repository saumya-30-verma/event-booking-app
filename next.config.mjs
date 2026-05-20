/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['172.16.2.3'],

  images: {
    domains: ["images.unsplash.com"],
  },
};

export default nextConfig;
