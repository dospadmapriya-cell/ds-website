// /llms-full.txt: the full visible text of every page in one plain-text file,
// so AI assistants and answer engines can quote the site accurately.
import { PAGES } from '@/data/pages';
import { withoutCallCard } from '@/lib/blocks';
import { absoluteUrl } from '@/lib/site';
import { plainText } from '@/lib/structuredData';

export const dynamic = 'force-static';

function toText(body: string) {
  return body
    .replace(/<(svg|script|style|form)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<(\w+)\b[^>]*\shidden[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g, (_, text) => `\n${plainText(text)}\n`)
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g, (_, text) => `\n### ${plainText(text)}\n`)
    .replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g, (_, text) => `\n#### ${plainText(text)}\n`)
    .replace(/<li\b[^>]*>(?!\s*<(?:h3|span))/g, '\n- ')
    .replace(/<\/(?:p|div|li|dt|dd|summary|a|button|label|article|section)>|<br\s*\/?>/g, '\n')
    .split('\n').map(plainText).filter((line) => line && line !== '-').join('\n');
}

export function GET() {
  const pages = Object.entries(PAGES).map(([slug, page]) =>
    [`## ${page.metaTitle ?? page.title}`, `URL: ${absoluteUrl(slug === 'index' ? '/' : `/${slug}`)}`,
      page.description, toText(withoutCallCard(page.body))].filter(Boolean).join('\n\n'));
  return new Response(`# Docking Station Technologies: full site text\n\n${pages.join('\n\n---\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
