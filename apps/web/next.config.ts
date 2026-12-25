import bundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

// 스토리지(public) 호스트에서 이미지를 불러오도록 허용한다.
// 로컬 MinIO/S3Mock 기준값이며, 클라우드 이전 시 이 host만 교체하면 된다.
const assetBase = process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "http://localhost:9000/demoday";
const assetUrl = new URL(assetBase);

const nextConfig: NextConfig = {
  // 워크스페이스 패키지(데이터 레이어 @repo/db, 디자인 시스템 @repo/sds)를
  // 소스 그대로 소비하므로 Next 번들에서 트랜스파일한다.
  transpilePackages: ["@repo/db", "@repo/sds"],
  images: {
    remotePatterns: [
      {
        protocol: assetUrl.protocol.replace(":", "") as "http" | "https",
        hostname: assetUrl.hostname,
        port: assetUrl.port || undefined,
        pathname: "/**",
      },
    ],
  },

  // ── 후일 별도 백엔드(apps/api)를 둘 경우 여기서 프록시를 연결한다 ──
  // async rewrites() {
  //   return [
  //     { source: "/api/:path*", destination: "http://localhost:4000/:path*" },
  //   ];
  // },
};

// ANALYZE=true 로 빌드하면 번들 구성 리포트(HTML)를 생성한다. (`pnpm --filter web analyze`)
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
  openAnalyzer: false,
});

export default withBundleAnalyzer(nextConfig);
