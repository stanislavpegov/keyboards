import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  const site = 'https://example.com';
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
