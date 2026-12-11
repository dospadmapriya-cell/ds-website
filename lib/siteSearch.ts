import { PAGES } from '@/data/pages';
import { imagePath } from './htmlPaths';

export interface SearchResult {
  href: string;
  title: string;
  description: string;
  image: string;
}

const keywords: Record<string, string> = {
  'service-digital-presence': 'seo search engine optimisation optimization google maps listings local seo digital marketing',
  'service-websites-portals': 'web design website development web development web portal landing page',
  'service-booking-commerce': 'ecommerce online shop shopping cart online store reservations appointments',
  'service-customer-engagement': 'crm customer retention loyalty marketing whatsapp follow up',
  'service-business-software': 'workflow automation custom software erp inventory management',
  'industry-healthcare': 'medical hospitals clinics pharmacy dental',
  'industry-travel-stays': 'hospitality hotels accommodation tourism',
  'industry-manufacturing': 'industry factory factories industrial manufacturing',
  'industry-other-industries': 'retail education training professional services',
  nexus: 'clinic management software emr ehr electronic medical records hospital patient records',
  pharmasense: 'pharma sense pharmacy billing software stock inventory medical store',
  'work-city-hardware': 'cityhardware store management stock management inventory pos point of sale',
  'work-doctorverse': 'doctor verse',
  'work-klp-finance': 'klpfinance gold loan',
  audit: 'seo audit website check up website audit digital audit free audit',
  careers: 'jobs openings vacancies employment hiring',
  contact: 'phone email address office location get in touch',
};

function normalize(text: string) {
  return text.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function shorten(text: string, limit = 160) {
  if (text.length <= limit) return text;
  return text.slice(0, limit + 1).replace(/\s+\S*$/, '').trimEnd() + '…';
}

type SearchEntry = SearchResult & {
  names: string;
  terms: string;
  content: string;
  passages: string[];
};

let index: SearchEntry[] | undefined;

function getIndex() {
  if (index) return index;

  index = Object.entries(PAGES).map(([slug, page]) => {
    const source = new DOMParser().parseFromString(page.body, 'text/html');
    source.querySelectorAll('script, style, svg, [hidden], [aria-hidden="true"]').forEach(element => element.remove());
    const walker = source.createTreeWalker(source.body, NodeFilter.SHOW_TEXT);
    const text: string[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) text.push(node.nodeValue ?? '');
    const passages = [...source.querySelectorAll('h2, h3, p, li, td, summary')]
      .map(element => element.textContent?.replace(/\s+/g, ' ').trim() ?? '').filter(Boolean);
    const hero = source.querySelector<HTMLImageElement>('img.full-hero-image, .hero img');
    const image = hero?.getAttribute('src');
    const title = slug.startsWith('work-') || slug === 'terms'
      ? source.querySelector('h1')?.textContent?.trim() || page.title
      : page.title;
    return {
      href: slug === 'index' ? '/' : `/${slug}`,
      title,
      description: page.description || passages.find(passage => passage.length > 50) || page.title,
      image: image?.startsWith('/images/') ? imagePath(image.slice('/images/'.length))
        : imagePath('hero-supplied-office.webp'),
      names: normalize(`${title} ${page.title} ${slug}`),
      terms: normalize(keywords[slug] ?? ''),
      content: normalize([page.description, ...text,
        ...Array.from(source.images, image => image.alt)].join(' ')),
      passages,
    };
  });

  const storeProject = index.find(entry => entry.href === '/work-city-hardware');
  if (storeProject) index.push({
    ...storeProject,
    title: 'StoreSense',
    description: 'Store management software for stock, billing and daily sales. See how it was used at City Hardware.',
    names: 'storesense store sense',
    terms: 'store management retail billing stock inventory point of sale pos',
  });
  return index;
}

function wordScore(field: string, term: string) {
  const boundary = ` ${field} `;
  if (boundary.includes(` ${term} `)) return 3;
  if (boundary.includes(` ${term}`)) return 2;
  return term.length > 2 && field.includes(term) ? 1 : 0;
}

export function searchSite(query: string): SearchResult[] {
  const phrase = normalize(query);
  if (!phrase) return [];
  const words = [...new Set(phrase.split(' '))];
  return getIndex().flatMap(entry => {
    const scores = words.map(word => Math.max(
      wordScore(entry.names, word) * 10,
      wordScore(entry.terms, word) * 5,
      wordScore(entry.content, word),
    ));
    if (scores.includes(0)) return [];
    const title = normalize(entry.title);
    const bonus = title === phrase ? 100 : title.startsWith(phrase) ? 50 : entry.names.includes(phrase) ? 25 : 0;
    return [{ entry, score: scores.reduce((sum, score) => sum + score, bonus) }];
  }).sort((a, b) => b.score - a.score).map(({ entry }) => {
    const passage = entry.passages.find(text => text.length >= 50
      && words.every(word => wordScore(normalize(text), word)));
    return { href: entry.href, title: entry.title, image: entry.image,
      description: shorten(passage ?? entry.description) };
  });
}
