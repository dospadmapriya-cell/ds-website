'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface PageEnhancerProps {
  page: string;
  group: string;
}

export default function PageEnhancer({ page, group }: PageEnhancerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showBackTop, setShowBackTop] = useState(false);
  const emailDialogRef = useRef<HTMLDialogElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const [emailText, setEmailText] = useState('');
  const [emailHref, setEmailHref] = useState('mailto:info@dockingstation.co.in');
  const [lightboxSrc, setLightboxSrc] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('');

  // Sync body dataset attributes
  useEffect(() => {
    document.body.dataset.page = page;
    document.body.dataset.group = group;
  }, [page, group]);

  // Support legacy #/slug hash routes
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.startsWith('#/')) {
        const raw = window.location.hash.slice(2);
        const slug = raw.split('?')[0] || '';
        const query = raw.includes('?') ? '?' + raw.split('?')[1] : '';
        router.replace(`/${slug}${query}`);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [router]);

  // Back to top scroll listener
  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Enhance interactive elements inside #main-content on route change
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    // 1. Intercept internal links inside dangerouslySetInnerHTML content for Next.js SPA navigation
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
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
        router.push(href);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    main.addEventListener('click', handleLinkClick);

    // 2. Scroll reveal observer
    const revealEls = main.querySelectorAll<HTMLElement>('[data-reveal], .reveal');
    let observer: IntersectionObserver | null = null;
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible', 'revealed');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => observer?.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible', 'revealed'));
    }

    // 3. Hero card accordion
    const heroAccordionItems = main.querySelectorAll<HTMLElement>('.hero-card-item, [data-accordion-trigger]');
    const accordionHandlers: Array<{ el: HTMLElement; fn: () => void }> = [];
    heroAccordionItems.forEach((item) => {
      const fn = () => {
        const isOpen = item.classList.contains('is-open') || item.getAttribute('aria-expanded') === 'true';
        heroAccordionItems.forEach((other) => {
          other.classList.remove('is-open');
          if (other.hasAttribute('aria-expanded')) other.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          if (item.hasAttribute('aria-expanded')) item.setAttribute('aria-expanded', 'true');
        }
      };
      item.addEventListener('click', fn);
      accordionHandlers.push({ el: item, fn });
    });

    // 4. Form submission -> Email review dialog
    const forms = main.querySelectorAll<HTMLFormElement>('form');
    const formHandlers: Array<{ el: HTMLFormElement; fn: (e: SubmitEvent) => void }> = [];
    forms.forEach((form) => {
      if (form.classList.contains('inline-search-bar')) return;
      const fn = (e: SubmitEvent) => {
        e.preventDefault();
        const fd = new FormData(form);
        const lines: string[] = [];
        fd.forEach((val, key) => {
          if (String(val).trim()) lines.push(`${key}: ${val}`);
        });
        const body = lines.join('\n');
        setEmailText(body || 'Request submitted from Docking Station website.');
        const subject = encodeURIComponent(`Docking Station Inquiry (${page})`);
        setEmailHref(`mailto:info@dockingstation.co.in?subject=${subject}&body=${encodeURIComponent(body)}`);
        emailDialogRef.current?.showModal();
      };
      form.addEventListener('submit', fn);
      formHandlers.push({ el: form, fn });
    });

    // 5. Gallery lightbox triggers
    const galleryImgs = main.querySelectorAll<HTMLImageElement>('.gallery-item img, [data-lightbox] img');
    const imgHandlers: Array<{ el: HTMLImageElement; fn: () => void }> = [];
    galleryImgs.forEach((img) => {
      img.style.cursor = 'zoom-in';
      const fn = () => {
        setLightboxSrc(img.src);
        setLightboxAlt(img.alt || 'Gallery image');
        lightboxRef.current?.showModal();
      };
      img.addEventListener('click', fn);
      imgHandlers.push({ el: img, fn });
    });

    return () => {
      main.removeEventListener('click', handleLinkClick);
      observer?.disconnect();
      accordionHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
      formHandlers.forEach(({ el, fn }) => el.removeEventListener('submit', fn));
      imgHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
    };
  }, [pathname, page, router]);

  return (
    <>
      <dialog
        ref={emailDialogRef}
        id="email-review"
        aria-labelledby="email-title"
        onClick={(e) => {
          if (e.target === emailDialogRef.current) emailDialogRef.current.close();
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
          <a className="btn btn-primary ds-gloss unified-button" id="email-draft" href={emailHref}>
            <span className="inner">Open email draft</span>
          </a>
        </div>
      </dialog>

      <dialog
        ref={lightboxRef}
        className="gallery-lightbox"
        id="gallery-lightbox"
        aria-label="Image preview"
        onClick={(e) => {
          if (e.target === lightboxRef.current) lightboxRef.current.close();
        }}
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close image preview"
          onClick={() => lightboxRef.current?.close()}
        >
          ×
        </button>
        {lightboxSrc && <img src={lightboxSrc} alt={lightboxAlt} style={{ maxWidth: '100%', height: 'auto', borderRadius: '12px' }} />}
      </dialog>

      <button
        className={`back-top${showBackTop ? ' visible' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 14 6-6 6 6" />
        </svg>
      </button>
    </>
  );
}
