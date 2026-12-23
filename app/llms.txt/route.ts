// /llms.txt: a plain-language map of the site for AI assistants and answer
// engines (https://llmstxt.org). Built from the same page data as the site.
import { PAGES } from '@/data/pages';
import { COMPANY_LINE, MARKETS_LINE } from '@/lib/company';
import { NAV_SECTIONS } from '@/lib/navigation';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const SECTIONS: Array<[heading: string, group: string]> = [
  ['Services', 'services'],
  ['Products', 'products'],
  ['Industries', 'industries'],
  ['Our work', 'work'],
  ['Company', 'about'],
];

const COMPANY_PAGES = ['contact', 'audit', 'privacy', 'terms'];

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

  const services = NAV_SECTIONS.find(({ id }) => id === 'services')?.links.map(({ label }) => label) ?? [];
  const products = NAV_SECTIONS.find(({ id }) => id === 'products')?.links.map(({ label }) => label.replace(' · ', ' (').replace(/( \(.*)$/, '$1)').replace(/^Nexus /, 'Nexus by Docking Station ')) ?? [];

  const body = `# Docking Station Technologies

> ${COMPANY_LINE}

${MARKETS_LINE} Services: ${services.join('; ')}. Products: ${products.join(', ')}.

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
