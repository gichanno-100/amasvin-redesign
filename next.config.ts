import type { NextConfig } from "next";

// GitHub Pages는 "계정.github.io/저장소이름" 아래에 정적 파일만 올릴 수 있다 (.github/workflows/pages.yml에서 값을 넣는다)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isGitHubPages = basePath !== "";

const nextConfig: NextConfig = {
  ...(isGitHubPages && { output: "export", basePath }),
  // 두 기능은 정적 배포에서 지원되지 않는다
  cacheComponents: !isGitHubPages,
  partialPrefetching: !isGitHubPages,
  images: {
    unoptimized: isGitHubPages,
    remotePatterns: [{ protocol: "https", hostname: "www.amasvin.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
