import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Make sure the private resume PDF is bundled with the routes that serve it when deployed.
  outputFileTracingIncludes: {
    "/resume/file": ["./private/**/*"],
    "/resume/download": ["./private/**/*"],
  },
};

export default nextConfig;
