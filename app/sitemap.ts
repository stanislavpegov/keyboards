import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/components/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const site = 'https://example.com';
  const routes: MetadataRoute.Sitemap = [
    { url: site, changeFrequency: 'weekly', priority: 1 },
  ];
  PRODUCTS.forEach(p => routes.push({ url: `${site}/producto/${p.slug}`, changeFrequency: 'weekly', priority: 0.8 }));
  return routes;
}
