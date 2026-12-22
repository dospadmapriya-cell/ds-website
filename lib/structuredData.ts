// JSON-LD builders. Every entity points at the same Organization @id so search
// and answer engines read the site as one company with clear contact details.
import { COMPANY_LINE } from './company';
import { imagePath } from './htmlPaths';
import { absoluteUrl, SITE_URL } from './site';
import { socialLinks } from './socialLinks';

export const ORG_ID = `${absoluteUrl('/')}#organization`;
export const WEBSITE_ID = `${absoluteUrl('/')}#website`;

export const AREAS_SERVED = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Ireland' },
  { '@type': 'Place', name: 'Europe' },
];

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: 'Docking Station Technologies',
    alternateName: 'Docking Station',
    url: absoluteUrl('/'),
    logo: new URL(imagePath('media-ecca5827a4c30d.webp'), SITE_URL).href,
    image: new URL(imagePath('office-entrance.webp'), SITE_URL).href,
    description: COMPANY_LINE,
    foundingDate: '2013',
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
    // Office visits. The phone line is open at all hours, see the support contact point.
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: WEEKDAYS,
      opens: '09:30',
      closes: '18:30',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+91-94964-68961',
        email: 'info@dockingstation.co.in',
        availableLanguage: ['en'],
        areaServed: ['IN', 'AE', 'US', 'IE', 'EU'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: '+91-94964-68961',
        availableLanguage: ['en'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [...WEEKDAYS, 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
    areaServed: AREAS_SERVED,
    sameAs: socialLinks.map(({ href }) => href),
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

/** Text of an HTML fragment, with tags removed and entities decoded. */
export const plainText = (html: string) =>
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
    .map(([, question, answer]) => ({ question: plainText(question), answer: plainText(answer) }))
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
