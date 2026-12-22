// Runs after "next build" (npm postbuild). A static export has no server to send 301s, so
// each old address in vercel.json also gets a small forwarding page in out/. Hosts that
// read vercel.json send the real 301; GitHub Pages and others serve these pages instead.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/^\/*|\/+$/g, '');
const noindex = process.env.SITE_NOINDEX === 'true' ? '<meta name="robots" content="noindex, nofollow">' : '';

for (const { source, destination } of redirects) {
  if (!existsSync(`out${destination}.html`)) throw new Error(`Redirect target is missing: ${source} -> ${destination}`);
  if (existsSync(`out${source}.html`)) throw new Error(`${source} is still a page, so it cannot redirect`);
  const target = `${base ? `/${base}` : ''}${destination}`;
  writeFileSync(`out${source}.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>This page has moved | Docking Station</title>${noindex}
<link rel="canonical" href="${origin}${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><p>This page has moved. <a href="${target}">Continue to the new page</a>.</p></body></html>
`);
}
console.log(`Wrote ${redirects.length} forwarding pages.`);

// Build-time list of image sizes. Visitors don't need it, and it names photos of held clients.
rmSync('out/images/responsive/widths.json', { force: true });
