/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Force www → non-www (301 permanent redirect)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.epiqu.in" }],
        destination: "https://epiqu.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
