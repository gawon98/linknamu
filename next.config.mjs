/** @type {import('next').NextConfig} */
const nextConfig = {
  // next/image를 쓰지 않으므로 이미지 최적화 API를 꺼 둡니다.
  images: { unoptimized: true },
};

export default nextConfig;
