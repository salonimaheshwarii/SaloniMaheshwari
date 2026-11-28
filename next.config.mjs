/** @type {import('next').NextConfig} */
const basePath = process.env.NODE_ENV === 'production' ? '/SaloniMaheshwari' : '';

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
