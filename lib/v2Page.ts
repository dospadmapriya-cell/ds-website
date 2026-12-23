import { heroIcons, reasonIcons, waves } from './v2Artwork';
import { mountJourney, mountServicePathway } from './v2Journey';

const blobs = '<div class="ds-blob b1"></div><div class="ds-blob b2"></div>';
const dots = '<div class="ds-dots"></div>';
const finePointer = '(hover: hover) and (pointer: fine)';

function decoration(target: Element, className: string, markup: string) {
  const layer = document.createElement('div');
  layer.className = className;
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = markup;
  target.prepend(layer);
  return layer;
}

function icon(graphic: string, id: string, end: string, className: string, start = '#16A9E0') {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient></defs>${graphic}</svg>`;
}

function addHero(main: HTMLElement) {
  const hero = main.querySelector('.hero-reference');
  if (!hero) return;
  decoration(hero, 'ds-bgfx', blobs + '<div class="ds-blob b3"></div>' + dots + waves.replaceAll('dswg', 'hero-wg').replaceAll('dswf', 'hero-wf'));
  hero.querySelectorAll<HTMLElement>('.hero-copy > *, .hero-visual-grid').forEach((element, index) => {
    element.classList.add('ds-in');
    element.style.animationDelay = element.matches('.hero-visual-grid') ? '.25s' : `${index * .1}s`;
  });
  hero.querySelectorAll('.benefit').forEach((benefit, index) => {
    benefit.querySelector('.icon-box')?.insertAdjacentHTML('beforeend', icon(heroIcons[index], `dsg${index + 1}`, '#8CC63E', 'ds-ico'));
    const reveal = decoration(benefit, `ds-reveal ${index % 2 ? 'g' : 'b'}`, '<span class="t"></span><span class="d"></span>');
    reveal.querySelector('.t')!.textContent = benefit.querySelector('b, h2')?.textContent?.trim() ?? '';
    reveal.querySelector('.d')!.textContent = benefit.querySelector('p')?.textContent?.trim() ?? '';
    benefit.append(reveal);
  });
}

function addServiceFlips(main: HTMLElement, signal: AbortSignal) {
  const grid = main.querySelector<HTMLElement>('#services .service-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll<HTMLElement>('.service-card')];
  const pointer = matchMedia(finePointer);
  function flip(selected?: HTMLElement) {
    cards.forEach(card => card.classList.toggle('ds-flip-on', card === selected));
  }
  for (const card of cards) {
    const link = card.querySelector<HTMLAnchorElement>('.card-text-link');
    const heading = card.querySelector('h3');
    const description = card.querySelector('p');
    if (!link || !heading || !description) continue;
    card.dataset.dsFlip = '1';
    const faces = document.createElement('div');
    faces.className = 'ds-sflip';
    faces.innerHTML = '<div class="ds-sface ds-sfront"></div><div class="ds-sface ds-sback"></div>';
    link.setAttribute('aria-label', `Explore ${heading.textContent?.trim()}`);
    const frontLink = link.cloneNode(true) as HTMLAnchorElement;
    frontLink.tabIndex = -1;
    frontLink.setAttribute('aria-hidden', 'true');
    faces.firstElementChild!.append(...card.querySelectorAll('.service-card-photo, .service-card-top, h3'), frontLink);
    faces.lastElementChild!.append(description, link);
    card.prepend(faces);
    card.addEventListener('pointerenter', () => {
      if (pointer.matches) flip(card);
    }, { signal });
    card.addEventListener('focusin', event => {
      if ((event.target as Element).matches(':focus-visible')) flip(card);
    }, { signal });
  }
  grid.addEventListener('pointerleave', () => {
    if (pointer.matches && !grid.querySelector(':focus-visible')) flip();
  }, { signal });
  grid.addEventListener('focusout', event => {
    if (!grid.contains((event as FocusEvent).relatedTarget as Node)) flip();
  }, { signal });
  grid.addEventListener('click', event => {
    const card = (event.target as Element).closest<HTMLElement>('.service-card');
    if (pointer.matches || !card || card.classList.contains('ds-flip-on')) return;
    event.preventDefault();
    flip(card);
  }, { capture: true, signal });
  document.addEventListener('click', event => {
    if (!pointer.matches && !grid.contains(event.target as Node)) flip();
  }, { signal });
  addServiceScrollDots(grid, cards, signal);
  return grid;
}

function addServiceScrollDots(grid: HTMLElement, cards: HTMLElement[], signal: AbortSignal) {
  if (cards.length < 2) return;
  grid.id ||= 'home-service-cards';
  const controls = document.createElement('div');
  controls.className = 'service-scroll-dots';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Service cards scroll controls');
  const buttons = ['Previous service', 'Next service'].map(label => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-controls', grid.id);
    controls.append(button);
    return button;
  });
  grid.after(controls);

  function getPosition() {
    const start = grid.getBoundingClientRect().left + grid.clientLeft;
    const padding = parseFloat(getComputedStyle(grid).scrollPaddingInlineStart) || 0;
    const end = grid.scrollWidth - grid.clientWidth;
    const positions = cards.map(card => {
      const offset = card.getBoundingClientRect().left - start + grid.scrollLeft - padding;
      return Math.min(end, Math.max(0, offset));
    });
    const index = positions.reduce((closest, position, candidate) =>
      Math.abs(position - grid.scrollLeft) < Math.abs(positions[closest] - grid.scrollLeft)
        ? candidate : closest, 0);
    return { positions, index, end };
  }

  function update() {
    const { index, end } = getPosition();
    buttons[0].setAttribute('aria-disabled', String(index === 0));
    buttons[1].setAttribute('aria-disabled', String(end <= 1 || index === cards.length - 1));
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      const position = getPosition();
      const next = position.index + (index === 0 ? -1 : 1);
      if (next < 0 || next >= cards.length) return;
      grid.scrollTo({ left: position.positions[next], behavior: 'instant' });
      update();
    }, { signal });
  });
  grid.addEventListener('scroll', update, { passive: true, signal });
  const resize = new ResizeObserver(update);
  resize.observe(grid);
  signal.addEventListener('abort', () => resize.disconnect(), { once: true });
  update();
}

function addCardDetails(main: HTMLElement, signal: AbortSignal) {
  const reasons = [...main.querySelectorAll<HTMLElement>('#why .reason')];
  reasons.forEach((reason, index) => {
    const id = `dwg${index}`;
    reason.querySelector('.check-icon')?.insertAdjacentHTML('beforeend', icon(reasonIcons[index].replaceAll('{n}', String(index)), id, '#4E8A12', 'ds-ico2', '#0B9FD0'));
    reason.tabIndex = 0;
    reason.setAttribute('role', 'button');
    reason.setAttribute('aria-pressed', 'false');
    function toggle() {
      const active = !reason.classList.contains('ds-active');
      reasons.forEach(card => {
        const selected = active && card === reason;
        card.classList.toggle('ds-active', selected);
        card.setAttribute('aria-pressed', String(selected));
      });
    }
    reason.addEventListener('click', toggle, { signal });
    reason.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    }, { signal });
  });

  // FAQ questions already have their button in the page markup
  main.querySelectorAll('details summary').forEach(summary => {
    if (summary.querySelector('.ds-faq-x')) return;
    summary.insertAdjacentHTML('beforeend', '<span class="ds-faq-x" aria-hidden="true"></span>');
  });
  main.querySelectorAll('.service-card a.card-text-link').forEach(link => {
    if (link.hasAttribute('aria-label')) return;
    const title = link.closest('.service-card')?.querySelector('h3')?.textContent?.trim();
    if (title) link.setAttribute('aria-label', `Explore ${title}`);
  });
  main.querySelectorAll('a.card-text-link').forEach(link => {
    link.classList.add(/^(learn more|read|see|view|explore)/i.test(link.textContent?.trim() ?? '') ? 'ds-sec' : 'ds-pri');
  });
  main.querySelectorAll<HTMLElement>('.btn-primary, .btn-green, button.btn, button[type=submit], #industries a.text-link.unified-button, .ds-pri').forEach(element => {
    if (element.matches('.sp-flat')) return;
    element.classList.add('ds-lux');
    const inner = element.querySelector(':scope > .inner') ?? document.createElement('span');
    inner.classList.add('ds-lux-in');
    if (!inner.parentElement) {
      inner.append(...element.childNodes);
      element.append(inner);
    }
  });
}

export function mountV2Page(main: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  const original = main.innerHTML;
  const firstSection = main.firstElementChild;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = [...main.querySelectorAll<HTMLElement>(':scope > section.section:not(.audit)')];
  sections.forEach((section, index) => decoration(section, `ds-amb${index % 2 ? ' flip' : ''}`, blobs + dots));
  const audit = main.querySelector(':scope > .audit');
  if (audit) decoration(audit, 'ds-amb dark', waves.replaceAll('dswg', 'audit-wg').replaceAll('dswf', 'audit-wf'));
  addHero(main);
  const serviceGrid = addServiceFlips(main, signal);
  const stopPathways = [...main.querySelectorAll<HTMLElement>('.service-grid:not(#services .service-grid)')]
    .map(grid => mountServicePathway(grid, reduced));
  const pills = main.querySelector<HTMLElement>('.ds-pills') ?? undefined;
  if (pills && !reduced.matches && pills.getBoundingClientRect().top >= innerHeight * .9) {
    pills.classList.add('ds-rvp');
  }
  addCardDetails(main, signal);

  const textNodes = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode: node => /e-commerce/i.test(node.textContent ?? '') && !node.parentElement?.closest('script, style, textarea, option')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  const commerceLabels: Text[] = [];
  while (textNodes.nextNode()) commerceLabels.push(textNodes.currentNode as Text);
  for (const node of commerceLabels) {
    const parts = node.data.split(/(e-commerce)/gi).map((text, index) => {
      if (index % 2 === 0) return document.createTextNode(text);
      const label = document.createElement('span');
      label.className = 'ds-nw';
      label.textContent = text;
      return label;
    });
    node.replaceWith(...parts);
  }

  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('ds-on');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 120px 0px', threshold: 0.01 });
  main.querySelectorAll('section:not(.hero) h2, .section-head, .card, .service-card, .case-card, article, figure:not(.hero-photo-frame), details, form, .product-feature').forEach(element => {
    if (reduced.matches || element.closest('.hero, .ds-rv') || element.getBoundingClientRect().top < innerHeight * .9) return;
    element.classList.add('ds-rv');
    reveal.observe(element);
  });

  main.addEventListener('focusin', event => {
    const element = (event.target as Element).closest('.ds-rv');
    element?.classList.add('ds-on');
    if (element) reveal.unobserve(element);
  }, { signal });

  const stopJourney = mountJourney(serviceGrid, pills, reduced);
  return () => {
    controller.abort();
    reveal.disconnect();
    stopJourney();
    stopPathways.forEach(stop => stop());
    if (main.firstElementChild === firstSection) main.innerHTML = original;
  };
}
