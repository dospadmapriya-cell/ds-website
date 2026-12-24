// Shared page blocks for data/pages.ts. Each one returns the same markup the current
// pages use, so new pages pick up the existing design. Text is plain text, not HTML.
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from './company';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const arrow =
  '<span class="sp-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';

interface Heading {
  /** Unique id on the page, used to name the section. */
  id: string;
  title: string;
  /** End of the heading, shown in blue. */
  accent?: string;
  eyebrow?: string;
}

function head({ id, title, accent, eyebrow }: Heading) {
  return `<div class="sp-head">${eyebrow ? `<p class="sp-eyebrow">${escape(eyebrow)}</p>` : ''}<h2 id="${id}" class="sp-title">${escape(title)}${accent ? ` <span class="sp-c-blue">${escape(accent)}</span>` : ''}</h2></div>`;
}

/** Icon from the shared 6-column, 4-row sprite (0 to 23). */
function icon(index: number) {
  const x = (index % 6) * 20;
  const y = ((Math.floor(index / 6) * 100) / 3).toFixed(6);
  return `<span class="png-icon" data-icon="${index}" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`;
}

/** Page header: photo, H1 and, where the page has them, a short intro and a button (or a ctaButtons row). */
export function heroBlock({ image, title, lead, button, actions = '' }: {
  image: { src: string; alt: string };
  title: string;
  lead?: string;
  button?: { label: string; href: string };
  actions?: string;
}) {
  // Place names such as Thiruvananthapuram need a smaller heading to fit a phone.
  const long = title.split(/\s+/).some((word) => word.length > 15) ? ' sp-hero-long' : '';
  return `<section class="sp-hero${long}" aria-labelledby="sp-hero-title"><img class="full-hero-image sp-hero-img" src="${image.src}" alt="${escape(image.alt)}" width="1920" height="640" fetchpriority="high" decoding="async"><div class="sp-hero-shade" aria-hidden="true"></div><div class="sp-wrap sp-hero-inner"><h1 id="sp-hero-title" class="sp-hero-title" tabindex="-1">${escape(title)}</h1>${lead ? `<p class="sp-hero-lead">${escape(lead)}</p>` : ''}${button ? `<a class="sp-cta-btn" href="${button.href}">${escape(button.label)}</a>` : ''}${actions}</div></section>`;
}

/** Numbered picture cards on the Services hub. */
export function serviceCards(items: Array<{
  path: string;
  title: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number };
}>) {
  return items.map(({ path, title, text, image }, index) =>
    `<article class="sp-card"><div class="sp-card-media sp-tint-${(index % 5) + 1}"><img src="${image.src}" alt="${escape(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></div><div class="sp-card-body"><span class="sp-num">0${index + 1}</span><h3>${escape(title)}</h3><p>${escape(text)}</p><a class="sp-explore" href="/${path}" aria-label="Explore ${escape(title)}">Explore${arrow}</a></div></article>`).join('');
}

export interface Feature {
  title: string;
  text: string;
  icon: number;
  /** Optional link; name is the accessible name when the label alone is not clear. */
  link?: { href: string; label: string; name?: string };
}

/** Grid of icon tiles: service capabilities, product features, sectors. */
export function featureGrid({ items, grey, ...heading }: Heading & { items: Feature[]; grey?: boolean }) {
  const tiles = items.map((item, index) =>
    `<article class="ss-feature"><div class="ss-feature-media sp-tint-${(index % 5) + 1}"><span class="ss-feature-icon">${icon(item.icon)}</span></div><div class="ss-feature-body"><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p>${item.link ? `<a class="sp-explore" href="${item.link.href}"${item.link.name ? ` aria-label="${escape(item.link.name)}"` : ''}><span>${escape(item.link.label)}</span>${arrow}</a>` : ''}</div></article>`);
  return `<section class="sp-what ss-features${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-feature-grid${items.length === 4 ? ' ss-feature-grid-4' : ''}">${tiles.join('')}</div></div></section>`;
}

/** "How we start": the three steps for one service. */
export function howWeStart(steps: Array<{ title: string; text?: string }>, heading: Heading = { id: 'how-we-start', title: 'How we', accent: 'start.' }) {
  const items = steps.map(({ title, text }, index) =>
    `<li class="sp-step sp-step-${index === steps.length - 1 ? 'g' : 'b'}"><h3>${escape(title)}</h3>${text ? `<p>${escape(text)}</p>` : ''}</li>`);
  return `<section class="sp-cta ss-clarity" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<ol class="sp-steps ss-scope">${items.join('')}</ol></div></section>`;
}

/** Case studies whose client has agreed to be named. Add an address here to switch on its links. */
const LINKED_CASE_STUDIES = new Set(['/work/doctorverse', '/work/klp-residency', '/work/medayil']);

export interface Project {
  /** Sector and place, never the client name. */
  title: string;
  text: string;
  /** Case study address. The link shows only for addresses in LINKED_CASE_STUDIES. */
  href?: string;
  /** Icon number, shown in a tinted panel above the text. */
  icon?: number;
  photo?: { src: string; alt: string; width: number; height: number };
}

/** "Projects like this": described by sector and place, linking to the case study when there is one. */
export function projectsLikeThis(projects: Project[], heading: Heading = { id: 'projects-like-this', title: 'Projects', accent: 'like this.' }) {
  const cards = projects.map(({ title, text, href, icon: iconIndex, photo }, index) => {
    const figure = photo
      ? `<figure class="ss-work-photo"><img src="${photo.src}" alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></figure>`
      : iconIndex === undefined ? ''
        : `<div class="ss-feature-media sp-tint-${(index % 5) + 1}"><span class="ss-feature-icon">${icon(iconIndex)}</span></div>`;
    const link = href && LINKED_CASE_STUDIES.has(href)
      ? `<a class="sp-explore ss-work-link" href="${href}" aria-label="Read the case study: ${escape(title)}">Read the case study${arrow}</a>` : '';
    return `<article class="ss-work-card">${figure}<div class="ss-work-body"><h3>${escape(title)}</h3><p class="ss-work-text">${escape(text)}</p>${link}</div></article>`;
  });
  return `<section class="sp-approach ss-work" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-work-grid ss-work-grid-${cards.length}">${cards.join('')}</div></div></section>`;
}

/** "Prefer to talk?" card. Each FAQ column has one, and only the shorter column has room to show it (desktop only). */
const faqCall = `<div class="fq-call"><div class="fq-call-in"><div class="fq-call-copy"><p class="fq-call-title">Prefer to talk?</p><p class="fq-call-hours">Monday to Friday, 9:30 AM to 6:30 PM</p></div><a class="fq-call-link" href="${PHONE_HREF}"><span class="fq-call-num">${PHONE_DISPLAY}</span><span class="fq-call-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></span></a><img class="fq-call-art" src="/images/service-icon-engagement.webp" alt="" loading="lazy" decoding="async"></div></div>`;

/** Page body without the repeated call card, for site search and llms-full.txt. */
export const withoutCallCard = (body: string) => body.replaceAll(faqCall, '');

/** Page FAQ. The page template turns it into FAQPage structured data, and llms-full.txt includes it.
 * Rules: buyer's words, first sentence answers on its own, 40 to 60 words, company or product
 * name in every answer, and no question on more than one page. */
export function faqBlock(items: Array<{ question: string; answer: string }>) {
  const entries = items.map(({ question, answer }, index) =>
    `<details class="fq-item" name="docking-faq"${index === 0 ? ' open' : ''}><summary>${escape(question)}<span class="ds-faq-x" aria-hidden="true"></span></summary><p>${escape(answer)}</p></details>`);
  const half = Math.ceil(entries.length / 2);
  const columns = [entries.slice(0, half), entries.slice(half)].filter((column) => column.length)
    .map((column) => `<div class="fq-col">${column.join('')}${faqCall}</div>`).join('');
  return `<section class="fq-block" id="faq" aria-labelledby="faq-title"><div class="fq-inner"><div class="fq-top"><div class="fq-head"><p class="fq-eyebrow">FAQ</p><h2 id="faq-title" class="fq-title">Questions we <span class="fq-accent">hear often.</span></h2></div><div class="fq-card"><p class="fq-card-title">Still have a question?</p><a class="fq-card-link" href="mailto:info@dockingstation.co.in"><span>info@dockingstation.co.in</span><span class="fq-card-arrow" aria-hidden="true">↗</span></a></div></div><div class="fq-list">${columns}</div></div></section>`;
}

/** Call-to-action row. The WhatsApp button appears once the number is set in lib/company.ts. */
export function ctaButtons({ label, href, whatsapp = true }: { label: string; href: string; whatsapp?: boolean }) {
  const chat = whatsapp && WHATSAPP_HREF
    ? `<a class="ds-cta-chat" href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a>` : '';
  return `<div class="ds-cta-row"><a class="sp-cta-btn" href="${href}">${escape(label)}</a>${chat}</div>`;
}

/** WhatsApp entry in the Contact page's details list. Empty until the number is set in lib/company.ts. */
export function whatsappContact() {
  if (!WHATSAPP_HREF) return '';
  return `<div class="contact-method"><span class="contact-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"/></svg></span><span class="eyebrow">WhatsApp</span><p>Message us any time, day or night.</p><a href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>`;
}

/** Product introduction beside a panel with the product's name. */
export function productIntro({ lead, actions, name, icon: iconIndex, ...heading }: Heading & { lead: string; actions: string; name: string; icon: number }) {
  return `<section class="sp-what ss-split-sec" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack"><div class="ss-split"><div class="ss-split-copy">${head(heading).replace(/<\/div>$/, `<p class="ss-lead">${escape(lead)}</p></div>`)}${actions}</div><div class="ss-feature ss-product-panel"><div class="ss-feature-media sp-tint-1"><span class="ss-feature-icon">${icon(iconIndex)}</span></div><div class="ss-feature-body"><p class="ss-product-name">${escape(name)}</p></div></div></div></div></section>`;
}

/** Where the product is in use, with the case study link once that client is in LINKED_CASE_STUDIES. */
export function proofBand({ text, href, ...heading }: Heading & { text: string[]; href: string }) {
  const link = LINKED_CASE_STUDIES.has(href)
    ? `<a class="ss-all" href="${href}">Read the case study${arrow}</a>` : '';
  return `<section class="sp-cta ss-proof" aria-labelledby="${heading.id}"><div class="sp-wrap sp-cta-inner"><div class="sp-cta-copy"><h2 id="${heading.id}" class="sp-title">${escape(heading.title)} <span class="sp-c-leaf">${escape(heading.accent ?? '')}</span></h2>${text.map((line) => `<p>${escape(line)}</p>`).join('')}</div>${link}</div></section>`;
}

/** Three short points on a white band: who a product is for, or what to bring to a demo. */
export function demoChecklist(heading: Heading, points: Array<{ title: string; text: string }>) {
  return howWeStart(points, heading).replace('ss-clarity"', 'ss-clarity ss-white"');
}

/** Product cards on the Products hub, one group per call. */
export function productCards({ grey, ...heading }: Heading & { grey?: boolean }, products: Array<{ path: string; title: string; kind?: string; text: string; icon: number }>) {
  const cards = products.map(({ path, title, kind, text, icon: iconIndex }, index) =>
    `<article class="ss-feature ss-product"><div class="ss-feature-media sp-tint-${(index % 5) + 1}"><span class="ss-feature-icon">${icon(iconIndex)}</span></div><div class="ss-feature-body"><h3 class="ss-product-title">${escape(title)}</h3>${kind ? `<p class="ss-product-line">${escape(kind)}</p>` : ''}<p class="ss-product-text">${escape(text)}</p><div class="ss-product-actions">${ctaButtons({ label: 'Book a demo', href: `/contact?interest=${path.split('/')[1]}#contact-form` })}<a class="sp-explore" href="/${path}" >Explore ${escape(title)}${arrow}</a></div></div></article>`);
  return `<section class="sp-what ss-products${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-product-grid ss-product-grid-${Math.min(cards.length, 3)}">${cards.join('')}</div></div></section>`;
}

/** Photo beside a short text and a link to the related case study. */
export function relevantExperience({ image, text, button, ...heading }: Omit<Heading, 'id'> & {
  image: { src: string; alt: string; width: number; height: number };
  text: string;
  button: { label: string; href: string };
}) {
  const copy = head({ id: 'relevant-experience', eyebrow: 'Relevant experience', ...heading })
    .replace(/<\/div>$/, `<p class="ss-lead">${escape(text)}</p></div>`);
  return `<section class="sp-what ss-split-sec" aria-labelledby="relevant-experience"><div class="sp-wrap sp-stack"><div class="ss-split"><figure class="ss-split-photo"><img src="${image.src}" alt="${escape(image.alt)}" loading="lazy" width="${image.width}" height="${image.height}" decoding="async"></figure><div class="ss-split-copy">${copy}<a class="sp-cta-btn" href="${button.href}">${escape(button.label)}</a></div></div></div></section>`;
}

const factIcons = [
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span>',
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/><path d="M12 7v4M10 9h4"/></svg></span>',
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg></span>',
];
const stepIcons = [
  '<span class="ss-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg></span>',
  '<span class="ss-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/><path d="M7.5 10.5l2.5 2.5 6-6"/></svg></span>',
  '<span class="ss-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg></span>',
];

interface Client {
  name: string;
  tag: string;
  text: string;
  delivered: string[];
  photo: { src: string; alt: string; width: number; height: number };
}

const chips = (items: string[]) => `<ul class="ss-chips">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`;

/** Case study: photo with the facts, then the need, the scope and the result. */
export function caseStudy({ name, tag, delivered, photo }: Client, { lead, steps }: { lead?: string; steps: Array<{ title: string; text: string }> }) {
  const facts = [['Sector', escape(tag)], ['Client', escape(name)], ['What We Delivered', chips(delivered)]]
    .map(([label, value], index) => `<div><dt>${factIcons[index]}${label}</dt><dd>${value}</dd></div>`).join('');
  const items = steps.map(({ title, text }, index) =>
    `<li class="sp-step sp-step-${index === steps.length - 1 ? 'g' : 'b'}">${stepIcons[index]}<h3>${escape(title)}</h3><p>${escape(text)}</p></li>`).join('');
  return `<section class="sp-what ss-case"><div class="sp-wrap sp-stack"><div class="ss-case-card"><figure class="ss-case-photo"><img class="project-case-photo" src="${photo.src}" alt="${escape(photo.alt)}" loading="eager" width="${photo.width}" height="${photo.height}" decoding="async"></figure><dl class="ss-facts">${facts}</dl></div></div></section><section class="sp-cta ss-clarity" aria-labelledby="inside"><div class="sp-wrap sp-stack"><div class="sp-head"><h2 id="inside" class="sp-title">Inside <span class="sp-c-blue">the project.</span></h2>${lead ? `<p class="ss-lead">${escape(lead)}</p>` : ''}</div><ol class="sp-steps ss-scope">${items}</ol></div></section>`;
}

/** Client cards on Our work, with a filter for each sector that has a card. */
export function workCards(clients: Array<Client & { path: string; filter: { value: string; label: string } }>) {
  const sectors = new Map(clients.map(({ filter }) => [filter.value, filter.label]));
  const filters = [['all', 'All work'], ...sectors].map(([value, label], index) =>
    `<button type="button" class="filter-btn" data-filter="${value}" aria-pressed="${index === 0}">${escape(label)}</button>`).join('');
  const cards = clients.map(({ path, name, tag, text, delivered, photo, filter }) =>
    `<article class="ss-work-card" data-sector="${filter.value}"><figure class="ss-work-photo"><img src="${photo.src}" alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></figure><div class="ss-work-body"><p class="ss-work-tag">${escape(tag)}</p><h3>${escape(name)}</h3><p class="ss-work-text">${escape(text)}</p><div class="ss-delivered"><p class="ss-delivered-label">What We Delivered</p>${chips(delivered)}</div><a class="sp-explore ss-work-link" href="/${path}" aria-label="Read the case study: ${escape(name)}">Read the case study${arrow}</a></div></article>`).join('');
  return `<section class="sp-approach ss-work" aria-labelledby="clients"><div class="sp-wrap sp-stack"><div class="ss-head-row">${head({ id: 'clients', eyebrow: 'Our clients', title: 'Explore', accent: 'our work.' })}</div><div class="filter-row ss-filters" role="group" aria-label="Filter projects">${filters}</div><div class="ss-work-grid work-cards">${cards}</div></div></section>`;
}

/** Smaller product tiles on the home page, under the large product cards. */
export function homeProductTiles(products: Array<{ path: string; title: string; text: string; icon: number }>) {
  if (!products.length) return '';
  const tiles = products.map(({ path, title, text, icon: iconIndex }) =>
    `<li class="pr-tile"><span class="pr-tile-icon">${icon(iconIndex)}</span><div class="pr-tile-copy"><h3 class="pr-tile-name">${escape(title)}</h3><p class="pr-tile-text">${escape(text)}</p></div><div class="pr-actions"><a class="pr-btn" href="/contact?interest=${path.split('/')[1]}#contact-form" aria-label="Book a demo: ${escape(title)}">Book a demo</a><a class="pr-more" href="/${path}" ><span>Explore ${escape(title)}</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></li>`).join('');
  return `<ul class="pr-tiles${products.length === 1 ? ' pr-tiles-1' : ''}">${tiles}</ul>`;
}
