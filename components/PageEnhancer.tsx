'use client';

import React, { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { mountV2Page } from '@/lib/v2Page';
import { BASE_PATH } from '@/lib/htmlPaths';
import { sitePath } from '@/lib/site';
import { PHONE_HREF } from '@/lib/company';
import { FORM_ENDPOINT, FORMS_SEND_DIRECTLY, WEB3FORMS_ENDPOINT, WEB3FORMS_KEY } from '@/lib/forms';

interface PageEnhancerProps {
  page: string;
}

/** An email address, or a phone number of 7 to 15 digits. api/send-mail.mjs checks the same. */
function isReachable(value: string) {
  const digits = value.replace(/\D/g, '');
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    || (/^[+()\d\s.-]+$/.test(value) && digits.length >= 7 && digits.length <= 15);
}

// The section a clicked link asked for, kept while its page opens
let sectionToOpen = '';

/** Glides the page to a section over about a second; any scroll, touch or key press from the visitor stops it. */
function glideTo(section: HTMLElement) {
  // Layout position, so the fade-in movement of a section that is still appearing does not shift the target
  const target = () => {
    let top = 0;
    for (let node: HTMLElement | null = section; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
    const space = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
      + (parseFloat(getComputedStyle(section).scrollMarginTop) || 0);
    return Math.max(0, Math.min(top - space, document.documentElement.scrollHeight - window.innerHeight));
  };
  const moveTo = (top: number) => window.scrollTo({ top, behavior: 'instant' });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return moveTo(target());

  const from = window.scrollY;
  const duration = 1000;
  const stop = new AbortController();
  const options = { signal: stop.signal, passive: true };
  for (const name of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.addEventListener(name, () => stop.abort(), options);
  let start = 0;
  const step = (now: number) => {
    if (stop.signal.aborted || !section.isConnected) return stop.abort();
    start ||= now;
    const time = Math.min(1, (now - start) / duration);
    const eased = time < .5 ? 4 * time ** 3 : 1 - (2 - 2 * time) ** 3 / 2;
    moveTo(from + (target() - from) * eased);
    if (time < 1) requestAnimationFrame(step);
    else stop.abort();
  };
  requestAnimationFrame(step);
}

export default function PageEnhancer({ page }: PageEnhancerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showBackTop, setShowBackTop] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const emailDialogRef = useRef<HTMLDialogElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const lightboxOpener = useRef<HTMLElement>(null);
  const [emailText, setEmailText] = useState('');
  const [emailHref, setEmailHref] = useState('mailto:info@dockingstation.co.in');
  const [photos, setPhotos] = useState<Array<{ src: string; alt: string; title: string }>>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photo = photos[photoIndex];
  const showPhoto = (step: number) => setPhotoIndex((photoIndex + step + photos.length) % photos.length);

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

  // Links to a section, such as Free Digital Audit, glide to it. On the same page the glide starts
  // from where the visitor is; on another page it starts from the top once that page is open.
  // These links use scroll={false}, so the router does not jump there first.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        || link.target || link.origin !== window.location.origin) return;
      const id = link.hash.startsWith('#/') ? '' : link.hash.slice(1);
      const samePage = link.pathname === window.location.pathname;
      sectionToOpen = samePage ? '' : id;
      const section = samePage && id && document.getElementById(id);
      if (section) glideTo(section);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  useLayoutEffect(() => {
    const section = sectionToOpen && document.getElementById(sectionToOpen);
    if (!section) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    const timer = setTimeout(() => {
      sectionToOpen = '';
      glideTo(section);
    }, 300);
    return () => clearTimeout(timer);
  }, [page]);

  // The phone action bar steps aside while a form is on screen, so it never covers the form or its button
  useEffect(() => {
    const visible = new Set<Element>();
    const watch = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      });
      setFormInView(visible.size > 0);
    }, { rootMargin: '-100px 0px -80px' });
    document.querySelectorAll('#main-content .enquiry-form').forEach(form => watch.observe(form));
    return () => {
      watch.disconnect();
      setFormInView(false);
    };
  }, [page]);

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
        const toSection = nextHref.includes('#');
        router.push(nextHref, { scroll: !toSection });
        if (!toSection) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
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
      const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
      const industryLinks = main.querySelectorAll<HTMLElement>('[data-industry-panel]');
      const phone = matchMedia('(max-width: 760px)');
      let selected = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];

      function selectTab(tab: HTMLElement) {
        const changed = tab !== selected;
        selected = tab;
        tabs.forEach((item, index) => {
          const active = item === selected;
          item.tabIndex = active ? 0 : -1;
          item.setAttribute('aria-selected', String(active));
          const panel = panels[index];
          if (panel) panel.hidden = !active;
          industryLinks.forEach(link => {
            if (link.dataset.industryPanel === panel?.id) link.hidden = !active;
          });
        });
        // On phones the tabs stay in view while reading, so a new tab's content opens from its start
        const browser = group.closest<HTMLElement>('.in-browser');
        if (changed && browser && phone.matches && browser.getBoundingClientRect().top < parseFloat(getComputedStyle(group).top)) {
          browser.scrollIntoView({ behavior: 'instant' });
        }
      }

      selectTab(selected);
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

    // Endless slider: cards that are out of view move from one end of the row to the other,
    // so it never runs out in either direction and no card is duplicated.
    main.querySelectorAll<HTMLElement>('[data-ts-slider]').forEach(slider => {
      const viewport = slider.querySelector<HTMLElement>('.ts-viewport');
      if (!viewport || viewport.children.length < 2) return;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const cards = () => [...viewport.children] as HTMLElement[];
      const step = () => cards()[1].offsetLeft - cards()[0].offsetLeft;
      const spare = () => cards().length - Math.floor(viewport.clientWidth / step());
      let target = cards()[0];
      let touching = false;
      let settleTimer: ReturnType<typeof setTimeout>;
      let frame = 0;
      let queued = 0;

      const jump = (left: number) => viewport.scrollTo({ left, behavior: 'instant' });

      function stopGlide() {
        if (!frame) return;
        cancelAnimationFrame(frame);
        frame = 0;
        viewport!.style.scrollSnapType = '';
      }

      // Eases to a position. Snapping is off while it moves, so the two don't pull against each other.
      function glide(left: number, duration: number) {
        const moving = frame !== 0;
        const from = viewport!.scrollLeft;
        if (reduced.matches || Math.abs(left - from) < 1) {
          stopGlide();
          jump(left);
          return;
        }
        cancelAnimationFrame(frame);
        viewport!.style.scrollSnapType = 'none';
        let start = 0;
        const move = (now: number) => {
          start ||= now;
          const t = Math.min(1, (now - start) / duration);
          // A click during a move carries on at speed; otherwise it starts and ends gently
          const eased = moving ? 1 - (1 - t) ** 3 : (1 - Math.cos(Math.PI * t)) / 2;
          jump(from + (left - from) * eased);
          if (t < 1) {
            frame = requestAnimationFrame(move);
            return;
          }
          stopGlide();
          if (queued) {
            const next = queued > 0 ? 1 : -1;
            queued -= next;
            go(next, 450);
          } else settleSoon();
        };
        frame = requestAnimationFrame(move);
      }

      // Positive: first cards go to the end. Negative: last cards go to the start.
      function rotate(count: number) {
        const left = viewport!.scrollLeft - count * step();
        for (let i = 0; i < Math.abs(count); i += 1) {
          if (count > 0) viewport!.append(viewport!.firstElementChild!);
          else viewport!.prepend(viewport!.lastElementChild!);
        }
        jump(left);
      }

      function go(direction: 1 | -1, duration = 700) {
        if (!step() || spare() < 1) return;
        let index = cards().indexOf(target) + direction;
        if (index < 0 || index > spare()) {
          const left = viewport!.scrollLeft - direction * step();
          if (left < -1 || left > spare() * step() + 1) {
            // The card to move is still in view: wait for the current move to finish
            if (frame) {
              queued += direction;
              return;
            }
            jump((index - direction) * step());
          }
          rotate(direction);
          index -= direction;
        }
        target = cards()[index];
        glide(index * step(), duration);
      }

      // Once the row rests, keep spare cards on both sides so a swipe can go either way.
      function settle() {
        if (touching || frame || !step() || spare() < 1) return;
        const index = Math.max(0, Math.min(spare(), Math.round(viewport!.scrollLeft / step())));
        target = cards()[index];
        if (viewport!.contains(document.activeElement)) return;
        const shift = index - Math.floor(spare() / 2);
        if (shift) rotate(shift);
      }

      function settleSoon() {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(settle, 150);
      }

      // On phones and touch screens a tap opens a card to show its text; its arrow button is the link.
      // The row waits while a card is open.
      const tapToOpen = matchMedia('(max-width: 640px), (hover: none)');
      function openCard(opened?: HTMLElement) {
        cards().forEach(card => {
          const open = card === opened;
          card.classList.toggle('is-open', open);
          const button = card.querySelector<HTMLElement>('.sv-go');
          if (!button) return;
          button.tabIndex = open ? 0 : -1;
          button.setAttribute('aria-hidden', String(!open));
        });
      }
      viewport.addEventListener('click', event => {
        const card = (event.target as Element).closest<HTMLElement>('.ts-card');
        if (!tapToOpen.matches || !card || (event.target as Element).closest('a')) return;
        openCard(card.classList.contains('is-open') ? undefined : card);
      }, { signal });

      slider.querySelector('.ts-prev')?.addEventListener('click', () => { openCard(); go(-1); }, { signal });
      slider.querySelector('.ts-next')?.addEventListener('click', () => { openCard(); go(1); }, { signal });
      viewport.addEventListener('scroll', settleSoon, { signal, passive: true });
      viewport.addEventListener('touchstart', () => { touching = true; queued = 0; stopGlide(); }, { signal, passive: true });
      viewport.addEventListener('wheel', event => { if (event.deltaX) { queued = 0; stopGlide(); } }, { signal, passive: true });
      ['touchend', 'touchcancel'].forEach(type =>
        viewport.addEventListener(type, () => { touching = false; settleSoon(); }, { signal, passive: true }));
      // On touch screens, make room on both sides before the first swipe
      const resize = new ResizeObserver(() => { if (matchMedia('(pointer: coarse)').matches) settleSoon(); });
      resize.observe(viewport);

      // Moves on by itself every 4 seconds while in view. It waits while someone points at it,
      // touches it or reaches it by keyboard, and stays still for people who prefer reduced motion.
      let inView = false;
      let paused = false;
      let autoTimer: ReturnType<typeof setTimeout>;
      const inUse = () => touching || document.hidden || reduced.matches
        || (matchMedia('(hover: hover)').matches && slider.matches(':hover'))
        || paused || !!slider.querySelector(':focus-visible, .is-open');
      function autoPlay() {
        clearTimeout(autoTimer);
        if (!inView) return;
        autoTimer = setTimeout(() => {
          if (!inUse()) go(1, 1100);
          autoPlay();
        }, 4000);
      }
      const pauseButton = slider.querySelector('.ts-pause');
      pauseButton?.addEventListener('click', () => {
        paused = !paused;
        pauseButton.classList.toggle('is-paused', paused);
        pauseButton.setAttribute('aria-label', paused ? 'Play the services slider' : 'Pause the services slider');
      }, { signal });
      const watch = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (!inView) openCard();
        autoPlay();
      }, { threshold: 0.5 });
      watch.observe(slider);
      ['pointerleave', 'focusout', 'click', 'touchend'].forEach(type =>
        slider.addEventListener(type, autoPlay, { signal, passive: true }));

      signal.addEventListener('abort', () => {
        clearTimeout(settleTimer);
        clearTimeout(autoTimer);
        stopGlide();
        resize.disconnect();
        watch.disconnect();
      }, { once: true });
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

      // The phone or email field shows its message right under it: on leaving the field, and on sending
      const reachField = form.querySelector<HTMLInputElement>('[name="reach"]');
      const reachError = document.createElement('p');
      reachError.className = 'field-error';
      reachError.id = `${reachField?.id}-error`;
      reachError.setAttribute('role', 'alert');
      const checkReach = () => {
        if (!reachField) return true;
        const valid = isReachable(reachField.value.trim());
        reachError.textContent = valid ? '' : 'Enter a valid email address or phone number.';
        if (valid) reachField.removeAttribute('aria-invalid');
        else reachField.setAttribute('aria-invalid', 'true');
        return valid;
      };
      if (reachField) {
        reachField.closest('.field')?.append(reachError);
        reachField.setAttribute('aria-describedby', reachError.id);
        reachField.addEventListener('blur', () => { if (reachField.value.trim()) checkReach(); }, { signal });
        reachField.addEventListener('input', () => {
          if (reachError.textContent && (!reachField.value.trim() || isReachable(reachField.value.trim()))) {
            reachError.textContent = '';
            reachField.removeAttribute('aria-invalid');
          }
        }, { signal });
        signal.addEventListener('abort', () => reachError.remove(), { once: true });
      }

      const fn = (e: SubmitEvent) => {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        const business = form.querySelector<HTMLInputElement>('[name="business"]');
        const reach = form.querySelector<HTMLInputElement>('[name="reach"]');
        const data = new FormData(form);
        const contact = reach?.value.trim() ?? '';
        if (business && !business.value.trim()) {
          if (status) status.textContent = 'Enter your business name.';
          business.focus();
          return;
        }
        if (!checkReach()) {
          if (status) status.textContent = '';
          reach?.focus();
          return;
        }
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
    const openers = [...main.querySelectorAll<HTMLElement>('.gallery-open')].filter(opener => opener.querySelector('img'));
    openers.forEach((opener, index) => {
      opener.addEventListener('click', () => {
        lightboxOpener.current = opener;
        setPhotos(openers.map(item => {
          const img = item.querySelector('img')!;
          const caption = item.closest('figure')?.querySelector('figcaption')?.textContent?.trim();
          return { src: img.src, alt: img.alt, title: caption || img.alt || 'Photo' };
        }));
        setPhotoIndex(index);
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
        onKeyDown={(e) => {
          if (photos.length < 2 || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
          e.preventDefault();
          showPhoto(e.key === 'ArrowRight' ? 1 : -1);
        }}
        onClick={(e) => {
          closeFromBackdrop(e);
        }}
      >
        {photo && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={photo.src} src={photo.src} alt={photo.alt} width={1600} height={1200} />
            <div className="gallery-lightbox-bar">
              <p id="gallery-lightbox-title" className="gallery-lightbox-title" aria-live="polite">{photo.title}</p>
              {photos.length > 1 && (
                <div className="gallery-lightbox-nav">
                  <span className="gallery-lightbox-count">{photoIndex + 1} / {photos.length}</span>
                  <button type="button" aria-label="Previous photo" onClick={() => showPhoto(-1)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  </button>
                  <button type="button" aria-label="Next photo" onClick={() => showPhoto(1)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              )}
            </div>
          </>
        )}
        <button
          className="gallery-lightbox-close"
          type="button"
          aria-label="Close photo"
          onClick={() => lightboxRef.current?.close()}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </dialog>

      <nav className={`action-bar${formInView ? ' is-away' : ''}`} aria-label="Quick actions">
        <a className="action-bar-call" href={PHONE_HREF}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          Call
        </a>
        {page.startsWith('products/')
          ? <Link className="action-bar-audit" href={`/contact?interest=${page.slice('products/'.length)}#contact-form`} scroll={false}>Book a Demo</Link>
          : <Link className="action-bar-audit" href="/audit#audit-form" scroll={false}>Free Digital Audit</Link>}
      </nav>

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
