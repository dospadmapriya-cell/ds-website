'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PAGES } from '@/data/pages';
import { mountPressFeedback } from '@/lib/v2Press';

interface SearchResult {
  slug: string;
  title: string;
  snippet: string;
}

let searchIndex: Array<{ slug: string; title: string; content: string; searchable: string }> | undefined;

function getSearchIndex() {
  return searchIndex ??= Object.entries(PAGES).map(([slug, page]) => {
    const source = new DOMParser().parseFromString(page.body, 'text/html');
    const content = (source.body.textContent ?? '').replace(/\s+/g, ' ').trim();
    return { slug, title: page.title, content, searchable: `${page.title} ${content}`.toLowerCase() };
  });
}

export default function Header() {
  const pathname = usePathname();
  useEffect(mountPressFeedback, []);
  const slug = pathname.split('/').filter(Boolean).at(-1) ?? 'index';
  return <SiteHeader key={pathname} group={Object.hasOwn(PAGES, slug) ? PAGES[slug].group : undefined} />;
}

function SiteHeader({ group }: { group?: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const hoverClose = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverMenu = useRef<string | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const update = () => document.documentElement.style.setProperty('--ds-hh', `${header.getBoundingClientRect().height}px`);
    const resize = new ResizeObserver(update);
    resize.observe(header);
    update();
    return () => resize.disconnect();
  }, []);

  // Close menus on outside click or Escape
  useEffect(() => {
    const header = headerRef.current;
    const closeMenus = () => {
      clearTimeout(hoverClose.current);
      hoverMenu.current = null;
      setOpenMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      const trigger = header?.querySelector<HTMLElement>('.header-search-toggle[aria-expanded="true"]')
        ?? header?.querySelector<HTMLElement>('.menu-toggle[aria-expanded="true"]')
        ?? header?.querySelector<HTMLElement>('.nav-trigger[aria-expanded="true"]');
      if (!trigger) return;
      event.preventDefault();
      closeMenus();
      trigger.focus({ preventScroll: true });
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (!header?.contains(event.target as Node)) closeMenus();
    };
    function handleFocusOutside(event: FocusEvent): void {
      if (!header?.contains(event.target as Node)) closeMenus();
    }
    const desktop = matchMedia('(min-width:1200px)');
    const closeMobile = () => {
      clearTimeout(hoverClose.current);
      hoverMenu.current = null;
      setOpenMenu(null);
      if (desktop.matches) setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('focusin', handleFocusOutside);
    desktop.addEventListener('change', closeMobile);
    return () => {
      clearTimeout(hoverClose.current);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('focusin', handleFocusOutside);
      desktop.removeEventListener('change', closeMobile);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    headerRef.current?.querySelector<HTMLElement>('.nav-drawer-close')?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileOpen]);

  const closeDrawer = () => {
    setMobileOpen(false);
    setOpenMenu(null);
    headerRef.current?.querySelector<HTMLElement>('.menu-toggle')?.focus({ preventScroll: true });
  };

  const keepDrawerFocus = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!mobileOpen || event.key !== 'Tab') return;
    const controls = [...event.currentTarget.querySelectorAll<HTMLElement>('a[href], button')]
      .filter(control => !control.closest('[inert]') && control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey ? event.target === first : event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  };

  const toggleMenu = (id: string) => {
    clearTimeout(hoverClose.current);
    setSearchOpen(false);
    const openedByHover = hoverMenu.current === id;
    hoverMenu.current = null;
    setOpenMenu(prev => prev === id && !openedByHover ? null : id);
  };

  const submenuHover = (id: string) => ({
    onPointerEnter(event: React.PointerEvent<HTMLElement>) {
      if (event.pointerType !== 'mouse' || !matchMedia('(min-width:1200px) and (hover:hover)').matches) return;
      clearTimeout(hoverClose.current);
      if (openMenu === id) return;
      hoverMenu.current = id;
      setSearchOpen(false);
      setOpenMenu(id);
    },
    onPointerLeave(event: React.PointerEvent<HTMLElement>) {
      if (event.pointerType !== 'mouse' || !matchMedia('(min-width:1200px) and (hover:hover)').matches) return;
      if (hoverMenu.current !== id || event.currentTarget.querySelector('.mega :focus-visible')) return;
      clearTimeout(hoverClose.current);
      hoverClose.current = setTimeout(() => {
        hoverMenu.current = null;
        setOpenMenu(current => current === id ? null : current);
      }, 200);
    },
  });

  const results: SearchResult[] = React.useMemo(() => {
    const search = query.trim().toLowerCase();
    if (search.length < 2) return [];
    const words = search.split(/\s+/);
    return getSearchIndex()
      .filter(({ searchable }) => words.every(word => searchable.includes(word)))
      .sort((a, b) => Number(b.title.toLowerCase().includes(search)) - Number(a.title.toLowerCase().includes(search)))
      .slice(0, 10)
      .map(({ slug, title, content }) => {
        const start = Math.max(0, content.toLowerCase().indexOf(search) - 35);
        return { slug, title, snippet: `${start ? '…' : ''}${content.slice(start, start + 150)}…` };
      });
  }, [query]);

  const matchingPages = results.length;
  const showMatches = query.trim().length >= 2;
  const closeSearch = () => {
    setSearchOpen(false);
    headerRef.current?.querySelector<HTMLElement>('.header-search-toggle')?.focus({ preventScroll: true });
  };
  const closeNavigation = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest('a')) {
      setOpenMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
    }
  };

  return (
    <header className={`site-header${mobileOpen ? ' menu-open' : ''}`} ref={headerRef}>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Docking Station home">
          <img
            src="/ds-website/images/media-ecca5827a4c30d.webp"
            alt="Docking Station Technologies"
            width={1180}
            height={866}
            decoding="async"
          />
        </Link>

        <div className="nav-drawer-backdrop" aria-hidden="true" onClick={closeDrawer} />
        <nav className={`nav${mobileOpen ? ' open' : ''}`} id="main-nav" aria-label="Main navigation" onClick={closeNavigation} onKeyDown={keepDrawerFocus}>
          <div className="nav-drawer-heading">
            <span>Menu</span>
            <button className="nav-drawer-close" type="button" aria-label="Close menu" onClick={closeDrawer}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className={`nav-item${openMenu === 'menu-services' ? ' open' : ''}`} {...submenuHover('menu-services')}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-services'}
              aria-controls="menu-services"
              onClick={() => toggleMenu('menu-services')}
            >
              Services<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-services" inert={openMenu !== 'menu-services'}>
              <div className="container mega-grid">
                <div className="mega-intro">
                  <span className="eyebrow">Services</span>
                  <h3>Connected expertise.</h3>
                  <p>From first search to everyday operations.</p>
                </div>
                <div className="mega-links">
                  <Link href="/services">All services</Link>
                  <Link href="/service-digital-presence">Digital presence and growth</Link>
                  <Link href="/service-websites-portals">Websites and portals</Link>
                  <Link href="/service-booking-commerce">Booking, ordering and <span className="ds-nw">e-commerce</span></Link>
                  <Link href="/service-customer-engagement">Customer engagement and retention</Link>
                  <Link href="/service-business-software">Business software and automation</Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`nav-item${openMenu === 'menu-industries' ? ' open' : ''}`} {...submenuHover('menu-industries')}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-industries'}
              aria-controls="menu-industries"
              onClick={() => toggleMenu('menu-industries')}
            >
              Industries<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-industries" inert={openMenu !== 'menu-industries'}>
              <div className="container mega-grid">
                <div className="mega-intro">
                  <span className="eyebrow">Industries</span>
                  <h3>Connected expertise.</h3>
                  <p>Solutions shaped around the people in your sector.</p>
                </div>
                <div className="mega-links">
                  <Link href="/industries">All industries</Link>
                  <Link href="/industry-healthcare">Healthcare</Link>
                  <Link href="/industry-travel-stays">Travel and stays</Link>
                  <Link href="/industry-manufacturing">Manufacturing and industrial</Link>
                  <Link href="/industry-home-services">Home and local services</Link>
                  <Link href="/industry-other-industries">Also built for</Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`nav-item${openMenu === 'menu-products' ? ' open' : ''}`} {...submenuHover('menu-products')}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-products'}
              aria-controls="menu-products"
              onClick={() => toggleMenu('menu-products')}
            >
              Products<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-products" inert={openMenu !== 'menu-products'}>
              <div className="container mega-grid">
                <div className="mega-intro">
                  <span className="eyebrow">Products</span>
                  <h3>Connected expertise.</h3>
                  <p>Healthcare products built by Docking Station.</p>
                </div>
                <div className="mega-links">
                  <Link href="/products">All products</Link>
                  <Link href="/nexus">Nexus · Clinic management</Link>
                  <Link href="/pharmasense">PharmaSense · Pharmacy billing</Link>
                  <Link href="/work-city-hardware">StoreSense · Store Management</Link>
                </div>
              </div>
            </div>
          </div>

          <Link className="nav-link" href="/work" data-nav="work" aria-current={group === 'work' ? 'page' : undefined}>
            Work
          </Link>
          <Link className="nav-link" href="/about" data-nav="about" aria-current={group === 'about' ? 'page' : undefined}>
            About
          </Link>
          <Link className="nav-link" href="/gallery" data-nav="gallery" aria-current={group === 'gallery' ? 'page' : undefined}>
            Gallery
          </Link>
          <div className="nav-mobile-cta">
            <Link className="btn btn-primary ds-gloss unified-button ds-lux" href="/audit">
              <span className="inner ds-lux-in">Free Digital Audit</span>
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <button
            className="header-search-toggle"
            type="button"
            aria-label="Search website"
            aria-controls="site-search"
            aria-expanded={searchOpen}
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
              if (searchOpen) closeSearch();
              else setSearchOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </button>
          <Link className="btn btn-primary header-cta ds-gloss unified-button ds-lux" href="/audit" onClick={closeNavigation}>
            <span className="inner ds-lux-in">Free Digital Audit</span>
          </Link>
        </div>

        <button
          className={`menu-toggle${mobileOpen ? ' open' : ''}`}
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="main-nav"
          onClick={() => {
            setSearchOpen(false);
            setOpenMenu(null);
            setMobileOpen((prev) => !prev);
          }}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      <section id="site-search" className="site-search-panel" aria-label="Search website" hidden={!searchOpen}>
        <div className="container">
          <form
            className="inline-search-bar"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              headerRef.current?.querySelector<HTMLAnchorElement>('.site-search-result')?.click();
            }}
          >
            <svg className="inline-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <label className="inline-search-label" htmlFor="site-search-query">
              Search Docking Station
            </label>
            <input
              ref={searchInputRef}
              id="site-search-query"
              type="search"
              placeholder="Search..."
              autoComplete="off"
              aria-controls="site-search-results"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              className="inline-search-close"
              type="button"
              aria-label="Close search"
              onClick={closeSearch}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </form>

          <div className="inline-search-matches" hidden={!showMatches}>
            <p className="search-status" aria-live="polite">
              {showMatches && (matchingPages ? `${matchingPages} matching page${matchingPages === 1 ? '' : 's'}` : 'No matching pages. Try a service or product name.')}
            </p>
            <div id="site-search-results" className="site-search-results">
              {results.map((r) => (
                <Link
                  key={r.slug}
                  href={r.slug === 'index' ? '/' : `/${r.slug}`}
                  className="site-search-result"
                  onClick={() => setSearchOpen(false)}
                >
                  <strong>{r.title}</strong>
                  <small>{r.snippet}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
