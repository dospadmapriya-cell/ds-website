'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { mountV2Page } from '@/lib/v2Page';
import { BASE_PATH } from '@/lib/htmlPaths';
import { sitePath } from '@/lib/site';
import { FORM_ENDPOINT, FORMS_SEND_DIRECTLY, WEB3FORMS_ENDPOINT, WEB3FORMS_KEY } from '@/lib/forms';

interface PageEnhancerProps {
  page: string;
}

export default function PageEnhancer({ page }: PageEnhancerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showBackTop, setShowBackTop] = useState(false);
  const emailDialogRef = useRef<HTMLDialogElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const lightboxOpener = useRef<HTMLElement>(null);
  const [emailText, setEmailText] = useState('');
  const [emailHref, setEmailHref] = useState('mailto:info@dockingstation.co.in');
  const [lightboxSrc, setLightboxSrc] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('');

  // Home paints its first screen before the browser lays out the sections below it (see
  // "first paint" in globals.css). Once that is on screen, switch the whole page to normal rendering.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => { document.documentElement.dataset.painted = ''; }, 0);
    });
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, []);

  // Support legacy #/slug hash routes
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.startsWith('#/')) {
        const raw = window.location.hash.slice(2);
        const slug = raw.split('?')[0] || '';
        const query = raw.includes('?') ? '?' + raw.split('?')[1] : '';
        window.location.replace(`${sitePath(`/${slug}`)}${query}`);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Back to top scroll listener
  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 650);
      document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Enhance interactive elements inside #main-content on route change
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const disposePage = mountV2Page(main);
    const controller = new AbortController();
    const { signal } = controller;

    // 1. Intercept internal links inside dangerouslySetInnerHTML content for Next.js SPA navigation
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target || e.defaultPrevented || e.button !== 0) return;
      const href = target.getAttribute('href');
      if (!href) return;
      if (
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !target.hasAttribute('target') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.shiftKey &&
        !e.altKey
      ) {
        e.preventDefault();
        const nextHref = href.startsWith(BASE_PATH)
          ? href.slice(BASE_PATH.length) || '/'
          : href;
        router.push(nextHref);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    main.addEventListener('click', handleLinkClick);

    // 2. Scroll reveal observer
    const revealEls = main.querySelectorAll<HTMLElement>('.section-head, .stat-bricks, .service-grid, .client-grid, .product-grid, .process-grid');
    let observer: IntersectionObserver | null = null;
    if (revealEls.length > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
      );
      revealEls.forEach((el) => observer?.observe(el));
    }

    main.querySelectorAll('.tabs').forEach(group => {
      const tabs = [...group.querySelectorAll<HTMLElement>('[role="tab"]')];
      if (!tabs.length) return;
      const panelGroup = group.parentElement?.querySelector<HTMLElement>('.industry-panels');
      const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
      const industryLinks = main.querySelectorAll<HTMLElement>('[data-industry-panel]');
      const mobile = matchMedia('(max-width: 760px)');
      let selected = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];

      function selectTab(tab: HTMLElement, inline = !!panelGroup && mobile.matches) {
        selected = tab;
        tabs.forEach((item, index) => {
          const active = item === selected;
          item.tabIndex = inline || active ? 0 : -1;
          if (inline) item.setAttribute('aria-expanded', String(active));
          else item.setAttribute('aria-selected', String(active));
          const panel = panels[index];
          if (panel) panel.hidden = !active;
          industryLinks.forEach(link => {
            if (link.dataset.industryPanel === panel?.id) link.hidden = !active;
          });
        });
      }

      function syncLayout(inline: boolean) {
        if (!panelGroup) return;
        if (inline) {
          group.setAttribute('role', 'group');
          group.removeAttribute('aria-orientation');
        } else {
          group.setAttribute('role', 'tablist');
          group.setAttribute('aria-orientation', 'vertical');
        }
        tabs.forEach((tab, index) => {
          const panel = panels[index];
          if (inline) {
            tab.removeAttribute('role');
            tab.removeAttribute('aria-selected');
            if (panel) {
              panel.setAttribute('role', 'region');
              tab.after(panel);
            }
          } else {
            tab.setAttribute('role', 'tab');
            tab.removeAttribute('aria-expanded');
            if (panel) {
              panel.setAttribute('role', 'tabpanel');
              panelGroup.append(panel);
            }
          }
        });
        panelGroup.hidden = inline;
      }

      function updateLayout() {
        syncLayout(mobile.matches);
        selectTab(selected);
      }

      updateLayout();
      mobile.addEventListener('change', updateLayout, { signal });
      signal.addEventListener('abort', () => {
        syncLayout(false);
        selectTab(selected, false);
      }, { once: true });
      tabs.forEach((tab, index) => {
        let hoverTimer: ReturnType<typeof setTimeout>;
        tab.addEventListener('click', () => selectTab(tab), { signal });
        tab.addEventListener('pointerenter', event => {
          if (event.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => selectTab(tab), 90);
        }, { signal });
        tab.addEventListener('pointerleave', () => clearTimeout(hoverTimer), { signal });
        signal.addEventListener('abort', () => clearTimeout(hoverTimer), { once: true });
        tab.addEventListener('keydown', event => {
          const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
          if (!keys.includes(event.key)) return;
          event.preventDefault();
          const offset = keys.indexOf(event.key) < 2 ? 1 : -1;
          const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1)! : tabs[(index + offset + tabs.length) % tabs.length];
          selectTab(next);
          next.focus();
        }, { signal });
      });
    });

    main.querySelectorAll<HTMLElement>('[data-ts-slider]').forEach(slider => {
      const viewport = slider.querySelector<HTMLElement>('.ts-viewport');
      const cards = [...slider.querySelectorAll<HTMLElement>('.ts-card')];
      const dots = [...slider.querySelectorAll<HTMLButtonElement>('.ts-dot')];
      const prev = slider.querySelector<HTMLButtonElement>('.ts-prev');
      const next = slider.querySelector<HTMLButtonElement>('.ts-next');
      if (!viewport || !cards.length) return;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      let active = 0;
      let settleTimer: ReturnType<typeof setTimeout>;

      const offset = (index: number) => cards[index].offsetLeft - cards[0].offsetLeft;
      const maxScroll = () => viewport!.scrollWidth - viewport!.clientWidth;
      // The first card that can sit at the left edge with the end of the row in view
      const last = () => Math.max(0, cards.findIndex((_, i) => offset(i) >= maxScroll() - 2));
      // An arrow moves by the number of cards in view
      const perView = () => Math.max(1, Math.floor(viewport!.clientWidth / Math.max(1, cards.length > 1 ? offset(1) : 1)));

      function mark(index: number) {
        active = Math.max(0, Math.min(last(), index));
        const focused = document.activeElement;
        cards.forEach((card, i) => card.classList.toggle('is-active', i === active));
        dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === active)));
        if (prev) prev.disabled = active === 0;
        if (next) next.disabled = active === last();
        // Keep keyboard focus when the arrow just used reaches the end
        if (focused === next && next?.disabled) prev?.focus({ preventScroll: true });
        if (focused === prev && prev?.disabled) next?.focus({ preventScroll: true });
      }

      function show(index: number) {
        mark(index);
        const left = Math.min(offset(active), maxScroll());
        viewport!.scrollTo({ left, behavior: reduced.matches ? 'auto' : 'smooth' });
      }

      // A swipe or trackpad scroll picks the card that now sits at the left edge.
      function syncFromScroll() {
        const x = viewport!.scrollLeft;
        if (x >= maxScroll() - 2) return mark(last());
        const offsets = cards.map((_, i) => Math.abs(offset(i) - x));
        mark(offsets.indexOf(Math.min(...offsets)));
      }

      prev?.addEventListener('click', () => show(active - perView()), { signal });
      next?.addEventListener('click', () => show(active + perView()), { signal });
      dots.forEach((dot, i) => dot.addEventListener('click', () => show(i), { signal }));
      viewport.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        show(active + (event.key === 'ArrowRight' ? 1 : -1));
      }, { signal });
      viewport.addEventListener('scroll', () => {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(syncFromScroll, 120);
      }, { signal, passive: true });
      const resize = new ResizeObserver(() => syncFromScroll());
      resize.observe(viewport);
      signal.addEventListener('abort', () => { clearTimeout(settleTimer); resize.disconnect(); }, { once: true });
      mark(0);
    });

    main.querySelectorAll<HTMLElement>('.hero-card').forEach(rail => {
      const cards = [...rail.querySelectorAll<HTMLElement>('[data-hero-card]')];
      cards.forEach(card => {
        function activate() {
          const open = card.getAttribute('aria-expanded') !== 'true';
          cards.forEach(item => {
            const selected = item === card && open;
            item.classList.toggle('is-open', selected);
            item.setAttribute('aria-expanded', String(selected));
            item.querySelectorAll('p, strong').forEach(detail => detail.setAttribute('aria-hidden', String(!selected)));
          });
        }
        card.addEventListener('click', activate, { signal });
        card.addEventListener('keydown', event => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          activate();
        }, { signal });
      });
    });

    main.querySelectorAll('.checks').forEach(checklist => {
      checklist.addEventListener('change', () => {
        const count = checklist.querySelectorAll('input:checked').length;
        const status = checklist.querySelector('.check-status');
        if (status) status.textContent = count === 3
          ? 'All three checked. The full audit can help identify the next steps.'
          : count ? `${count} of 3 checked.` : '';
      }, { signal });
    });

    main.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach(button => {
      button.addEventListener('click', () => filterWork(main, button.dataset.filter ?? 'all'), { signal });
    });

    // 4. Form submission -> Email review dialog
    const forms = main.querySelectorAll<HTMLFormElement>('form');
    const formHandlers: Array<{ el: HTMLFormElement; fn: (e: SubmitEvent) => void }> = [];
    forms.forEach((form) => {
      if (form.classList.contains('inline-search-bar')) return;
      const fn = (e: SubmitEvent) => {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        const business = form.querySelector<HTMLInputElement>('[name="business"]');
        const reach = form.querySelector<HTMLInputElement>('[name="reach"]');
        const data = new FormData(form);
        const contact = reach?.value.trim() ?? '';
        const digits = contact.replace(/\D/g, '');
        if (business && !business.value.trim()) {
          if (status) status.textContent = 'Enter your business name.';
          business.focus();
          return;
        }
        if (reach && !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || (/^[+()\d\s.-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15))) {
          if (status) status.textContent = 'Enter a valid email address or phone number.';
          reach.setAttribute('aria-invalid', 'true');
          reach.focus();
          return;
        }
        reach?.removeAttribute('aria-invalid');
        if (status) status.textContent = '';
        const audit = form.dataset.kind === 'audit';
        const company = business?.value.trim();
        const lines = company ? [
          `Business: ${company}`,
          `Website or listing: ${String(data.get('site') ?? '').trim() || 'Not provided'}`,
          `Contact: ${contact}`,
        ] : [...data].filter(([, value]) => String(value).trim()).map(([name, value]) => `${name}: ${value}`);
        if (company && !audit) {
          lines.push(`Interest: ${(form.querySelector('select')?.value && form.querySelector('select')?.selectedOptions[0]?.textContent) || 'General enquiry'}`);
          lines.push(`Project: ${String(data.get('message') ?? '').trim() || 'To discuss'}`);
        }
        const body = lines.join('\n');
        const subject = company ? `${audit ? 'Free Digital Audit' : 'Website enquiry'}: ${company}` : `Docking Station Inquiry (${page})`;
        const openEmailDraft = () => {
          setEmailText(body);
          setEmailHref(`mailto:info@dockingstation.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
          emailDialogRef.current?.showModal();
        };
        const setStatus = (text: string, state?: 'sending' | 'success' | 'error') => {
          if (!status) return;
          status.textContent = text;
          if (state) (status as HTMLElement).dataset.state = state;
          else delete (status as HTMLElement).dataset.state;
        };
        const thanks = 'Thank you. Your request has reached our team and we will be in touch soon.';

        // Spam trap ticked: act as if it worked, send nothing.
        if (data.get('botcheck')) {
          form.reset();
          setStatus(thanks, 'success');
          return;
        }
        if (!FORMS_SEND_DIRECTLY) {
          openEmailDraft();
          return;
        }

        const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        if (submit?.disabled) return;
        if (submit) submit.disabled = true;
        form.setAttribute('aria-busy', 'true');
        setStatus('Sending your request…', 'sending');
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
        const interest = form.querySelector('select')?.value ? form.querySelector('select')?.selectedOptions[0]?.textContent ?? '' : '';
        const request = FORM_ENDPOINT
          ? {
              url: FORM_ENDPOINT,
              payload: {
                form: audit ? 'Free Digital Audit' : 'Website enquiry',
                company: company ?? '',
                site: String(data.get('site') ?? '').trim(),
                contact,
                interest,
                message: company ? String(data.get('message') ?? '').trim() : body,
                page: window.location.href,
                botcheck: false,
              },
            }
          : {
              url: WEB3FORMS_ENDPOINT,
              payload: {
                access_key: WEB3FORMS_KEY,
                subject,
                from_name: company ? `${company} (website form)` : 'Docking Station website',
                ...(isEmail && { email: contact }),
                form: audit ? 'Free Digital Audit' : 'Contact enquiry',
                page: window.location.href,
                details: body,
                botcheck: false,
              },
            };
        fetch(request.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(request.payload),
          signal,
        })
          .then(async (response) => {
            const result = await response.json().catch(() => ({}));
            if (!response.ok || !(result.success || result.ok)) throw new Error(result.message || result.error || `HTTP ${response.status}`);
            form.reset();
            setStatus(thanks, 'success');
            window.dispatchEvent(new CustomEvent('ds:lead', { detail: { form: audit ? 'audit' : 'contact' } }));
          })
          .catch(() => {
            if (signal.aborted) return;
            setStatus('We could not send your request just now. You can send it by email instead.', 'error');
            openEmailDraft();
          })
          .finally(() => {
            if (submit) submit.disabled = false;
            form.removeAttribute('aria-busy');
          });
      };
      form.addEventListener('submit', fn);
      formHandlers.push({ el: form, fn });
    });

    const emailDialog = emailDialogRef.current;
    const lightbox = lightboxRef.current;
    main.querySelectorAll<HTMLElement>('.gallery-open, .gallery-item img, [data-lightbox] img').forEach(trigger => {
      if (trigger.matches('img') && trigger.closest('.gallery-open')) return;
      trigger.addEventListener('click', () => {
        const img = trigger instanceof HTMLImageElement ? trigger : trigger.querySelector('img');
        if (!img) return;
        lightboxOpener.current = trigger;
        setLightboxSrc(img.currentSrc || img.src);
        setLightboxAlt(img.alt || 'Gallery image');
        lightboxRef.current?.showModal();
      }, { signal });
    });

    return () => {
      main.removeEventListener('click', handleLinkClick);
      observer?.disconnect();
      controller.abort();
      formHandlers.forEach(({ el, fn }) => el.removeEventListener('submit', fn));
      emailDialog?.close();
      lightbox?.close();
      disposePage();
    };
  }, [pathname, page, router]);

  return (
    <>
      <Suspense fallback={null}>
        <PageQueryControls page={page} />
      </Suspense>
      <dialog
        ref={emailDialogRef}
        id="email-review"
        aria-labelledby="email-title"
        onClick={(e) => {
          closeFromBackdrop(e);
        }}
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close email preview"
          onClick={() => emailDialogRef.current?.close()}
        >
          ×
        </button>
        <h2 id="email-title">Review your request.</h2>
        <p>These details will be included in your email draft.</p>
        <pre id="email-content">{emailText}</pre>
        <p>Nothing has been sent. Open the draft in your email app, then send it to complete your request.</p>
        <div className="actions">
          <a className="btn btn-primary ds-gloss unified-button ds-lux" id="email-draft" href={emailHref}>
            <span className="inner ds-lux-in">Open email draft</span>
          </a>
        </div>
      </dialog>

      <dialog
        ref={lightboxRef}
        className="gallery-lightbox"
        id="gallery-lightbox"
        aria-labelledby="gallery-lightbox-title"
        onClose={() => lightboxOpener.current?.focus({ preventScroll: true })}
        onClick={(e) => {
          closeFromBackdrop(e);
        }}
      >
        <div className="gallery-lightbox-head">
          <h2 id="gallery-lightbox-title">{lightboxAlt || 'Gallery'}</h2>
          <button
            className="gallery-lightbox-close"
            type="button"
            aria-label="Close photo"
            onClick={() => lightboxRef.current?.close()}
          >
            ×
          </button>
        </div>
        {lightboxSrc && <img src={lightboxSrc} alt={lightboxAlt} />}
      </dialog>

      <button
        className={`back-top${showBackTop ? ' visible' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 14 6-6 6 6" />
        </svg>
      </button>
    </>
  );
}

function closeFromBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
}

function filterWork(main: HTMLElement, sector: string) {
  main.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === sector));
  });
  main.querySelectorAll<HTMLElement>('.work-cards > [data-sector]').forEach(card => {
    card.hidden = sector !== 'all' && card.dataset.sector !== sector;
  });
}

function PageQueryControls({ page }: { page: string }) {
  const params = useSearchParams();
  const sector = params.get('sector');
  const interest = params.get('interest');

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;
    if (page === 'work') {
      const known = [...main.querySelectorAll<HTMLButtonElement>('.filter-btn')].some(button => button.dataset.filter === sector);
      filterWork(main, known && sector ? sector : 'all');
    }
    if (page === 'contact') {
      const select = main.querySelector<HTMLSelectElement>('select[name="interest"]');
      if (select) select.value = [...select.options].some(option => option.value === interest)
        ? interest!
        : (select.options[0]?.value ?? '');
    }
  }, [page, interest, sector]);

  return null;
}
