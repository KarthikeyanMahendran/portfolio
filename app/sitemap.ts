import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { siteUrl } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
