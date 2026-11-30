import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/`,
 * которую можно загрузить на любой статический хостинг.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // next/image без серверной оптимизации — совместимо с output: 'export'
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
