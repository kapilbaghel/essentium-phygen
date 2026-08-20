/** @type {import('next').NextConfig} */
const nextConfig = {
  // reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
    ],
  },
};

export default nextConfig;


