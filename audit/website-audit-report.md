# Website Audit Report: Docking Station Technologies

Audit date: 18 December 2026 · Environment: pre-launch (local production build of branch `developer-amal` at commit 2b3bf19, plus the GitHub Pages staging copy at https://dospadmapriya-cell.github.io/ds-website/) · Auditor: Claude

## 1. Executive summary

- **Final verdict: ❌ Not production ready.** One launch blocker (SEO-001) and three High issues. The build itself is solid: it compiles cleanly, every internal link resolves, no layout breaks on mobile, keyboard focus is visible, and the menus, search, work filters, lightbox and form validation all work.
- **Overall score: 93/100** (mean of the verified categories; the verdict is driven by severity, not by this mean).
- **Pages discovered:** 29 content pages + /search + 404 page. **Audited in full:** all 31 at 1440 px; 12 representative pages also at 360 and 768 px.
- **Issues:** Critical 1 · High 3 · Medium 7 · Low 15 · Enhancement 2

**Fix before launch, in this order**

1. **SEO-001** Decide the production host and remove the hard-coded `/ds-website` base path, so the served URLs, canonicals, sitemap and OG URLs all match. Today the canonicals point at the old site that is live on dockingstation.co.in.
2. **FUN-001** Give the Contact and Free Digital Audit forms a real submission endpoint. Right now they only open an email draft, so most leads can be lost.
3. **PERF-001** Take the base64 fonts out of `globals.css`. Every page waits for about 1.07 MB of compressed CSS before anything appears.
4. **A11Y-001** Darken the hero headline accent colours (1.9:1 and 2.35:1) and the blue eyebrow labels (3.7 to 4.0:1).
5. **SEC-001 / SEO-002** Host production where security headers can be set (the current Vercel project already sends them), and noindex the staging copy.

## 2. Scope and method

- **Tools:** the project source code; `npm run build` (Next.js 16.5.0, Turbopack, static export), `npx eslint .`, `npx tsc --noEmit`; the exported `out/` folder served locally under `/ds-website/` the way GitHub Pages serves it; the built-in Chromium browser for rendered DOM checks, keyboard tests, interaction tests and a per-page scan (SEO tags, headings, images, links, form labels, accessible names, duplicate IDs, overflow, tap targets, resource sizes); a computed-colour contrast scan on 7 pages; `curl` for response headers, status codes and transfer sizes on the GitHub Pages staging copy and on the current dockingstation.co.in.
- **Viewports:** 1440×900 on all 31 URLs; 360×800 and 768×800 on Home, Services, a service detail, an industry, a product, Work, a case study, About, Contact, Audit, Gallery and Privacy; the mobile menu was tested at 375×812.
- **Not measured:** real-network Core Web Vitals. Local timings on localhost are not meaningful, so performance findings rest on measured byte sizes and render-blocking structure. Run PageSpeed Insights after the fixes.
- **Safety:** passive security checks only (headers, exposed files, mixed content). No form was sent: the forms only open an email draft, and that draft was not sent.
- **No code was changed.** The build wrote only to the git-ignored `.next/`, `out/` and `public/images/responsive/` folders.

## 3. Scorecard

Scores start at 100 and lose 25 per Critical, 10 per High, 4 per Medium and 1 per Low.

| Category | Status | Score | C | H | M | L | E |
|---|---|---|---|---|---|---|---|
| Website Discovery | Verified - No issues found | 100 |  |  |  |  |  |
| UI / UX | Issues found (1) | 99 |  |  |  | 1 |  |
| Responsive | Verified - No issues found | 100 |  |  |  |  |  |
| Functional | Issues found (1) | 90 |  | 1 |  |  |  |
| URL / Links | Issues found (1) | 99 |  |  |  | 1 |  |
| SEO | Issues found (6) | 65 | 1 |  | 2 | 2 | 1 |
| Accessibility | Issues found (3) | 85 |  | 1 | 1 | 1 |  |
| Performance | Issues found (4) | 81 |  | 1 | 2 | 1 |  |
| Security | Issues found (2) | 96 |  |  | 1 |  | 1 |
| Cross-Browser | Issues found (1) - static review only | 99 |  |  |  | 1 |  |
| Console | Verified - No issues found | 100 |  |  |  |  |  |
| Images | Issues found (2) | 98 |  |  |  | 2 |  |
| Content | Issues found (4) | 93 |  |  | 1 | 3 |  |
| Code quality | Issues found (3) | 97 |  |  |  | 3 |  |
| E-Commerce | Not applicable | N/A |  |  |  |  |  |
| **Overall** | | **93** | 1 | 3 | 7 | 15 | 2 |

## 4. Page inventory

| # | Page | Path (under /ds-website) | Template | Status | Audit depth |
|---|---|---|---|---|---|
| 1 | Home | / | Home | 200 | Full + 360/768 |
| 2 | Services | /services | Listing | 200 | Full + 360/768 |
| 3-7 | Digital presence, Websites and portals, Booking and e-commerce, Customer engagement, Business software | /service-* | Service detail | 200 | Full (Digital presence also 360/768) |
| 8 | Industries | /industries | Listing | 200 | Full |
| 9-11 | Healthcare, Travel and stays, Also built for | /industry-* | Industry detail | 200 | Full (Healthcare also 360/768) |
| 12 | Products | /products | Listing | 200 | Full |
| 13-15 | Nexus, PharmaSense, StoreSense | /nexus, /pharmasense, /storesense | Product detail | 200 | Full (Nexus also 360/768) |
| 16 | Selected work | /work | Listing + filters | 200 | Full + 360/768 |
| 17-22 | DoctorVerse, KLP Residency, Medayil, Drona, KLP Finance, City Hardware | /work-* | Case study | 200 | Full (KLP Residency also 360/768) |
| 23 | About us | /about | Content | 200 | Full + 360/768 |
| 24 | Careers | /careers | Content | 200 | Full |
| 25 | Contact us | /contact | Form | 200 | Full + 360/768, keyboard test |
| 26 | Free Digital Audit | /audit | Form | 200 | Full + 360/768, form test |
| 27 | Privacy Policy | /privacy | Legal | 200 | Full + 360/768 |
| 28 | Terms of Service | /terms | Legal | 200 | Full |
| 29 | Gallery | /gallery | Gallery + lightbox | 200 | Full + 360/768, lightbox test |
| 30 | Search results | /search?q= | Search (noindex) | 200 | Full, search tested with real and nonsense terms |
| 31 | Not found | any missing path | 404 | 404 | Full |

All 29 content pages are in `sitemap.xml` and reachable from the header or footer, so there are no orphans. Removed pages (Manufacturing, Home services) are no longer linked or listed.

## 5. Findings by category

### 5.1 Website Discovery

**Verified - No issues found.**

### 5.2 UI / UX

**Issues found (1).**

#### UX-001 - All three mega menus repeat the same heading 'Connected expertise.'
- **Category:** UI / UX · **Severity:** Low
- **Page:** All pages (header) · **URL:** all
- **Affected element:** .mega-intro h3
- **Description:** Services, Industries and Products menus all use the identical h3 'Connected expertise.', which reads as placeholder copy and gives screen-reader heading lists three identical entries before the page H1.
- **Current behavior:** Heading outline on /contact starts: h3 Connected expertise. ×3, then h1.
- **Expected behavior:** Distinct, menu-specific intro, not marked up as headings.
- **Steps to reproduce:** Open any menu; or list headings with a screen reader
- **Evidence:** page_scan headings.outline on /contact and /audit.
- **Recommendation:** Write one line per menu and render it as <p> or <span class=eyebrow> instead of h3.
- **Developer notes:** components/Header.tsx

### 5.3 Responsive

**Verified - No issues found.** No horizontal overflow at 360 and 768 px on 12 representative pages or at 1440 px on all 31 URLs; viewport meta is `width=device-width, initial-scale=1` (zoom allowed); mobile drawer opens, expands sub-menus, traps focus and closes with Escape.

### 5.4 Functional

**Issues found (1).**

#### FUN-001 - Contact and Free Digital Audit forms do not send anything: they only open a mailto: draft
- **Category:** Functional · **Severity:** High
- **Page:** Home, Contact, Free Digital Audit · **URL:** /ds-website/, /ds-website/contact, /ds-website/audit
- **Affected element:** form.enquiry-form (components/PageEnhancer.tsx submit handler)
- **Description:** Submitting the main conversion forms builds a mailto:info@dockingstation.co.in link and shows a 'Review your request' dialog. The lead only reaches the company if the visitor has a configured desktop mail app and then presses Send there. Visitors on webmail, shared or office PCs, or many phones get nothing or a blank mail-app setup screen, and the business never learns the lead existed.
- **Current behavior:** Valid submit opens dialog with href 'mailto:info@dockingstation.co.in?subject=Free%20Digital%20Audit%3A%20Test%20Biz&body=...'; no network request is made.
- **Expected behavior:** Form posts to a backend or form service, shows a success state, and the team is notified.
- **Steps to reproduce:** 1. Open /audit  2. Fill business and a valid email  3. Submit  4. Observe dialog and that DevTools Network shows no request
- **Evidence:** Browser test on local build: dialogOpen=true, #email-draft href shown above; client-side validation works ('Enter a valid email address or phone number.' for 'abc', native 'Please fill out this field.' for empty business).
- **Recommendation:** Because the site is a static export on GitHub Pages, use a form endpoint (for example a serverless function on the production host, or a hosted form service) and keep the mailto as a fallback link. Add spam protection (honeypot or similar) and an analytics event on success.
- **Developer notes:** The validation and dialog UX are good; only the delivery path is the problem.

### 5.5 URL / Links

**Issues found (1).**

#### URL-001 - Instagram link carries a share-tracking parameter
- **Category:** URL / Links · **Severity:** Low
- **Page:** All pages (footer, contact) · **URL:** all
- **Affected element:** a.social-instagram
- **Description:** The only social link is https://www.instagram.com/dockingstation.tech?hvrq=cWM3NXY2eDcwdnd3 , a copied share link with a tracking token.
- **Current behavior:** href above
- **Expected behavior:** https://www.instagram.com/dockingstation.tech/
- **Steps to reproduce:** Hover the Instagram icon
- **Evidence:** page_scan links.external.
- **Recommendation:** Remove the query string in lib/socialLinks.ts.
- **Developer notes:** All internal links were checked: every internal href in page bodies, header and footer maps to an existing exported page; no broken internal links or images were found.

### 5.6 SEO

**Issues found (6).**

#### SEO-001 - Site is built for /ds-website/ but every canonical, sitemap and OG URL points to dockingstation.co.in root, which currently serves a different (old) site
- **Category:** SEO · **Severity:** Critical
- **Page:** All 29 pages (layout + [slug] template) · **URL:** https://dospadmapriya-cell.github.io/ds-website/services (and all others)
- **Affected element:** next.config.ts basePath, <link rel=canonical>, og:url, sitemap.xml, robots.txt, JSON-LD url
- **Description:** next.config.ts sets basePath '/ds-website', so every page, link and asset is served under /ds-website/... But metadataBase, canonicals, og:url, sitemap <loc>, robots Sitemap line and JSON-LD all use https://dockingstation.co.in/<slug> (no /ds-website). That domain is live today on Vercel with an older single-page site: https://dockingstation.co.in/services and https://dockingstation.co.in/ds-website/ both return the same 10,747-byte old SPA shell (title 'Docking Station Technologies | Engineering the Future'). So right now the new pages tell search engines that the real copy lives on the old site, and if this build is deployed to dockingstation.co.in unchanged, every internal link and asset would sit under /ds-website/ while the canonical and sitemap URLs (without /ds-website) would not match.
- **Current behavior:** Staging /ds-website/services has <link rel="canonical" href="https://dockingstation.co.in/services"/>; sitemap.xml lists https://dockingstation.co.in/services; that URL serves the old Vercel site.
- **Expected behavior:** Served URL = canonical URL = sitemap URL on the production host, one consistent scheme.
- **Steps to reproduce:** 1. curl -s https://dospadmapriya-cell.github.io/ds-website/services | grep canonical  2. Open https://dockingstation.co.in/services  3. Compare content
- **Evidence:** curl: dockingstation.co.in/ -> 200, 10747 B, Server: Vercel, old meta description 'Future-ready digital engineering...'; /services -> 200, 10747 B (same shell). Staging canonical and sitemap quoted above.
- **Recommendation:** Decide the launch host first. If the site will live at https://dockingstation.co.in/, remove basePath and replace every hard-coded '/ds-website' string (app/layout.tsx icons and JSON-LD logo, components/Header.tsx logo and search form action, components/Footer.tsx images, lib/htmlPaths.ts BASE_PATH, lib/siteMetadata.ts assetOrigin) with a single env-driven constant. Until launch, keep the staging copy noindexed (see SEO-002).
- **Developer notes:** Make BASE_PATH come from process.env.NEXT_PUBLIC_BASE_PATH and feed it to next.config basePath too, so staging and production builds differ only by env.

#### SEO-002 - Staging copy on github.io is fully indexable and its robots.txt is not at the host root
- **Category:** SEO · **Severity:** Medium
- **Page:** All pages on dospadmapriya-cell.github.io/ds-website/ · **URL:** https://dospadmapriya-cell.github.io/ds-website/
- **Affected element:** meta robots / robots.txt
- **Description:** Pages have no noindex, and app/robots.ts is exported to /ds-website/robots.txt. Crawlers only read /robots.txt at the host root, which returns 404 for dospadmapriya-cell.github.io, so the file has no effect. Combined with SEO-001 this creates a duplicate copy of the company site on a personal GitHub host.
- **Current behavior:** https://dospadmapriya-cell.github.io/robots.txt -> 404; page_scan robots meta = null on all 29 content pages.
- **Expected behavior:** Pre-launch/staging hosts send noindex (meta or header) on every page.
- **Steps to reproduce:** curl -I https://dospadmapriya-cell.github.io/robots.txt; view source of any staging page
- **Evidence:** curl results above; page_scan robots=null on all pages except /search and the 404 page.
- **Recommendation:** Add robots: { index: false } to the root metadata when building for staging (env flag), and turn it off for the production build.

#### SEO-003 - Social share images are hard-wired to the staging GitHub host and use WebP
- **Category:** SEO · **Severity:** Medium
- **Page:** All pages · **URL:** e.g. og:image https://dospadmapriya-cell.github.io/ds-website/images/hero-tech-web.webp
- **Affected element:** lib/siteMetadata.ts assetOrigin
- **Description:** og:image and twitter:image for every page are built from assetOrigin = 'https://dospadmapriya-cell.github.io'. After launch, every share preview would depend on a personal GitHub Pages repo staying online. WebP OG images are also not rendered by some link-preview crawlers.
- **Current behavior:** <meta property="og:image" content="https://dospadmapriya-cell.github.io/ds-website/images/hero-tech-web.webp"/>
- **Expected behavior:** og:image on the production domain, 1200x630 JPG or PNG.
- **Steps to reproduce:** View source of any page and find og:image
- **Evidence:** page_scan og.image for / and /services quoted above.
- **Recommendation:** Derive the image origin from the same production origin as canonicals, and export a 1200x630 JPG/PNG per page (or one default).

#### SEO-004 - Inconsistent and very short page titles
- **Category:** SEO · **Severity:** Low
- **Page:** Multiple · **URL:** see list
- **Affected element:** <title>
- **Description:** Nine titles are under 30 characters (Nexus 23, Careers 25, Gallery 25, Services 26, Products 26, About us 26, Industries 28, Healthcare 28, Contact us 28), StoreSense is 69 characters, and three case studies use a different suffix ('| Work | Docking Station Technologies') from the rest ('| Docking Station'). Short meta descriptions: KLP Finance 60, Gallery 77 characters.
- **Current behavior:** e.g. 'Nexus | Docking Station'; 'StoreSense | Billing & Insights for Hardware Stores | Docking Station'
- **Expected behavior:** 30-60 character titles with a consistent brand suffix and a keyword, e.g. 'Nexus Clinic Management Software | Docking Station'.
- **Steps to reproduce:** View source titles
- **Evidence:** page_scan titleLength / metaDescriptionLength for all 29 pages.
- **Recommendation:** Add metaTitle values in data/pages.ts for the short ones; shorten StoreSense; pick one suffix.

#### SEO-005 - 404 page reuses the homepage title and canonical
- **Category:** SEO · **Severity:** Low
- **Page:** 404 · **URL:** /ds-website/does-not-exist-xyz
- **Affected element:** <title>, canonical
- **Description:** The not-found page correctly returns 404 with noindex, but its title is the homepage title and it inherits canonical https://dockingstation.co.in/ from the root layout.
- **Current behavior:** title 'Software, websites and digital growth | Docking Station', canonical https://dockingstation.co.in/
- **Expected behavior:** 'Page not found | Docking Station' and no canonical.
- **Steps to reproduce:** Open any missing URL and view source
- **Evidence:** page_scan on /does-not-exist-xyz; staging returns HTTP 404.
- **Recommendation:** Export metadata from app/not-found.tsx with its own title and alternates: { canonical: null }.

#### SEO-006 - Sitemap has no lastmod
- **Category:** SEO · **Severity:** Enhancement
- **Page:** sitemap.xml · **URL:** /sitemap.xml
- **Affected element:** <url>
- **Description:** Entries have changefreq/priority (ignored by Google) but no lastmod.
- **Evidence:** sitemap.xml on staging.
- **Recommendation:** Add lastModified per page in app/sitemap.ts.

### 5.7 Accessibility

**Issues found (3).**

#### A11Y-001 - Text contrast below WCAG 1.4.3 on the home hero headline and on eyebrow labels site-wide
- **Category:** Accessibility · **Severity:** High
- **Page:** Home, Services, Work, About, Audit (eyebrow style is site-wide) · **URL:** /ds-website/, /ds-website/work
- **Affected element:** .digital-word, .growth-word, .eyebrow, .micro-label, .filter-btn[aria-pressed=true]
- **Description:** Measured computed colours: the two coloured words in the home H1 fail even the 3:1 large-text minimum, and the blue eyebrow labels used above most section headings fail 4.5:1 at 12-16px.
- **Current behavior:** 'software' #8cc63e on #f5f7f8 = 1.90:1 (53px); 'Websites' #00aeef on #f5f7f8 = 2.35:1 (53px); .eyebrow #0088c2 on #fff = 3.96:1 and on #f5f7f8 = 3.69:1 (12.5-16px); .micro-label #0088c2 on #e6f3f9 = 3.50:1 (12px); active filter button white on #00aeef = 2.53:1 (14.5px); Work card labels #6b7f8d on #fff = 4.16:1 (12px).
- **Expected behavior:** At least 4.5:1 for text under 24px (18.66px bold) and 3:1 for larger text.
- **Steps to reproduce:** 1. Open / and /work  2. Inspect the elements listed  3. Check contrast in DevTools colour picker
- **Evidence:** Contrast script run in the browser over 7 pages computing WCAG relative luminance from computed styles; ratios above.
- **Recommendation:** Darken the brand tints for text use only: for example #0077a8 or darker for eyebrows (about 4.9:1 on white), a darker green such as #4f7d16 for 'software', a darker blue for 'Websites', and a darker fill for the active filter pill. Keep the bright tints for decoration.
- **Developer notes:** Variables live in :root in app/globals.css (--blue, --green, --action-blue).

#### A11Y-002 - Invisible 'Back to top' button still receives keyboard focus
- **Category:** Accessibility · **Severity:** Medium
- **Page:** All pages · **URL:** /ds-website/contact (any)
- **Affected element:** button.back-top
- **Description:** When the page is not scrolled, .back-top has opacity:0 and pointer-events:none but stays in the tab order. Keyboard users land on an invisible control after the main content (WCAG 2.4.7 Focus Visible).
- **Current behavior:** Tab order on /contact reaches BUTTON 'Back to top' while computed opacity = 0, scrollY = 0.
- **Expected behavior:** Hidden control is not focusable (visibility:hidden, inert, or not rendered) until it is shown.
- **Steps to reproduce:** 1. Open /contact at top  2. Tab past the form  3. Focus disappears for one step
- **Evidence:** Browser keyboard test and computed style {opacity:'0', pointerEvents:'none', tabIndex:0, focused:true}.
- **Recommendation:** Add visibility:hidden to .back-top (and visibility:visible on .visible), or set inert / tabIndex=-1 when showBackTop is false in PageEnhancer.tsx.

#### A11Y-003 - Heading levels skip from h1 to h3 on Products, Contact and Audit
- **Category:** Accessibility · **Severity:** Low
- **Page:** Products, Contact, Free Digital Audit · **URL:** /ds-website/products, /contact, /audit
- **Affected element:** h3 directly under h1
- **Description:** page_scan found h1→h3 jumps: Products ('Nexus'), Contact ('+91 94964 68961'), Audit ('Request your free Digital Audit'). Together with UX-001 this weakens heading navigation (WCAG 1.3.1).
- **Current behavior:** skips: h1→h3 at "Nexus"; h1→h3 at "+91 94964 68961"; h1→h3 at "Request your free Digital Audit"
- **Expected behavior:** h1 → h2 → h3 in order.
- **Steps to reproduce:** Run a heading outline tool on the three pages
- **Evidence:** page_scan headings.skips.
- **Recommendation:** Promote those h3s to h2 (or add an h2 section heading) in data/pages.ts.

### 5.8 Performance

**Issues found (4).**

#### PERF-001 - 2 MB render-blocking stylesheet (1.07 MB gzipped) on every page, mostly base64-embedded fonts
- **Category:** Performance · **Severity:** High
- **Page:** All pages · **URL:** https://dospadmapriya-cell.github.io/ds-website/_next/static/chunks/35m5-2kda431t.css
- **Affected element:** app/globals.css (2,147,026 bytes, 4,342 lines)
- **Description:** globals.css inlines four 'Google Sans' weights and a Poppins font as base64 data URIs (line 29 alone is 612,360 characters). The built CSS is 2,095,463 bytes and is a render-blocking <link rel=stylesheet> in <head> of every page, so nothing paints until about 1 MB of compressed CSS has downloaded and been parsed.
- **Current behavior:** Staging CSS: Content-Length 1,097,767 (gzip). page_scan transfer per page about 2.9 MB uncached, of which 2,047 KB is this CSS.
- **Expected behavior:** Critical CSS under about 100 KB; fonts as separate cached woff2 files, subset to used glyphs, loaded with font-display: swap.
- **Steps to reproduce:** 1. Open any page with DevTools Network  2. Filter CSS  3. Note size and that First Paint waits for it
- **Evidence:** ls out/_next/static/chunks/35m5-2kda431t.css = 2095463 B; curl -H 'Accept-Encoding: gzip' -> Content-Length: 1097767; awk line-length scan of app/globals.css lines 6,13,20,27,29 = 22-612 KB each.
- **Recommendation:** Move fonts out of CSS: use next/font/local (or plain @font-face url(...woff2)) with subset woff2 files; drop unused weights. Expect the CSS to fall to a few hundred KB uncompressed.
- **Developer notes:** At typical mobile 4G (about 1.6 Mbps) 1.07 MB alone is about 5 s before first paint. Confirm with PageSpeed Insights mobile after the fix.

#### PERF-002 - The full HTML of every page ships in a client JS chunk on every page
- **Category:** Performance · **Severity:** Medium
- **Page:** All pages · **URL:** /_next/static/chunks/2iebh_3tffm8b.js (141 KB)
- **Affected element:** components/Header.tsx imports PAGES from data/pages.ts
- **Description:** Header is a client component and imports the PAGES object (data/pages.ts, 150 KB of HTML strings) only to look up page.group for aria-current. That pulls every page body into a 144 KB JS chunk loaded on every page, on top of the same HTML already in the document and RSC payload. lib/siteSearch.ts also needs PAGES but is lazy-loaded, which is fine.
- **Current behavior:** grep finds 'work-klp-finance' body text in 2iebh_3tffm8b.js (143,776 B), which is in the <script> list of index.html and every other page.
- **Expected behavior:** Header receives only a small slug->group map.
- **Steps to reproduce:** grep -l work-klp-finance out/_next/static/chunks/*.js
- **Evidence:** Command output above; script tags in out/index.html.
- **Recommendation:** Export a tiny PAGE_GROUPS map (slug -> group) from a separate module and import that in Header; build the search index at build time into a JSON file fetched on first search.

#### PERF-003 - 683 KB project photo is lazy-loaded while above the fold
- **Category:** Performance · **Severity:** Medium
- **Page:** KLP Residency case study, Home · **URL:** /ds-website/work-klp, /ds-website/
- **Affected element:** img src=client-klp-residency.webp
- **Description:** client-klp-residency.webp is 698,678 bytes (the largest image on the site), has no responsive 1200w variant, and is marked loading=lazy although it sits inside the first viewport on /work-klp (1440x900), which delays the likely LCP element.
- **Current behavior:** page_scan lazyAboveFold on /work-klp = [client-klp-residency.webp]; largest resource 683 KB.
- **Expected behavior:** Hero/LCP image eager with fetchpriority=high and under about 200 KB at the displayed size.
- **Steps to reproduce:** Open /work-klp, DevTools Network, filter Img
- **Evidence:** page_scan perf.largest and images.lazyAboveFold on /work-klp; ls -la public/images.
- **Recommendation:** Re-encode the source (quality 75-80, max 1600-1920 px wide), let prepare-images make the 1200w variant, and drop loading=lazy for the first image on case-study pages.
- **Developer notes:** page_scan also flagged one lazy above-the-fold image on the other five work-* pages; same fix.

#### PERF-004 - Hashed static assets are cached for only 10 minutes
- **Category:** Performance · **Severity:** Low
- **Page:** All pages · **URL:** /_next/static/*
- **Affected element:** Cache-Control
- **Description:** GitHub Pages serves the content-hashed JS/CSS with Cache-Control: max-age=600, so repeat visitors re-validate the 1 MB CSS frequently.
- **Current behavior:** Cache-Control: max-age=600
- **Expected behavior:** public, max-age=31536000, immutable for /_next/static/*
- **Steps to reproduce:** curl -I the CSS URL
- **Evidence:** Header dump of 35m5-2kda431t.css on staging.
- **Recommendation:** Comes with the hosting choice in SEC-001.

### 5.9 Security

**Issues found (2).**

#### SEC-001 - No security response headers on the GitHub Pages deployment
- **Category:** Security · **Severity:** Medium
- **Page:** All pages · **URL:** https://dospadmapriya-cell.github.io/ds-website/
- **Affected element:** HTTP response headers
- **Description:** The staging host sends only HSTS. Content-Security-Policy, X-Frame-Options or frame-ancestors, X-Content-Type-Options, Referrer-Policy and Permissions-Policy are absent. The current production site on Vercel does send all of them, so moving to this hosting as-is would be a regression. GitHub Pages cannot set custom headers.
- **Current behavior:** curl -I shows Strict-Transport-Security: max-age=31556952 and no CSP/XFO/nosniff/Referrer-Policy/Permissions-Policy.
- **Expected behavior:** Same header set as the current Vercel site, plus a CSP.
- **Steps to reproduce:** curl -sSI https://dospadmapriya-cell.github.io/ds-website/
- **Evidence:** Header dumps of staging vs https://dockingstation.co.in/ (Vercel: X-Frame-Options DENY, nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy camera=(), microphone=(), geolocation=()).
- **Recommendation:** Host production where headers can be configured (the existing Vercel project, Netlify or Cloudflare Pages), or at minimum add a <meta http-equiv=Content-Security-Policy> and referrer meta. The site has no third-party scripts, so a strict CSP is easy.
- **Developer notes:** Passive check only; no active testing was done.

#### SEC-002 - No security.txt
- **Category:** Security · **Severity:** Enhancement
- **Page:** n/a · **URL:** /.well-known/security.txt
- **Affected element:** 
- **Description:** No security contact file.
- **Current behavior:** 404
- **Evidence:** curl -> 404
- **Recommendation:** Add /.well-known/security.txt with a contact on the production host.

### 5.10 Cross-Browser

**Issues found (1) - static review only.** Only Chromium was available; findings are from static CSS review.

#### XB-001 - backdrop-filter mostly without -webkit- prefix
- **Category:** Cross-Browser · **Severity:** Low
- **Page:** All pages · **URL:** all
- **Affected element:** app/globals.css
- **Description:** backdrop-filter appears 56 times but -webkit-backdrop-filter only 12 times. Safari before 18 needs the prefix, so frosted panels there fall back to plain backgrounds. The CSS also uses :has() 27 times; check that layout does not depend on it in older browsers.
- **Current behavior:** grep counts above
- **Expected behavior:** Prefixed pairs or an autoprefixer step.
- **Steps to reproduce:** grep -c backdrop-filter app/globals.css
- **Evidence:** grep counts.
- **Recommendation:** Add autoprefixer via PostCSS, or add the prefixed property next to each use.
- **Developer notes:** Static check only; no Safari or Firefox was available.

### 5.11 Console

**Verified - No issues found.** No uncaught JavaScript errors on any page during load, navigation, menu, search, filter, form and lightbox tests. The only console errors were 404s for RSC prefetch files that came from the local test server; the same files return 200 on GitHub Pages.

### 5.12 Images

**Issues found (2).** All images have alt attributes; no broken image URLs.

#### IMG-001 - 1180×866 logo is used for small header/footer logos and as favicon
- **Category:** Images · **Severity:** Low
- **Page:** All pages · **URL:** /ds-website/images/media-ecca5827a4c30d.webp (69 KB)
- **Affected element:** header .brand img, footer logo, icon/apple-touch-icon links
- **Description:** The logo is preloaded at 1180×866 and rendered at 93×68 (header) and 145×105 (footer). The same non-square WebP is used as favicon, shortcut icon and apple-touch-icon; iOS expects a square PNG for the home-screen icon.
- **Current behavior:** page_scan oversized: natural 1180x866, rendered 93x68 and 145x105
- **Expected behavior:** About 300 px wide logo (or SVG); square PNG icons (32, 180, 192, 512).
- **Steps to reproduce:** Inspect header logo
- **Evidence:** page_scan images.oversized; <link rel=apple-touch-icon href=...webp>.
- **Recommendation:** Export an SVG or 300 px logo; add app/icon.png and app/apple-icon.png (Next file conventions) instead of the metadata icons override.

#### IMG-002 - Gallery lightbox opens the small responsive variant
- **Category:** Images · **Severity:** Low
- **Page:** Gallery · **URL:** /ds-website/gallery
- **Affected element:** #gallery-lightbox img
- **Description:** The lightbox copies the thumbnail's currentSrc, so on a desktop it shows office-entrance-768.webp scaled up instead of the full-size photo.
- **Current behavior:** lightbox src = /ds-website/images/responsive/office-entrance-768.webp
- **Expected behavior:** Full-size source (or a large srcset) in the lightbox.
- **Steps to reproduce:** Open /gallery, click a photo, inspect the dialog image
- **Evidence:** Browser test result above.
- **Recommendation:** In PageEnhancer.tsx use img.src (the original) or pass srcset + sizes='100vw' to the lightbox image.

### 5.13 Content

**Issues found (4).**

#### CNT-001 - Privacy policy describes form fields and data handling that do not match the site
- **Category:** Content · **Severity:** Medium
- **Page:** Privacy Policy · **URL:** /ds-website/privacy
- **Affected element:** Section 2 'Information We Collect'
- **Description:** The policy says data is collected through a 'Request a Digital Audit' form on the homepage that asks for full name, email address, phone number and website URL. The real forms ask for business name, website or Google listing, one 'phone or email' field, and (on Contact) interest and message, and nothing is transmitted by the website itself because the forms only open an email draft (FUN-001).
- **Current behavior:** Policy text: 'asks for: Full name / Email address / Phone number / Your website URL'.
- **Expected behavior:** Policy lists the actual fields and the actual delivery path; updated again when FUN-001 is fixed.
- **Steps to reproduce:** Compare /privacy section 2 with the forms on /audit and /contact
- **Evidence:** data/pages.ts privacy body and the form markup in the contact and audit bodies.
- **Recommendation:** Update section 2 (and the 'Last updated' date) once the form backend is chosen. Have the company review the wording; this report does not give legal advice.

#### CNT-002 - Leftover references to removed industry pages
- **Category:** Content · **Severity:** Low
- **Page:** Industries; site search · **URL:** /ds-website/industries
- **Affected element:** meta description; lib/siteSearch.ts keywords
- **Description:** The Industries description still says 'healthcare, travel, manufacturing, local services and other sectors' after the Manufacturing and Home services pages were removed, and the search keyword map still has an 'industry-manufacturing' entry. Search also adds a synthetic 'StoreSense' result that links to the City Hardware case study, next to the real /storesense page.
- **Current behavior:** Search for 'storesense' returns 2 results, the first linking to /work-city-hardware
- **Expected behavior:** Copy matches the current pages; one StoreSense result.
- **Steps to reproduce:** Open /search?q=storesense
- **Evidence:** Browser test; grep of data/pages.ts and lib/siteSearch.ts.
- **Recommendation:** Update the Industries description, delete the industry-manufacturing keyword entry and the storeProject push in getIndex().

#### CNT-003 - StoreSense is missing from the footer product list and the contact interest menu
- **Category:** Content · **Severity:** Low
- **Page:** All pages (footer), Contact · **URL:** /ds-website/contact
- **Affected element:** Footer 'Products' column; select#interest
- **Description:** The header lists three products, but the footer lists only Nexus and PharmaSense, and the Contact form's 'I'm interested in' list has no StoreSense option.
- **Current behavior:** Footer: Nexus, PharmaSense, Book a demo. Select options: website, booking, software, growth, nexus, pharmasense, other.
- **Expected behavior:** StoreSense in both.
- **Steps to reproduce:** Scroll to footer; open the Contact select
- **Evidence:** components/Footer.tsx; contact form markup.
- **Recommendation:** Add the link and option.

#### CNT-004 - Gallery page is thin
- **Category:** Content · **Severity:** Low
- **Page:** Gallery · **URL:** /ds-website/gallery
- **Affected element:** main
- **Description:** The Gallery is a top-level nav item but holds four office photos and no text beyond the H1, with a 77-character description.
- **Current behavior:** 4 images, H1 'Gallery' only
- **Expected behavior:** More photos (team, events, projects) with captions, or fold it into About.
- **Steps to reproduce:** Open /gallery
- **Evidence:** data/pages.ts gallery body.
- **Recommendation:** Expand the content or move the photos into About and drop the nav item.

### 5.14 Code quality

**Issues found (3).** `npm run build` and `tsc --noEmit` pass.

#### CQ-001 - ESLint fails with 3 errors (react-hooks/refs) and 4 warnings
- **Category:** Code quality · **Severity:** Low
- **Page:** n/a · **URL:** components/Header.tsx:128
- **Affected element:** submenuHover() onPointerEnter
- **Description:** npx eslint . exits 1: 'Cannot access refs during render' reported 3× at Header.tsx:128 (hoverMenu.current = id inside a handler factory called during render), plus 4 @next/next/no-img-element warnings (Footer.tsx:32, Footer.tsx:100, Header.tsx:161, PageEnhancer.tsx:349). Build and tsc --noEmit pass.
- **Current behavior:** ✖ 7 problems (3 errors, 4 warnings)
- **Expected behavior:** Lint clean, and lint run in CI.
- **Steps to reproduce:** npx eslint .
- **Evidence:** Lint log from this audit.
- **Recommendation:** Build the handlers with useCallback or inline them in JSX so the compiler sees them as event handlers; add 'npm run lint' to the deploy workflow before build.
- **Developer notes:** The img warnings are acceptable for a static export with images.unoptimized.

#### CQ-002 - globals.css is a single 4,342-line file with 1,100 !important and layered overrides
- **Category:** Code quality · **Severity:** Low
- **Page:** n/a · **URL:** app/globals.css
- **Affected element:** stylesheet
- **Description:** Rules are redefined many times (for example .back-top background/shadow set in four separate places) and 1,100 !important declarations are used, which makes changes risky and contributes to PERF-001.
- **Current behavior:** grep -c '!important' = 1100
- **Expected behavior:** Component-scoped CSS (CSS Modules) and one source of truth per rule.
- **Steps to reproduce:** grep the file
- **Evidence:** grep output.
- **Recommendation:** Split by component into CSS Modules while fixing PERF-001; delete superseded override blocks.

#### CQ-003 - Unused assets and starter boilerplate are shipped
- **Category:** Code quality · **Severity:** Low
- **Page:** n/a · **URL:** public/
- **Affected element:** images and SVGs
- **Description:** 10 images in public/images are not referenced anywhere (about 1.6 MB: hero-industry-home-services-unique, hero-industry-manufacturing-unique, hero-presentation-reference, hero-reference-office, hero-work-klp-unique, media-a078f6b628ac3d, media-b2fee7615e53e6, media-c7cd1419c236b6, media-ea7811d76ab390, project-klp-residency), the create-next-app SVGs (file, globe, next, vercel, window) are deployed, and README.md is the create-next-app template.
- **Current behavior:** Files exported to out/
- **Expected behavior:** Only used assets; README with setup, deploy and content-editing notes.
- **Steps to reproduce:** grep for each filename
- **Evidence:** Filename grep across app, components, lib, data.
- **Recommendation:** Delete unused files; write a short project README.

### 5.15 E-Commerce

**Not applicable.** The site does not sell online.

## 6. Not verified and recommended manual checks

- **Real-world performance (LCP, INP, CLS):** run PageSpeed Insights (mobile) on Home, a service page and a case study after PERF-001 and PERF-003 are fixed. Target LCP ≤ 2.5 s.
- **Safari, iOS and Firefox rendering:** only Chromium was available. Check the header, the mega menus, the hero cards and the frosted panels on a real iPhone and in Firefox (see XB-001).
- **Screen reader pass:** automated checks catch about a third of WCAG issues. Do one NVDA or VoiceOver pass on Home, Contact and Work, focusing on the hero "benefit" cards (role=button with expanding text) and the Industries tabs, which turn into an accordion on mobile.
- **Font licensing:** the CSS embeds a font named "Google Sans". Confirm the files used are an openly licensed release and not Google's proprietary brand font before launch.
- **Email deliverability:** confirm that info@dockingstation.co.in receives mail and is monitored, since every lead path ends there today.
- **Production DNS and redirects:** once the host is chosen, re-check that http to https and www to non-www each redirect in one 301/308 hop (they do today on Vercel), and that the old site's URLs are either kept or redirected.

## 7. Appendix

**Commands run**

```
npm run build     -> exit 0 (35 static pages)
npx eslint .      -> exit 1 (3 errors, 4 warnings; see CQ-001)
npx tsc --noEmit  -> exit 0
```

**Response headers, staging (GitHub Pages)**

```
HTTP/1.1 200 OK
Server: GitHub.com
Content-Type: text/html; charset=utf-8
Strict-Transport-Security: max-age=31556952
Cache-Control: max-age=600
```

**Response headers, current production (Vercel, older site)**

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

**Largest resources on a case-study page (uncached)**

| Resource | Size |
|---|---|
| 35m5-2kda431t.css | 2,047 KB (1,072 KB gzip) |
| client-klp-residency.webp | 683 KB |
| 06u3fo34cc4ga.js | 224 KB |
| 3to3fu94xsizp.js | 163 KB |
| 2iebh_3tffm8b.js (contains all page HTML) | 141 KB |

The full issue log is also in `website-audit-issues.csv` next to this file, ready to import into a tracker.
