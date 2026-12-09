import type { MetadataRoute } from 'next';
import { PAGES } from '@/data/pages';

export const dynamic = 'force-static';

const BASE_URL = 'https://dockingstation.co.in';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGES).map((slug) => ({
    url: slug === 'index' ? BASE_URL : `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: slug === 'index' ? 'weekly' : 'monthly',
    priority: slug === 'index' ? 1.0 : 0.8,
  }));
}
