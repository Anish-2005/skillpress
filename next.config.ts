import type { NextConfig } from "next"
import { siteOrigin } from "./lib/site"

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "skillpress-umber\\.vercel\\.app" }],
      destination: `${siteOrigin}/:path*`,
      permanent: true,
    }]
  },
}

export default config
