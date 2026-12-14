import type { MetadataRoute } from 'next';
import { projects, siteUrl } from '@/lib/content';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl + '/' }, ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}/` }))];
}
