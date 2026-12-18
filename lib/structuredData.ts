// JSON-LD builders. Every entity points at the same Organization @id so search
// and answer engines read the site as one company with clear contact details.
import { imagePath } from './htmlPaths';
import { absoluteUrl, SITE_URL } from './site';
import { socialLinks } from './socialLinks';

const ORG_ID = `${absoluteUrl('/')}#organization`;
const WEBSITE_ID = `${absoluteUrl('/')}#website`;

export const AREAS_SERVED = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Place', name: 'Europe' },
];

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Docking Station Technologies',
    alternateName: 'Docking Station',
    url: absoluteUrl('/'),
    logo: new URL(imagePath('media-ecca5827a4c30d.webp'), SITE_URL).href,
    description:
      'Docking Station Technologies builds websites, booking and business software, and digital growth systems for businesses.',
    email: 'info@dockingstation.co.in',
    telephone: '+91-94964-68961',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Gayatri Building, Technopark Campus, Kazhakkoottam',
      addressLocality: 'Thiruvananthapuram',
      postalCode: '695581',
      addressRegion: 'KL',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+91-94964-68961',
        email: 'info@dockingstation.co.in',
        availableLanguage: ['en'],
        areaServed: ['IN', 'US', 'EU'],
      },
    ],
    areaServed: AREAS_SERVED,
    sameAs: socialLinks.map(({ href }) => href.split('?')[0]),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Docking Station Technologies',
    url: absoluteUrl('/'),
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function serviceSchema(slug: string, name: string, description?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    ...(description && { description }),
    url: absoluteUrl(`/${slug}`),
    provider: { '@id': ORG_ID },
    areaServed: AREAS_SERVED,
  };
}

const decode = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** FAQPage from the page's own visible <details><summary>question</summary>answer</details> blocks. */
export function faqSchema(body: string) {
  const items = [...body.matchAll(/<details\b[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map(([, question, answer]) => ({ question: decode(question), answer: decode(answer) }))
    .filter(({ question, answer }) => question && answer);
  if (items.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

/** Serialise for a <script type="application/ld+json"> without allowing "</script>" breakouts. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
