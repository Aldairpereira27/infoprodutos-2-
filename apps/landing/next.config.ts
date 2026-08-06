import type { NextConfig } from 'next';

/**
 * transpilePackages e necessario porque os pacotes internos do monorepo
 * (packages/*) sao consumidos como fonte TypeScript, sem build proprio.
 * Nenhuma outra configuracao aqui deve depender de recursos exclusivos
 * de uma hospedagem especifica (ver docs/DEPLOYMENT.md).
 */
const nextConfig: NextConfig = {
  transpilePackages: [
    '@el-secreto/analytics',
    '@el-secreto/attribution',
    '@el-secreto/config',
    '@el-secreto/content',
    '@el-secreto/types',
    '@el-secreto/ui',
    '@el-secreto/validation',
  ],
};

export default nextConfig;
