import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@el-secreto/config',
    '@el-secreto/content',
    '@el-secreto/types',
    '@el-secreto/ui',
    '@el-secreto/validation',
  ],
};

export default nextConfig;
