import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The workspace is on TypeScript 7 (native); Next's in-process compiler
    // API integration requires TS 6, so use the TS CLI for type checking.
    useTypeScriptCli: true,
  },
};

export default nextConfig;
