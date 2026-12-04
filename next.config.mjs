/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "opengraph.githubassets.com" },
    ],
  },
}

export default nextConfig
