/** @type {import('next').NextConfig} */

// "" for a user site / custom domain, "/<repo>" for a GitHub Pages project site.
const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');
const basePath = raw ? `/${raw}` : '';

const nextConfig = {
  // Static HTML export: required for GitHub Pages (no Node server).
  output: 'export',
  // /es/ -> out/es/index.html, which GitHub Pages serves without rewrites.
  trailingSlash: true,
  basePath,
  // The default image optimizer needs a server.
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
