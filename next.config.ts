import type { NextConfig } from "next"

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  agentRules: false,
  experimental: { agentUpgrade: false },
}

export default config
