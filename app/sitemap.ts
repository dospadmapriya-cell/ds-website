import type { MetadataRoute } from 'next';
import { PAGES } from '@/data/pages';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGES).map((slug) => ({
    url: absoluteUrl(slug === 'index' ? '/' : `/${slug}`),
    changeFrequency: slug === 'index' ? 'weekly' : 'monthly',
    priority: slug === 'index' ? 1.0 : 0.8,
  }));
}
