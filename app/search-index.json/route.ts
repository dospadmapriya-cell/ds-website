// /search-index.json: the published pages, loaded by the site search. Keeping the page data in
// this file means drafts never reach the scripts that visitors download.
import { PAGES } from '@/data/pages';
import { withoutCallCard } from '@/lib/blocks';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(Object.fromEntries(
    Object.entries(PAGES).map(([slug, { title, description, body }]) => [slug, { title, description, body: withoutCallCard(body) }]),
  ));
}
