// The contact address comes from the CONTACT_EMAIL repository variable. Stop a deploy that would publish
// the site with empty email links.
if (process.env.GITHUB_ACTIONS && !process.env.NEXT_PUBLIC_CONTACT_EMAIL) {
  throw new Error('Set the CONTACT_EMAIL repository variable (Settings → Secrets and variables → Actions → Variables) before deploying.');
}

/** @type {import('next').NextConfig} */
const repo = process.env.NEXT_PUBLIC_BASE_PATH || '';
const nextConfig = {
  output: 'export',               // static HTML — deploys to GitHub Pages, Vercel, Netlify, anything
  images: { unoptimized: true },  // required for static export
  basePath: repo,                 // set NEXT_PUBLIC_BASE_PATH=/repo-name for a GitHub project site
  assetPrefix: repo || undefined,
  trailingSlash: true,
};
export default nextConfig;
