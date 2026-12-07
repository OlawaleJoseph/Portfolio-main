import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// This machine's LAN addresses, so a phone on the same Wi-Fi gets a working dev site. Without them Next
// blocks its dev assets for that origin, the page never hydrates and forms fall back to plain POSTs.
const lanHosts = Object.values(networkInterfaces())
  .flat()
  .filter((a) => a && a.family === "IPv4" && !a.internal)
  .map((a) => a!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: lanHosts,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: { root: __dirname },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
