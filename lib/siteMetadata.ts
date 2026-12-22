import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { imagePath } from './htmlPaths';
import { absoluteUrl, SITE_URL } from './site';

// Share images (SEO-003): 1200x630 JPGs made by scripts/prepare-images.mjs, on the
// same origin as the canonical URLs. Falls back to the original WebP if missing.
function shareImage(webpName: string, alt: string) {
  const jpg = webpName.replace(/\.webp$/, '.jpg');
  if (existsSync(join(process.cwd(), 'public', 'images', 'og', jpg))) {
    return { url: new URL(imagePath(`og/${jpg}`), SITE_URL).href, width: 1200, height: 630, alt, type: 'image/jpeg' };
  }
  return { url: new URL(imagePath(webpName), SITE_URL).href, alt };
}

export const socialPreview = shareImage('hero-supplied-office.webp', 'Docking Station Technologies');

export function pageSocialPreview(body: string, title: string) {
  const hero = body.match(/<img\b[^>]*\bclass="(?:[^"]*\s)?full-hero-image(?:\s[^"]*)?"[^>]*>/)?.[0];
  const filename = hero?.match(/\bsrc="\/images\/([\w.-]+\.webp)"/)?.[1];
  if (!filename) return socialPreview;
  return shareImage(filename, hero?.match(/\balt="([^"]+)"/)?.[1] ?? title);
}

const breadcrumbGroups = new Map([
  ['services', 'Services'],
  ['industries', 'Industries'],
  ['products', 'Products'],
  ['work', 'Our work'],
  ['about', 'About us'],
]);

export function pageBreadcrumbs(slug: string, title: string, group: string) {
  const trail = [{ path: '/', name: 'Home' }];
  const groupName = breadcrumbGroups.get(group);
  if (groupName && group !== slug) trail.push({ path: `/${group}`, name: groupName });
  trail.push({ path: `/${slug}`, name: title.split(' | ')[0] });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(`/${slug}`)}#breadcrumb`,
    itemListElement: trail.map(({ path, name }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
