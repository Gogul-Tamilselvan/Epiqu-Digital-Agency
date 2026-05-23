/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Useful since they are moving from Vite where everything was standard img tags
  }
};

export default nextConfig;
