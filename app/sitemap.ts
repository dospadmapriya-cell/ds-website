import { execSync } from 'node:child_process';
import type { MetadataRoute } from 'next';
import { PAGES } from '@/data/pages';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

// SEO-006: last change to the page content, taken from git when the build runs.
// All page copy lives in data/pages.ts, so its last commit date is the best
// honest signal; outside a git checkout the build date is used.
function contentLastModified(): Date {
  try {
    const iso = execSync('git log -1 --format=%cI -- data/pages.ts', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (iso) return new Date(iso);
  } catch {
    // not a git checkout
  }
  return new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = contentLastModified();
  return Object.keys(PAGES).map((slug) => ({
    url: absoluteUrl(slug === 'index' ? '/' : `/${slug}`),
    lastModified,
    changeFrequency: slug === 'index' ? 'weekly' : 'monthly',
    priority: slug === 'index' ? 1.0 : 0.8,
  }));
}
