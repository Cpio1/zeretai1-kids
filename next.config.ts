import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/`,
 * которую можно загрузить на любой статический хостинг.
 *
 * NEXT_PUBLIC_BASE_PATH — подпапка сайта:
 *  - GitHub Pages проекта: "/zeretai1-kids" (задаётся автоматически в .github/workflows/deploy.yml);
 *  - собственный домен или корень хостинга: пусто (значение по умолчанию).
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    // next/image без серверной оптимизации — совместимо с output: 'export'
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
