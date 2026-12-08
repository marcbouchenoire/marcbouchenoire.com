import type { NextConfig } from "next"

const config: NextConfig = {
  trailingSlash: false,
  cacheComponents: true,
  partialPrefetching: false,
  agentRules: false,
  images: {
    imageSizes: [32, 48, 64, 96, 128, 150, 256, 300, 384],
    qualities: [75, 95]
  },
  experimental: {
    inlineCss: true,
    agentUpgrade: false,
    agentFeedback: false
  },
  async redirects() {
    return [
      {
        source: "/projects/symbolist/:path*",
        destination: "https://symbolist.marcbouchenoire.com/:path*",
        permanent: true
      },
      {
        source: "/projects/typometer/:path*",
        destination: "https://typometer.marcbouchenoire.com/:path*",
        permanent: true
      },
      {
        source: "/projects/dimmmensions/:path*",
        destination: "https://dimmmensions.marcbouchenoire.com/:path*",
        permanent: true
      }
    ]
  }
}

export default config
