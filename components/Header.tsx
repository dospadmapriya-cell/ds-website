'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PAGES } from '@/data/pages';

interface SearchResult {
  slug: string;
  title: string;
  group: string;
}

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Close menus on outside click or Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const toggleMenu = (id: string) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  const results: SearchResult[] = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return Object.entries(PAGES)
      .filter(([slug, page]) => {
        const hay = `${slug} ${page.title} ${page.group} ${page.body.replace(/<[^>]+>/g, ' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8)
      .map(([slug, page]) => ({
        slug,
        title: page.title,
        group: page.group,
      }));
  }, [query]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Docking Station home">
          <img
            src="/images/media-ecca5827a4c30d.webp"
            alt="Docking Station Technologies"
            width={1180}
            height={866}
            decoding="async"
          />
        </Link>

        <nav className={`nav${mobileOpen ? ' open' : ''}`} id="main-nav" aria-label="Main navigation">
          <div className={`nav-item${openMenu === 'menu-services' ? ' open' : ''}`}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-services'}
              aria-controls="menu-services"
              onClick={() => toggleMenu('menu-services')}
            >
              SERVICES<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-services">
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
                  <Link href="/service-booking-commerce">Booking, ordering and e-commerce</Link>
                  <Link href="/service-customer-engagement">Customer engagement and retention</Link>
                  <Link href="/service-business-software">Business software and automation</Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`nav-item${openMenu === 'menu-industries' ? ' open' : ''}`}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-industries'}
              aria-controls="menu-industries"
              onClick={() => toggleMenu('menu-industries')}
            >
              INDUSTRIES<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-industries">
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

          <div className={`nav-item${openMenu === 'menu-products' ? ' open' : ''}`}>
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={openMenu === 'menu-products'}
              aria-controls="menu-products"
              onClick={() => toggleMenu('menu-products')}
            >
              PRODUCTS<span className="chevron" aria-hidden="true"></span>
            </button>
            <div className="mega" id="menu-products">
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
                </div>
              </div>
            </div>
          </div>

          <Link className="nav-link" href="/work" data-nav="work">
            Work
          </Link>
          <Link className="nav-link" href="/about" data-nav="about">
            About
          </Link>
          <Link className="nav-link" href="/gallery" data-nav="gallery">
            Gallery
          </Link>
        </nav>

        <div className="header-actions">
          <button
            className="header-search-toggle"
            type="button"
            aria-label="Search website"
            aria-controls="site-search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </button>
          <Link className="btn btn-primary header-cta ds-gloss unified-button" href="/audit">
            <span className="inner">Free Digital Audit</span>
          </Link>
        </div>

        <button
          className={`menu-toggle${mobileOpen ? ' open' : ''}`}
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="main-nav"
          onClick={() => setMobileOpen((prev) => !prev)}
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
              onClick={() => {
                setSearchOpen(false);
                setQuery('');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </form>

          <div className="inline-search-matches" hidden={!query.trim()}>
            <p className="search-status" aria-live="polite">
              {query.trim() ? `${results.length} result${results.length === 1 ? '' : 's'} for "${query.trim()}"` : ''}
            </p>
            <div id="site-search-results" className="site-search-results">
              {results.map((r) => (
                <Link
                  key={r.slug}
                  href={r.slug === 'index' ? '/' : `/${r.slug}`}
                  className="search-result-item"
                  onClick={() => setSearchOpen(false)}
                >
                  <strong>{r.title}</strong>
                  {r.group && <span>{r.group}</span>}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
