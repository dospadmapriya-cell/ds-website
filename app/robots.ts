import type { MetadataRoute } from 'next';
import { absoluteUrl, SITE_NOINDEX } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Staging builds stay crawlable so crawlers can read each page's noindex tag,
  // but they do not advertise a sitemap.
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(!SITE_NOINDEX && { sitemap: absoluteUrl('/sitemap.xml') }),
  };
}
