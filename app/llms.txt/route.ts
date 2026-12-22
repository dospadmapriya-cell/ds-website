// /llms.txt: a plain-language map of the site for AI assistants and answer
// engines (https://llmstxt.org). Built from the same page data as the site.
import { PAGES } from '@/data/pages';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const SECTIONS: Array<[heading: string, group: string]> = [
  ['Services', 'services'],
  ['Products', 'products'],
  ['Industries', 'industries'],
  ['Selected work (case studies)', 'work'],
  ['Company', 'about'],
];

const COMPANY_PAGES = ['contact', 'audit', 'gallery', 'privacy', 'terms'];

function line(slug: string) {
  const page = PAGES[slug];
  const name = page.title.split(' | ')[0];
  return `- [${name}](${absoluteUrl(`/${slug}`)})${page.description ? `: ${page.description}` : ''}`;
}

export function GET() {
  const slugs = Object.keys(PAGES).filter((slug) => slug !== 'index');
  const sections = SECTIONS.map(([heading, group]) => {
    const items = slugs.filter((slug) => PAGES[slug].group === group);
    if (group === 'about') items.push(...COMPANY_PAGES.filter((slug) => PAGES[slug]));
    return `## ${heading}\n\n${items.map(line).join('\n')}`;
  });

  const body = `# Docking Station Technologies

> Docking Station Technologies is a software and web development company in Technopark, Thiruvananthapuram, Kerala, India. It builds websites and portals, booking and e-commerce systems, customer engagement tools and custom business software, and runs digital growth work, for businesses in India, the USA and Europe. It also makes three software products: Nexus (clinic management), PharmaSense (pharmacy billing) and StoreSense (hardware store billing).

- Website: ${absoluteUrl('/')}
- Address: 3rd Floor, Gayatri Building, Technopark Campus, Kazhakkoottam, Thiruvananthapuram, Kerala 695581, India
- Phone: +91 94964 68961
- Email: info@dockingstation.co.in
- Free Digital Audit: ${absoluteUrl('/audit')}
- Full site text: ${absoluteUrl('/llms-full.txt')}

${sections.join('\n\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
