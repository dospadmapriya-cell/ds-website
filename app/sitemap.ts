import { execSync } from 'node:child_process';
import type { MetadataRoute } from 'next';
import { PAGES } from '@/data/pages';
import { imagePath } from '@/lib/htmlPaths';
import { absoluteUrl, SITE_URL } from '@/lib/site';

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
  return Object.entries(PAGES).map(([slug, { body }]) => ({
    url: absoluteUrl(slug === 'index' ? '/' : `/${slug}`),
    lastModified,
    images: [...new Set([...body.matchAll(/<img\b[^>]*\bsrc="\/images\/([^"]+)"/g)].map(([, file]) => file))]
      .map((file) => new URL(imagePath(file), SITE_URL).href),
    changeFrequency: slug === 'index' ? 'weekly' : 'monthly',
    priority: slug === 'index' ? 1.0 : 0.8,
  }));
}
