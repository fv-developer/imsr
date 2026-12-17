import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const repoBasePath =
  process.env.PAGES_BASE_PATH ??
  (repoName ? `/${repoName}` : "/new-imsr-website");

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  trailingSlash: isGithubPages ? true : undefined,
  basePath: isGithubPages && repoBasePath ? repoBasePath : undefined,
  assetPrefix: isGithubPages && repoBasePath ? `${repoBasePath}/` : undefined,
  allowedDevOrigins: ["192.168.6.169", "localhost"],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
