const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'i.vimeocdn.com', pathname: '/video/**' }]
  }
};

export default nextConfig;
