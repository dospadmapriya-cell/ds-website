import { imagePath } from './htmlPaths';
import { absoluteUrl, SITE_URL } from './site';

export const socialPreview = {
  url: new URL(imagePath('hero-supplied-office.webp'), SITE_URL).href,
  alt: 'Docking Station Technologies',
};

export function pageSocialPreview(body: string, title: string) {
  const hero = body.match(/<img\b[^>]*\bclass="full-hero-image"[^>]*>/)?.[0];
  const filename = hero?.match(/\bsrc="\/images\/([\w.-]+)"/)?.[1];
  if (!filename) return socialPreview;

  return {
    url: new URL(imagePath(filename), SITE_URL).href,
    alt: hero?.match(/\balt="([^"]+)"/)?.[1] ?? title,
  };
}

const breadcrumbGroups = new Map([
  ['services', 'Services'],
  ['industries', 'Industries'],
  ['products', 'Products'],
  ['work', 'Work'],
  ['about', 'About us'],
]);

export function pageBreadcrumbs(slug: string, title: string, group: string) {
  const trail = [{ path: '/', name: 'Home' }];
  const groupName = breadcrumbGroups.get(group);
  if (groupName && group !== slug) trail.push({ path: `/${group}`, name: groupName });
  trail.push({ path: `/${slug}`, name: title });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ path, name }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
