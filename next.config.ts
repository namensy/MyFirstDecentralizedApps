import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "coin-images.coingecko.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
  // เกิด Error `next/image` Un-configured Host เพราะ NextJS ไม่ต้องการให้ใส่ URL รูปภาพที่ไม่รู้ที่มาหรือจาก Hostname อื่น เราจำเป็นต้อง Config แบบนี้ก่อน โดยดู
  // จาก path ของ ไฟล์รูปภาพและ Config ตามนั้น
};

export default nextConfig;
