# Website Re-Audit Report (v2): Docking Station Technologies

Audit date: 18 December 2026 · Build: branch `fix/prelaunch-audit` at commit 074a6ad, built in a separate folder as production (NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in, root) and as staging (/ds-website, SITE_NOINDEX=true) · Compared with: audit v1 (2b3bf19, website-audit-report.md) · Auditor: Claude

## 1. Executive summary

- **Final verdict: ⚠ Production Ready with Minor Fixes.** No Critical issue remains and one High is left (FUN-001). None of the fixes are deployed yet (SEO-007), so launch after FUN-001 and the deployment steps.
- **Overall score: 96/100** (v1: 93). Only issues still open count, at their current severity.
- **Earlier issues (28):** 3 fixed (SEO-001, SEO-002, A11Y-001), 2 partly fixed (PERF-001, SEO-003), 23 still open. **New issues:** 2 (UX-002, SEO-007).
- **Open issues by severity:** Critical 0 · High 1 · Medium 7 · Low 17 · Enhancement 2

**Fix before launch, in this order**

1. **FUN-001** Give the Contact and Free Digital Audit forms a real submission endpoint.
2. **SEO-007** Merge and deploy the fixes, then choose the production host and build it with the production env values.
3. **UX-002** Replace the default Next.js favicon.
4. **SEC-001 / PERF-004** Host production where security headers and long cache lifetimes can be set.
5. **PERF-003, PERF-002, A11Y-002** Eager, smaller case-study hero photos; a smaller header script; hide the invisible Back to top button from the tab order.

## 2. Scope and method

- Same 31 URLs as v1. The branch was copied to a scratch folder and built there twice (production and staging); no file in the repository was changed and the branch was not switched, committed or pushed.
- Production build served locally and tested in Chromium: 31 URLs at 1440 px, 18 pages at 360 and 768 px, computed-contrast scan on every scanned page, mobile menu at 375 px, keyboard focus, search, lightbox and form validation. Staging build checked for base-path links (all resolve) and noindex.
- `npx eslint .` and `npx tsc --noEmit` re-run; live staging and dockingstation.co.in re-checked with curl.
- Same limits as v1: Chromium only, no real-network Core Web Vitals, passive security checks, no form sent.

## 3. Scorecard

Scores start at 100 and lose 25 per Critical, 10 per High, 4 per Medium and 1 per Low.

| Category | Status | Score | C | H | M | L | E |
|---|---|---|---|---|---|---|---|
| Website Discovery | Verified - No issues found | 100 |  |  |  |  |  |
| UI / UX | Issues found (2) | 95 |  |  | 1 | 1 |  |
| Responsive | Verified - No issues found | 100 |  |  |  |  |  |
| Functional | Issues found (1) | 90 |  | 1 |  |  |  |
| URL / Links | Issues found (1) | 99 |  |  |  | 1 |  |
| SEO | Issues found (5) | 93 |  |  | 1 | 3 | 1 |
| Accessibility | Issues found (2) | 95 |  |  | 1 | 1 |  |
| Performance | Issues found (4) | 90 |  |  | 2 | 2 |  |
| Security | Issues found (2) | 96 |  |  | 1 |  | 1 |
| Cross-Browser | Issues found (1) - static review only | 99 |  |  |  | 1 |  |
| Console | Verified - No issues found | 100 |  |  |  |  |  |
| Images | Issues found (2) | 98 |  |  |  | 2 |  |
| Content | Issues found (4) | 93 |  |  | 1 | 3 |  |
| Code quality | Issues found (3) | 97 |  |  |  | 3 |  |
| E-Commerce | Not applicable | N/A |  |  |  |  |  |
| **Overall** | | **96** | 0 | 1 | 7 | 17 | 2 |

## 4. Page inventory

| # | Page | Path | Template | Status | Audit depth |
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

### Fixed since v1

- **SEO-001** (Critical) Site is built for /ds-website/ but every canonical, sitemap and OG URL points to dockingstation.co.in root, which currently serves a different (old) site. lib/site.ts now drives the origin (NEXT_PUBLIC_SITE_URL) and base path (NEXT_PUBLIC_BASE_PATH) for next.config basePath, canonicals, og:url, sitemap, robots and JSON-LD; no hard-coded /ds-website or github.io host is left in the code. Production build (SITE_URL=https://dockingstation.co.in, no base path): /services is served at /services and its canonical, sitemap <loc> and og:url are https://dockingstation.co.in/services. Staging build (/ds-website): canonical https://dospadmapriya-cell.github.io/ds-website/services, and every internal link and asset in all 32 exported HTML files resolves. next.config.ts refuses a build without an origin. Not deployed yet: see SEO-007.
- **A11Y-001** (High) Text contrast below WCAG 1.4.3 on the home hero headline and on eyebrow labels site-wide. Re-measured from computed styles: "Websites" #00719f on #f5f7f8 = 5.06:1 and "software" #4f7d16 = 4.57:1 (53 px, needs 3:1); .eyebrow #526c7c on white = 5.53:1; .micro-label #00719f on #e6f3f9 = 4.80:1; active filter pill white on #00719f = 5.44:1. A computed-contrast scan of all 31 URLs at 1440 px and 18 pages at 360 and 768 px found no text below WCAG AA.
- **SEO-002** (Medium) Staging copy on github.io is fully indexable and its robots.txt is not at the host root. SITE_NOINDEX=true (set in the GitHub Pages workflow) adds <meta name="robots" content="noindex, nofollow"> to every page and drops the Sitemap line from robots.txt; production builds without the flag stay indexable. Verified in both builds. The live staging copy still runs the old build until this branch is deployed (SEO-007).

### 5.1 Website Discovery

**Verified - No issues found.**

### 5.2 UI / UX

**Issues found (2).**

#### UX-002 - Browser tab and search-result icon is the default Next.js logo
- **Re-audit status:** New
- **Category:** UI / UX · **Severity:** Medium
- **Page:** All pages · **URL:** /favicon.ico
- **Affected element:** app/favicon.ico; <link rel="icon">
- **Description:** app/favicon.ico is still the file from the "Initial commit from Create Next App" (15,086 bytes, a black "N" mark). Next.js lists it first in every page head, so browsers and Google search results show the Next.js logo instead of the Docking Station mark. The earlier audit noted the logo icons (IMG-001) but missed this file.
- **Current behavior:** <link rel="icon" href="/favicon.ico?favicon.117ezoe8m31dk.ico" sizes="48x48"> serving the Next.js "N" logo; the company logo WebP is only the second icon.
- **Expected behavior:** A Docking Station favicon (48x48 .ico or 32/192/512 PNG) in every browser tab and search result.
- **Steps to reproduce:** 1. Open any page  2. Look at the browser tab icon, or open /favicon.ico
- **Evidence:** Opened http://localhost:4173/favicon.ico in the production build: 48x48 Next.js logo. git log -- app/favicon.ico: a7a6b09 "Initial commit from Create Next App".
- **Recommendation:** Replace app/favicon.ico with a square export of the company mark, and add app/icon.png and app/apple-icon.png; then drop the WebP icons override in app/layout.tsx (fixes IMG-001 at the same time).
- **Developer notes:** Google can take weeks to refresh a cached favicon, so fix this before launch rather than after.
- **Re-check (v2):** Found in this re-audit.

#### UX-001 - All three mega menus repeat the same heading 'Connected expertise.'
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: all three mega menus still use the h3 "Connected expertise."

### 5.3 Responsive

**Verified - No issues found.** No horizontal overflow at 360 and 768 px on 12 representative pages or at 1440 px on all 31 URLs; viewport meta is `width=device-width, initial-scale=1` (zoom allowed); mobile drawer opens, expands sub-menus, traps focus and closes with Escape.

### 5.4 Functional

**Issues found (1).**

#### FUN-001 - Contact and Free Digital Audit forms do not send anything: they only open a mailto: draft
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: a valid submit on /contact opens the "Review your request" dialog with a mailto:info@dockingstation.co.in?subject=Website%20enquiry... link and makes no network request. The form service is still undecided.

### 5.5 URL / Links

**Issues found (1).**

#### URL-001 - Instagram link carries a share-tracking parameter
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: lib/socialLinks.ts still has ?hvrq=cWM3NXY2eDcwdnd3.

### 5.6 SEO

**Issues found (5).**

#### SEO-007 - The fixes are not live anywhere yet, and there is no production deploy path
- **Re-audit status:** New
- **Category:** SEO · **Severity:** Medium
- **Page:** Staging and production · **URL:** https://dospadmapriya-cell.github.io/ds-website/ ; https://dockingstation.co.in/
- **Affected element:** .github/workflows/deploy.yml; hosting
- **Description:** The four fixes live only on the local branch fix/prelaunch-audit. The GitHub Pages workflow deploys from main, so the staging copy still serves the 17 December build: indexable, the 1 MB CSS (35m5-2kda431t.css), and canonicals pointing at dockingstation.co.in. The only workflow builds the noindexed staging copy; nothing builds or deploys a production copy with NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in, and that domain still serves the old Vercel single-page site.
- **Current behavior:** Staging last modified Thu, 17 Dec 2026 12:07:54 GMT and links 35m5-2kda431t.css; dockingstation.co.in returns the 10,747-byte old shell from Vercel.
- **Expected behavior:** Fixes merged and deployed to staging; a production build and deploy target defined with its env values.
- **Steps to reproduce:** 1. curl -sI https://dospadmapriya-cell.github.io/ds-website/ | grep -i last-modified  2. View source and find the stylesheet name  3. curl -s https://dockingstation.co.in/ | head
- **Evidence:** curl results above, 18 Dec 2026.
- **Recommendation:** Merge the branch so staging redeploys with noindex. Then decide the production host (the existing Vercel project would also solve SEC-001 and PERF-004) and add its build with NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in, an empty NEXT_PUBLIC_BASE_PATH and no SITE_NOINDEX.
- **Developer notes:** Launch checklist item rather than a code defect; it becomes Critical if production is deployed with staging env values.
- **Re-check (v2):** Found in this re-audit.

#### SEO-003 - Social share images are hard-wired to the staging GitHub host and use WebP
- **Re-audit status:** Partly fixed (v1 severity Medium)
- **Category:** SEO · **Severity:** Low
- **Page:** All pages · **URL:** e.g. og:image https://dospadmapriya-cell.github.io/ds-website/images/hero-tech-web.webp
- **Affected element:** lib/siteMetadata.ts assetOrigin
- **Description:** og:image and twitter:image for every page are built from assetOrigin = 'https://dospadmapriya-cell.github.io'. After launch, every share preview would depend on a personal GitHub Pages repo staying online. WebP OG images are also not rendered by some link-preview crawlers.
- **Current behavior:** <meta property="og:image" content="https://dockingstation.co.in/images/hero-supplied-office.webp"/> (production build)
- **Expected behavior:** og:image on the production domain, 1200x630 JPG or PNG.
- **Steps to reproduce:** View source of any page and find og:image
- **Evidence:** page_scan og.image for / and /services quoted above.
- **Recommendation:** Derive the image origin from the same production origin as canonicals, and export a 1200x630 JPG/PNG per page (or one default).
- **Re-check (v2):** og:image now uses the same origin as the canonical (https://dockingstation.co.in/images/... in production), so share previews no longer depend on the personal GitHub host. Still open: the images are WebP hero photos (for example hero-supplied-office.webp, 1024 px wide) rather than 1200x630 JPG or PNG.

#### SEO-004 - Inconsistent and very short page titles
- **Re-audit status:** Open
- **Category:** SEO · **Severity:** Low
- **Page:** Multiple · **URL:** see list
- **Affected element:** <title>
- **Description:** Nine titles are under 30 characters (Nexus 23, Careers 25, Gallery 25, Services 26, Products 26, About us 26, Industries 28, Healthcare 28, Contact us 28), StoreSense is 69 characters, and three case studies use a different suffix ('| Work | Docking Station Technologies') from the rest ('| Docking Station'). Short meta descriptions: KLP Finance 60, Gallery 77 characters.
- **Current behavior:** e.g. 'Nexus | Docking Station'; 'StoreSense | Billing & Insights for Hardware Stores | Docking Station'
- **Expected behavior:** 30-60 character titles with a consistent brand suffix and a keyword, e.g. 'Nexus Clinic Management Software | Docking Station'.
- **Steps to reproduce:** View source titles
- **Evidence:** page_scan titleLength / metaDescriptionLength for all 29 pages.
- **Recommendation:** Add metaTitle values in data/pages.ts for the short ones; shorten StoreSense; pick one suffix.
- **Re-check (v2):** Unchanged: Nexus 23, Careers 25, Gallery 25, Services 26, Products 26, About us 26 characters; StoreSense 69; three case studies still use the "| Work | Docking Station Technologies" suffix; KLP Finance description 60 and Gallery 77 characters.

#### SEO-005 - 404 page reuses the homepage title and canonical
- **Re-audit status:** Open
- **Category:** SEO · **Severity:** Low
- **Page:** 404 · **URL:** /ds-website/does-not-exist-xyz
- **Affected element:** <title>, canonical
- **Description:** The not-found page correctly returns 404 with noindex, but its title is the homepage title and it inherits canonical https://dockingstation.co.in/ from the root layout.
- **Current behavior:** title 'Software, websites and digital growth | Docking Station', canonical https://dockingstation.co.in/
- **Expected behavior:** 'Page not found | Docking Station' and no canonical.
- **Steps to reproduce:** Open any missing URL and view source
- **Evidence:** page_scan on /does-not-exist-xyz; staging returns HTTP 404.
- **Recommendation:** Export metadata from app/not-found.tsx with its own title and alternates: { canonical: null }.
- **Re-check (v2):** Unchanged: 404.html title is the homepage title and canonical is https://dockingstation.co.in (it does carry noindex).

#### SEO-006 - Sitemap has no lastmod
- **Re-audit status:** Open
- **Category:** SEO · **Severity:** Enhancement
- **Page:** sitemap.xml · **URL:** /sitemap.xml
- **Affected element:** <url>
- **Description:** Entries have changefreq/priority (ignored by Google) but no lastmod.
- **Evidence:** sitemap.xml on staging.
- **Recommendation:** Add lastModified per page in app/sitemap.ts.
- **Re-check (v2):** Unchanged: no <lastmod> in sitemap.xml.

### 5.7 Accessibility

**Issues found (2).**

#### A11Y-002 - Invisible 'Back to top' button still receives keyboard focus
- **Re-audit status:** Open
- **Category:** Accessibility · **Severity:** Medium
- **Page:** All pages · **URL:** /ds-website/contact (any)
- **Affected element:** button.back-top
- **Description:** When the page is not scrolled, .back-top has opacity:0 and pointer-events:none but stays in the tab order. Keyboard users land on an invisible control after the main content (WCAG 2.4.7 Focus Visible).
- **Current behavior:** Tab order on /contact reaches BUTTON 'Back to top' while computed opacity = 0, scrollY = 0.
- **Expected behavior:** Hidden control is not focusable (visibility:hidden, inert, or not rendered) until it is shown.
- **Steps to reproduce:** 1. Open /contact at top  2. Tab past the form  3. Focus disappears for one step
- **Evidence:** Browser keyboard test and computed style {opacity:'0', pointerEvents:'none', tabIndex:0, focused:true}.
- **Recommendation:** Add visibility:hidden to .back-top (and visibility:visible on .visible), or set inert / tabIndex=-1 when showBackTop is false in PageEnhancer.tsx.
- **Re-check (v2):** Unchanged: on /contact at the top of the page, .back-top takes focus with opacity 0, visibility visible, tabIndex 0.

#### A11Y-003 - Heading levels skip from h1 to h3 on Products, Contact and Audit
- **Re-audit status:** Open
- **Category:** Accessibility · **Severity:** Low
- **Page:** Products, Contact, Free Digital Audit · **URL:** /ds-website/products, /contact, /audit
- **Affected element:** h3 directly under h1
- **Description:** page_scan found h1→h3 jumps: Products ('Nexus'), Contact ('+91 94964 68961'), Audit ('Request your free Digital Audit'). Together with UX-001 this weakens heading navigation (WCAG 1.3.1).
- **Current behavior:** skips: h1→h3 at "Nexus"; h1→h3 at "+91 94964 68961"; h1→h3 at "Request your free Digital Audit"
- **Expected behavior:** h1 → h2 → h3 in order.
- **Steps to reproduce:** Run a heading outline tool on the three pages
- **Evidence:** page_scan headings.skips.
- **Recommendation:** Promote those h3s to h2 (or add an h2 section heading) in data/pages.ts.
- **Re-check (v2):** Unchanged: h1 to h3 jumps on /products ("Nexus"), /contact ("+91 94964 68961") and /audit ("Request your free Digital Audit").

### 5.8 Performance

**Issues found (4).**

#### PERF-002 - The full HTML of every page ships in a client JS chunk on every page
- **Re-audit status:** Open
- **Category:** Performance · **Severity:** Medium
- **Page:** All pages · **URL:** /_next/static/chunks/2iebh_3tffm8b.js (141 KB)
- **Affected element:** components/Header.tsx imports PAGES from data/pages.ts
- **Description:** Header is a client component and imports the PAGES object (data/pages.ts, 150 KB of HTML strings) only to look up page.group for aria-current. That pulls every page body into a 144 KB JS chunk loaded on every page, on top of the same HTML already in the document and RSC payload. lib/siteSearch.ts also needs PAGES but is lazy-loaded, which is fine.
- **Current behavior:** grep finds 'work-klp-finance' body text in 2iebh_3tffm8b.js (143,776 B), which is in the <script> list of index.html and every other page.
- **Expected behavior:** Header receives only a small slug->group map.
- **Steps to reproduce:** grep -l work-klp-finance out/_next/static/chunks/*.js
- **Evidence:** Command output above; script tags in out/index.html.
- **Recommendation:** Export a tiny PAGE_GROUPS map (slug -> group) from a separate module and import that in Header; build the search index at build time into a JSON file fetched on first search.
- **Re-check (v2):** Unchanged: chunk 2iebh_3tffm8b.js (143,776 B) still contains every page body and is loaded on every page.

#### PERF-003 - 683 KB project photo is lazy-loaded while above the fold
- **Re-audit status:** Open
- **Category:** Performance · **Severity:** Medium
- **Page:** Six case studies and About · **URL:** /ds-website/work-klp, /ds-website/
- **Affected element:** img src=client-klp-residency.webp
- **Description:** client-klp-residency.webp is 698,678 bytes (the largest image on the site), has no responsive 1200w variant, and is marked loading=lazy although it sits inside the first viewport on /work-klp (1440x900), which delays the likely LCP element.
- **Current behavior:** page_scan lazyAboveFold on /work-klp = [client-klp-residency.webp]; largest resource 683 KB.
- **Expected behavior:** Hero/LCP image eager with fetchpriority=high and under about 200 KB at the displayed size.
- **Steps to reproduce:** Open /work-klp, DevTools Network, filter Img
- **Evidence:** page_scan perf.largest and images.lazyAboveFold on /work-klp; ls -la public/images.
- **Recommendation:** Re-encode the source (quality 75-80, max 1600-1920 px wide), let prepare-images make the 1200w variant, and drop loading=lazy for the first image on case-study pages.
- **Developer notes:** page_scan also flagged one lazy above-the-fold image on the other five work-* pages; same fix.
- **Re-check (v2):** Unchanged: client-klp-residency.webp is still 698,678 B and lazy-loaded inside the first viewport on /work-klp. The 1440 px scan finds the same lazy above-the-fold image on all six case studies and on /about (office-workspace.webp).

#### PERF-001 - Render-blocking stylesheet is down 86% but still carries 27 base64 images (158 KB gzipped)
- **Re-audit status:** Partly fixed (v1 severity High)
- **Category:** Performance · **Severity:** Low
- **Page:** All pages · **URL:** /_next/static/chunks/23kp3-qvp3bzg.css (production build)
- **Affected element:** app/globals.css (2,147,026 bytes, 4,342 lines)
- **Description:** globals.css inlines four 'Google Sans' weights and a Poppins font as base64 data URIs (line 29 alone is 612,360 characters). The built CSS is 2,095,463 bytes and is a render-blocking <link rel=stylesheet> in <head> of every page, so nothing paints until about 1 MB of compressed CSS has downloaded and been parsed.
- **Current behavior:** out/_next/static/chunks/23kp3-qvp3bzg.css = 537,798 B (157,761 B gzip); 27 data: URIs remain.
- **Expected behavior:** Critical CSS under about 100 KB; fonts as separate cached woff2 files, subset to used glyphs, loaded with font-display: swap.
- **Steps to reproduce:** 1. Open any page with DevTools Network  2. Filter CSS  3. Note size and that First Paint waits for it
- **Evidence:** v2 build: ls = 537,798 B; gzip -c | wc -c = 157,761 B; grep -o data:...;base64 = 27 URIs (19 PNG, 7 SVG, 1 WebP) totalling 131,767 characters. v1: 2,095,463 B, 1,097,767 B gzip.
- **Recommendation:** Move the remaining data:image PNG/WebP backgrounds to app/assets like the others (keep tiny SVG icons inline if you like), then remove unused rules while splitting globals.css (CQ-002).
- **Developer notes:** At typical mobile 4G (about 1.6 Mbps) 1.07 MB alone is about 5 s before first paint. Confirm with PageSpeed Insights mobile after the fix.
- **Re-check (v2):** Fonts now ship as 7 subset woff2 files (7-13 KB each, font-display: swap) and 19 large CSS images moved to app/assets. Built CSS fell from 2,095,463 to 537,798 bytes, and from 1,097,767 to 157,761 bytes gzipped. Still left: 27 base64 data URIs (19 PNG, 7 SVG, 1 WebP, about 132 KB of text, the largest 8 KB each) remain inline, so the CSS is still above the ~100 KB gzipped budget.

#### PERF-004 - Hashed static assets are cached for only 10 minutes
- **Re-audit status:** Open
- **Category:** Performance · **Severity:** Low
- **Page:** All pages · **URL:** /_next/static/*
- **Affected element:** Cache-Control
- **Description:** GitHub Pages serves the content-hashed JS/CSS with Cache-Control: max-age=600, so repeat visitors re-validate the 1 MB CSS frequently.
- **Current behavior:** Cache-Control: max-age=600
- **Expected behavior:** public, max-age=31536000, immutable for /_next/static/*
- **Steps to reproduce:** curl -I the CSS URL
- **Evidence:** Header dump of 35m5-2kda431t.css on staging.
- **Recommendation:** Comes with the hosting choice in SEC-001.
- **Re-check (v2):** Unchanged: depends on hosting. GitHub Pages still sends Cache-Control: max-age=600.

### 5.9 Security

**Issues found (2).**

#### SEC-001 - No security response headers on the GitHub Pages deployment
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: still depends on the hosting choice. No CSP or referrer meta was added to the pages.

#### SEC-002 - No security.txt
- **Re-audit status:** Open
- **Category:** Security · **Severity:** Enhancement
- **Page:** n/a · **URL:** /.well-known/security.txt
- **Affected element:** 
- **Description:** No security contact file.
- **Current behavior:** 404
- **Evidence:** curl -> 404
- **Recommendation:** Add /.well-known/security.txt with a contact on the production host.
- **Re-check (v2):** Unchanged.

### 5.10 Cross-Browser

**Issues found (1) - static review only.** Only Chromium was available; findings are from static CSS review.

#### XB-001 - backdrop-filter mostly without -webkit- prefix
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: 69 backdrop-filter uses against 12 -webkit-backdrop-filter in app/globals.css; 29 :has() selectors.

### 5.11 Console

**Verified - No issues found.** No uncaught JavaScript errors on any page during load, navigation, menu, search, filter, form and lightbox tests. The only console errors were 404s for RSC prefetch files that came from the local test server; the same files return 200 on GitHub Pages.

### 5.12 Images

**Issues found (2).** All images have alt attributes; no broken image URLs.

#### IMG-001 - 1180×866 logo is used for small header/footer logos and as favicon
- **Re-audit status:** Open
- **Category:** Images · **Severity:** Low
- **Page:** All pages · **URL:** /ds-website/images/media-ecca5827a4c30d.webp (69 KB)
- **Affected element:** header .brand img, footer logo, icon/apple-touch-icon links
- **Description:** The logo is preloaded at 1180×866 and rendered at 93×68 (header) and 145×105 (footer). The same non-square WebP is used as favicon, shortcut icon and apple-touch-icon; iOS expects a square PNG for the home-screen icon.
- **Current behavior:** page_scan oversized: natural 1180x866, rendered 93x68 and 145x105
- **Expected behavior:** About 300 px wide logo (or SVG); square PNG icons (32, 180, 192, 512).
- **Steps to reproduce:** Inspect header logo
- **Evidence:** page_scan images.oversized; <link rel=apple-touch-icon href=...webp>.
- **Recommendation:** Export an SVG or 300 px logo; add app/icon.png and app/apple-icon.png (Next file conventions) instead of the metadata icons override.
- **Re-check (v2):** Unchanged: the 1180x866 logo is rendered at 93x68 and 145x105 and is still used as icon and apple-touch-icon. See also the new UX-002.

#### IMG-002 - Gallery lightbox opens the small responsive variant
- **Re-audit status:** Open
- **Category:** Images · **Severity:** Low
- **Page:** Gallery · **URL:** /ds-website/gallery
- **Affected element:** #gallery-lightbox img
- **Description:** The lightbox copies the thumbnail's currentSrc, so on a desktop it shows office-entrance-768.webp scaled up instead of the full-size photo.
- **Current behavior:** lightbox src = /ds-website/images/responsive/office-entrance-768.webp
- **Expected behavior:** Full-size source (or a large srcset) in the lightbox.
- **Steps to reproduce:** Open /gallery, click a photo, inspect the dialog image
- **Evidence:** Browser test result above.
- **Recommendation:** In PageEnhancer.tsx use img.src (the original) or pass srcset + sizes='100vw' to the lightbox image.
- **Re-check (v2):** Unchanged: the lightbox opened office-entrance-768.webp at 1440 px.

### 5.13 Content

**Issues found (4).**

#### CNT-001 - Privacy policy describes form fields and data handling that do not match the site
- **Re-audit status:** Open
- **Category:** Content · **Severity:** Medium
- **Page:** Privacy Policy · **URL:** /ds-website/privacy
- **Affected element:** Section 2 'Information We Collect'
- **Description:** The policy says data is collected through a 'Request a Digital Audit' form on the homepage that asks for full name, email address, phone number and website URL. The real forms ask for business name, website or Google listing, one 'phone or email' field, and (on Contact) interest and message, and nothing is transmitted by the website itself because the forms only open an email draft (FUN-001).
- **Current behavior:** Policy text: 'asks for: Full name / Email address / Phone number / Your website URL'.
- **Expected behavior:** Policy lists the actual fields and the actual delivery path; updated again when FUN-001 is fixed.
- **Steps to reproduce:** Compare /privacy section 2 with the forms on /audit and /contact
- **Evidence:** data/pages.ts privacy body and the form markup in the contact and audit bodies.
- **Recommendation:** Update section 2 (and the 'Last updated' date) once the form backend is chosen. Have the company review the wording; this report does not give legal advice.
- **Re-check (v2):** Unchanged: the policy (Last updated August 17, 2026) still lists Full name / Email / Phone / Website URL.

#### CNT-002 - Leftover references to removed industry pages
- **Re-audit status:** Open
- **Category:** Content · **Severity:** Low
- **Page:** Industries; site search · **URL:** /ds-website/industries
- **Affected element:** meta description; lib/siteSearch.ts keywords
- **Description:** The Industries description still says 'healthcare, travel, manufacturing, local services and other sectors' after the Manufacturing and Home services pages were removed, and the search keyword map still has an 'industry-manufacturing' entry. Search also adds a synthetic 'StoreSense' result that links to the City Hardware case study, next to the real /storesense page.
- **Current behavior:** Search for 'storesense' returns 2 results, the first linking to /work-city-hardware
- **Expected behavior:** Copy matches the current pages; one StoreSense result.
- **Steps to reproduce:** Open /search?q=storesense
- **Evidence:** Browser test; grep of data/pages.ts and lib/siteSearch.ts.
- **Recommendation:** Update the Industries description, delete the industry-manufacturing keyword entry and the storeProject push in getIndex().
- **Re-check (v2):** Unchanged: the Industries description still mentions manufacturing and local services, lib/siteSearch.ts still has industry-manufacturing, and /search?q=storesense still returns the City Hardware case study first.

#### CNT-003 - StoreSense is missing from the footer product list and the contact interest menu
- **Re-audit status:** Open
- **Category:** Content · **Severity:** Low
- **Page:** All pages (footer), Contact · **URL:** /ds-website/contact
- **Affected element:** Footer 'Products' column; select#interest
- **Description:** The header lists three products, but the footer lists only Nexus and PharmaSense, and the Contact form's 'I'm interested in' list has no StoreSense option.
- **Current behavior:** Footer: Nexus, PharmaSense, Book a demo. Select options: website, booking, software, growth, nexus, pharmasense, other.
- **Expected behavior:** StoreSense in both.
- **Steps to reproduce:** Scroll to footer; open the Contact select
- **Evidence:** components/Footer.tsx; contact form markup.
- **Recommendation:** Add the link and option.
- **Re-check (v2):** Unchanged: footer lists Nexus and PharmaSense only; the interest select has no StoreSense option.

#### CNT-004 - Gallery page is thin
- **Re-audit status:** Open
- **Category:** Content · **Severity:** Low
- **Page:** Gallery · **URL:** /ds-website/gallery
- **Affected element:** main
- **Description:** The Gallery is a top-level nav item but holds four office photos and no text beyond the H1, with a 77-character description.
- **Current behavior:** 4 images, H1 'Gallery' only
- **Expected behavior:** More photos (team, events, projects) with captions, or fold it into About.
- **Steps to reproduce:** Open /gallery
- **Evidence:** data/pages.ts gallery body.
- **Recommendation:** Expand the content or move the photos into About and drop the nav item.
- **Re-check (v2):** Unchanged: four photos and an H1.

### 5.14 Code quality

**Issues found (3).** `npm run build` and `tsc --noEmit` pass.

#### CQ-001 - ESLint fails with 3 errors (react-hooks/refs) and 4 warnings
- **Re-audit status:** Open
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
- **Re-check (v2):** Unchanged: npx eslint . still reports 7 problems (3 errors, 4 warnings); the react-hooks/refs error has moved to Header.tsx:130.

#### CQ-002 - globals.css is a single 4,342-line file with 1,100 !important and layered overrides
- **Re-audit status:** Open
- **Category:** Code quality · **Severity:** Low
- **Page:** n/a · **URL:** app/globals.css
- **Affected element:** stylesheet
- **Description:** Rules are redefined many times (for example .back-top background/shadow set in four separate places) and 1,100 !important declarations are used, which makes changes risky and contributes to PERF-001.
- **Current behavior:** grep -c '!important' = 1100
- **Expected behavior:** Component-scoped CSS (CSS Modules) and one source of truth per rule.
- **Steps to reproduce:** grep the file
- **Evidence:** grep output.
- **Recommendation:** Split by component into CSS Modules while fixing PERF-001; delete superseded override blocks.
- **Re-check (v2):** Still open: globals.css is now 4,370 lines and 589,710 bytes (down from 2.1 MB because the fonts left), with 1,105 !important declarations (was 1,100).

#### CQ-003 - Unused assets and starter boilerplate are shipped
- **Re-audit status:** Open
- **Category:** Code quality · **Severity:** Low
- **Page:** n/a · **URL:** public/
- **Affected element:** images and SVGs
- **Description:** 10 images in public/images are not referenced anywhere (about 1.6 MB: hero-industry-home-services-unique, hero-industry-manufacturing-unique, hero-presentation-reference, hero-reference-office, hero-work-klp-unique, media-a078f6b628ac3d, media-b2fee7615e53e6, media-c7cd1419c236b6, media-ea7811d76ab390, project-klp-residency), the create-next-app SVGs (file, globe, next, vercel, window) are deployed, and README.md is the create-next-app template.
- **Current behavior:** Files exported to out/
- **Expected behavior:** Only used assets; README with setup, deploy and content-editing notes.
- **Steps to reproduce:** grep for each filename
- **Evidence:** Filename grep across app, components, lib, data.
- **Recommendation:** Delete unused files; write a short project README.
- **Re-check (v2):** Unchanged: the same 10 unreferenced images (about 1.6 MB) and the five create-next-app SVGs are still exported, and README.md is still the template.

### 5.15 E-Commerce

**Not applicable.** The site does not sell online.

## 6. Not verified and recommended manual checks

- **Real-world performance (LCP, INP, CLS):** once the fixes are deployed, run PageSpeed Insights (mobile) on Home, a service page and a case study. Target LCP ≤ 2.5 s.
- **Safari, iOS and Firefox rendering:** only Chromium was available. Check the header, the mega menus, the hero cards and the frosted panels on a real iPhone and in Firefox (see XB-001).
- **Screen reader pass:** automated checks catch about a third of WCAG issues. Do one NVDA or VoiceOver pass on Home, Contact and Work, focusing on the hero "benefit" cards (role=button with expanding text) and the Industries tabs, which turn into an accordion on mobile.
- **Font licensing:** "Google Sans" is now redistributed as woff2 files in `app/fonts`. Confirm they come from an openly licensed release (for example Google Sans Flex under the SIL OFL) and not Google's proprietary brand font.
- **Email deliverability:** confirm that info@dockingstation.co.in receives mail and is monitored, since every lead path ends there today.
- **Production DNS and redirects:** once the host is chosen, re-check that http to https and www to non-www each redirect in one 301/308 hop (they do today on Vercel), and that the old site's URLs are either kept or redirected.

## 7. Appendix

**Commands run (v2)**

```
NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in npm run build                        -> exit 0 (35 static pages)
... + NEXT_PUBLIC_BASE_PATH=/ds-website SITE_NOINDEX=true (staging build)             -> exit 0
npx eslint .      -> exit 1 (3 errors, 4 warnings; see CQ-001)
npx tsc --noEmit  -> exit 0
```

**Key measurements, v1 vs v2**

| Item | v1 (2b3bf19) | v2 (074a6ad) |
|---|---|---|
| Stylesheet | 2,095,463 B (1,097,767 gzip) | 537,798 B (157,761 gzip) |
| /services canonical | https://dockingstation.co.in/services while served at /ds-website/services | matches the served URL in both builds |
| Staging robots meta | none | noindex, nofollow |
| Home H1 accent contrast | 1.90:1 and 2.35:1 | 4.57:1 and 5.06:1 |
| Eyebrow label contrast | 3.69 to 3.96:1 | 5.53:1 |
| ESLint | 3 errors, 4 warnings | unchanged |
| Live staging | 17 Dec build | still the 17 Dec build (fixes not deployed) |

The full issue log is in `website-audit-issues-v2-2026-12-18.csv` and `Website-Audit-Docking-Station-v2-2026-12-18.xlsx` next to this file.
