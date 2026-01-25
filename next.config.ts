import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',      // 静的ファイルとして書き出す設定
  images: {
    unoptimized: true,   // 画像最適化をオフ（GitHub Pages用）
  },
  // あなたのリポジトリ名に合わせてパスを調整します
  basePath: '/belgium-league-tracker', 
  assetPrefix: '/belgium-league-tracker',
};

export default nextConfig;