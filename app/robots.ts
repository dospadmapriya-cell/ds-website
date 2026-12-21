import type { MetadataRoute } from 'next';
import { absoluteUrl, SITE_NOINDEX, sitePath } from '@/lib/site';

export const dynamic = 'force-static';

// Search and AI answer crawlers named explicitly so the intent is clear:
// the public pages may be crawled, cited and summarised.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  // Staging builds stay crawlable so crawlers can read each page's noindex tag,
  // but they do not advertise a sitemap.
  return {
    rules: [
      { userAgent: '*', allow: sitePath('/'), disallow: sitePath('/search') },
      { userAgent: AI_CRAWLERS, allow: sitePath('/'), disallow: sitePath('/search') },
    ],
    ...(!SITE_NOINDEX && { sitemap: absoluteUrl('/sitemap.xml') }),
  };
}
