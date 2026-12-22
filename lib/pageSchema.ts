// Page-level JSON-LD for the inner pages, built only from content that is
// already visible on each page, so the markup and the copy cannot drift apart.
import type { PageData } from '@/data/pages';
import { PAGES } from '@/data/pages';
import { imagePath } from './htmlPaths';
import { absoluteUrl, SITE_URL } from './site';
import { AREAS_SERVED, ORG_ID, plainText, WEBSITE_ID } from './structuredData';

type Node = Record<string, unknown>;

const PAGE_TYPES: Record<string, string> = {
  about: 'AboutPage',
  contact: 'ContactPage',
  services: 'CollectionPage',
  industries: 'CollectionPage',
  products: 'CollectionPage',
  work: 'CollectionPage',
  gallery: 'ImageGallery',
};

const attribute = (tag: string, name: string) => plainText(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? '');

function pageImages(body: string) {
  return (body.match(/<img\b[^>]*>/g) ?? []).map((tag) => ({
    '@type': 'ImageObject',
    contentUrl: new URL(imagePath(attribute(tag, 'src').replace(/^\/images\//, '')), SITE_URL).href,
    ...(attribute(tag, 'alt') && { caption: attribute(tag, 'alt') }),
    width: Number(attribute(tag, 'width')) || undefined,
    height: Number(attribute(tag, 'height')) || undefined,
  }));
}

/** Title and text of every card with the given class. */
function cards(body: string, className: string) {
  return [...body.matchAll(new RegExp(`<article class="${className}"[^>]*>([\\s\\S]*?)</article>`, 'g'))]
    .map(([, card]) => ({
      name: plainText(card.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/)?.[1] ?? ''),
      text: plainText(card.match(/<\/h[23]>\s*<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ''),
      links: [...card.matchAll(/<a\b[^>]*\bhref="(\/[^"?]*)"/g)].map(([, href]) => href),
    }));
}

function itemList(url: string, body: string, className: string, slugs: RegExp): Node | null {
  const items = cards(body, className).flatMap(({ name, links }) => {
    const path = links.find((href) => slugs.test(href));
    return path ? [{ name, path }] : [];
  });
  if (!items.length) return null;
  return {
    '@type': 'ItemList',
    '@id': `${url}#list`,
    numberOfItems: items.length,
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, url: absoluteUrl(path),
    })),
  };
}

function offerings(name: string, body: string): Node | undefined {
  const items = cards(body, 'ss-feature');
  if (!items.length) return undefined;
  return {
    '@type': 'OfferCatalog',
    name,
    itemListElement: items.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item.name, description: item.text },
    })),
  };
}

function mainEntity(slug: string, page: PageData, url: string): Node | null {
  const { body, description } = page;
  if (slug === 'services') return itemList(url, body, 'sp-card', /^\/service-/);
  if (slug === 'industries') return itemList(url, body, 'ss-feature', /^\/industry-/);
  if (slug === 'work') return itemList(url, body, 'ss-work-card', /^\/work-/);
  if (slug === 'products') return itemList(url, body, 'ss-feature ss-product', /^\/(nexus|pharmasense|storesense)$/);

  if (slug.startsWith('service-') || slug.startsWith('industry-')) {
    const name = slug.startsWith('service-') ? page.title : (page.metaTitle ?? page.title).split(' | ')[0];
    return {
      '@type': 'Service',
      '@id': `${url}#service`,
      name,
      serviceType: name,
      description,
      url,
      provider: { '@id': ORG_ID },
      areaServed: AREAS_SERVED,
      hasOfferCatalog: offerings(name, body),
    };
  }

  if (slug === 'nexus' || slug === 'pharmasense' || slug === 'storesense') {
    return {
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: page.title.split(' | ')[0],
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description,
      url,
      provider: { '@id': ORG_ID },
    };
  }

  if (slug.startsWith('work-')) {
    const facts = Object.fromEntries([...body.matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)]
      .map(([, term, value]) => [plainText(term), value]));
    const delivered = [...(facts['What we delivered'] ?? '').matchAll(/<li>([^<]*)<\/li>/g)].map(([, item]) => plainText(item));
    return {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: plainText(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? page.title),
      description,
      url,
      image: pageImages(body).at(-1)?.contentUrl,
      creator: { '@id': ORG_ID },
      ...(facts.Client && { about: { '@type': 'Organization', name: plainText(facts.Client) } }),
      ...(facts.Sector && { genre: plainText(facts.Sector) }),
      ...(delivered.length && { keywords: delivered }),
    };
  }

  if (slug === 'about') {
    const people = body.match(/<section class="[^"]*ss-people"[\s\S]*?<\/section>/)?.[0] ?? '';
    return {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Docking Station Technologies',
      employee: cards(people, 'ss-feature').map(({ name, text }) => ({
        '@type': 'Person', name, jobTitle: text, worksFor: { '@id': ORG_ID },
      })),
    };
  }

  if (slug === 'audit') {
    return {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.title,
      serviceType: 'Website and search visibility audit',
      description,
      url,
      provider: { '@id': ORG_ID },
      areaServed: AREAS_SERVED,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', url },
    };
  }

  if (slug === 'contact') return { '@id': ORG_ID };
  return null;
}

/** WebPage node plus the page's main entity, as one linked graph. */
export function pageSchema(slug: string) {
  const page = PAGES[slug];
  const url = absoluteUrl(`/${slug}`);
  const images = pageImages(page.body);
  const entity = mainEntity(slug, page, url);
  const described = entity && Object.keys(entity).length > 1;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': PAGE_TYPES[slug] ?? 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle ?? `${page.title} | Docking Station`,
        ...(page.description && { description: page.description }),
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORG_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        ...(images[0] && { primaryImageOfPage: images[0] }),
        ...(slug === 'gallery' && { image: images.slice(1) }),
        ...(entity && { mainEntity: { '@id': entity['@id'] } }),
      },
      ...(described ? [entity] : []),
    ],
  };
}
