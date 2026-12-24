import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imagePath, prefixHtmlPaths } from './htmlPaths';
import { prepareFormMarkup } from './forms';

const responsiveImages = join(process.cwd(), 'public', 'images', 'responsive');
const widthManifest = join(responsiveImages, 'widths.json');
const originalWidths: Record<string, number> = existsSync(widthManifest)
  ? JSON.parse(readFileSync(widthManifest, 'utf8'))
  : {};

const projectPhotos: Record<string, string> = {
  'work/doctorverse': 'media-1e8092980e19d0.webp',
  'work/klp-residency': 'client-klp-residency.webp',
  'work/medayil': 'media-5baa93a4b76ede.webp',
  'work/klp-finance': 'client-klp-finance.webp',
  'work/drona': 'client-drona.webp',
  'work/city-hardwares': 'client-city-hardware.webp',
};

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';

// The source pages are trusted, repository-owned HTML fragments. The layout
// markup is generated before hydration so photos and process steps reserve space.
export function preparePageMarkup(body: string) {
  const updated = body.replace(/<section\b[^>]*>[\s\S]*?<\/section>/g, section => {
    const withProjectCards = section.replace(/(<article class="client-card"[^>]*>)([\s\S]*?)<\/article>/g, addProjectCardArtwork);
    return addProcessPills(withProjectCards);
  });
  return prefixHtmlPaths(prepareFormMarkup(updated.replace(/<img\b[^>]*>/g, addResponsiveImage)));
}

function addResponsiveImage(tag: string) {
  const name = tag.match(/\bsrc="(?:\/[\w-]+)?\/images\/([\w.-]+)\.webp"/)?.[1];
  if (!name) return tag;
  const isHero = /class="full-hero-image"|fetchpriority="high"/i.test(tag);
  const attributes = isHero || /\bloading=/.test(tag) ? tag : tag.replace('<img ', '<img loading="lazy" ');
  const candidates = [256, 480, 768, 1200].flatMap(width => {
    const filename = `responsive/${name}-${width}.webp`;
    return existsSync(join(responsiveImages, `${name}-${width}.webp`))
      ? [`${imagePath(filename)} ${width}w`] : [];
  });
  const originalWidth = originalWidths[`${name}.webp`];
  if (!candidates.length || !originalWidth) return attributes;
  candidates.push(`${imagePath(`${name}.webp`)} ${originalWidth}w`);

  let sizes = '(max-width: 720px) 90vw, (max-width: 1000px) 45vw, 560px';
  if (tag.includes('full-hero-image')) sizes = '100vw';
  // Full-width band on Home; on small screens the band is tall, so the crop needs a wider copy
  else if (tag.includes('class="wb-bg"')) sizes = '(max-width: 1000px) 1200px, 100vw';
  else if (tag.includes('project-case-photo')) sizes = '(max-width: 1440px) 90vw, 1296px';
  else if (tag.includes('service-card-photo')) sizes = '(max-width: 600px) 320px, (max-width: 1200px) 30vw, 260px';
  else if (name.startsWith('why-sculpture-')) sizes = '240px';
  else if (tag.includes('fq-call-art')) sizes = '280px';
  else if (isHero) sizes = '(max-width: 1000px) 90vw, 48vw';

  return attributes.replace('<img ', `<img srcset="${candidates.join(', ')}" sizes="${sizes}" `);
}

function addProjectCardArtwork(card: string, opening: string, content: string) {
  const link = content.match(/<a class="text-link card-text-link" href="\/(work\/[a-z-]+)"[^>]*>[\s\S]*?<\/a>/);
  if (!link) return card;
  const heading = content.match(/<h3>([^<]*)<\/h3>/)?.[1];
  const label = link[0].match(/>([^<]+)<\/a>$/)?.[1] ?? 'Open project';
  const accessibleLabel = [label, heading].filter(Boolean).join(' – ').replaceAll('"', '&quot;');
  const arrowLink = link[0].replace('card-text-link"', 'card-text-link ds-card-arrow"')
    .replace(' href=', ` aria-label="${accessibleLabel}" href=`);
  const eyebrow = content.match(/<span class="eyebrow">([^<]*)<\/span>/)?.[1];
  const tag = eyebrow ? `<span class="ds-card-tag" aria-hidden="true">${eyebrow}</span>` : '';
  const photo = projectPhotos[link[1]];
  const artwork = photo && !content.includes('class="project-photo"')
    ? `<figure class="ds-cc-photo"><img src="${imagePath(photo)}" alt="" loading="lazy" decoding="async"></figure>` : '';
  return `${opening}${artwork}${content.replace(link[0], '')}${tag}${arrowLink}</article>`;
}

function addProcessPills(section: string) {
  const grid = '<div class="process-grid">';
  if (!section.includes(grid)) return section;
  const steps = [...section.slice(section.indexOf(grid)).matchAll(/<div class="process-step">(?:(?!<div class="process-step">)[\s\S])*?<h3>([^<]*)<\/h3><p>([^<]*)<\/p>/g)];
  if (steps.length !== 4) return section;
  const photos = ['', 'hero-tech-bright.webp', 'office-workspace.webp', ''];
  const cards = steps.map(([, title, text], index) => {
    const photo = photos[index];
    const type = photo ? 'img' : index === 0 ? 'txt' : 'grad';
    const img = photo ? `<img src="${imagePath(photo)}" alt="">` : '';
    return `<div class="ds-pill ${type}" style="--i:${index < 2 ? index : index + 1}">${img}<i class="no">0${index + 1}</i><b>${title}</b><em>${text}</em></div>`;
  });
  cards.splice(2, 0, `<div class="ds-pill arrow" style="--i:2">${arrow}</div>`);
  const pills = `<div class="ds-pills" aria-hidden="true">${cards.join('')}</div>`;
  const updated = section.replace(grid, `${pills}<div class="process-grid ds-steps">`);
  return updated.includes('id="process"') ? updated : updated.replace('<section class="', '<section class="ds-proc ');
}
