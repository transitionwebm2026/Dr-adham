/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static HTML/CSS/JS output in /out - ready to upload to Hostinger (public_html).
  output: "export",
  // /ar/services -> /ar/services/index.html (works on any static host / Apache without rewrites)
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
