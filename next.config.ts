import path from "path";
import type { NextConfig } from "next";
import { fileURLToPath } from "url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: currentDirectory,
  devIndicators: false,
};

export default nextConfig;