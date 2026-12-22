# Website Audit Report (v4): Docking Station Technologies

Audit date: 22 December 2026 · Compared with: v3 (22 December 2026, morning) · Auditor: Claude

## 1. Executive summary

- **Final verdict: ⚠ Production Ready with Minor Fixes.** There are no Critical issues. Fix the two High issues before launch.
- **Overall score: 97/100** (v3: 95, v2: 96, v1: 93).
- **New design:** every page uses it, including Search results and "Page not found".
- **Open issues:** Critical 0 · High 2 · Medium 2 · Low 18 · Enhancement 2 (total 24, of which 3 are new)
- **Fixed since v3:** 5

**Fix first, in this order**

1. **FUN-001** (High) Contact and Free Digital Audit forms still do not send, because the Web3Forms key is not set.
2. **PERF-001** (High) Home takes more than 4 seconds to show its main content on phones (large stylesheet).
3. **SEO-007** (Medium) Staging works at a new address, but the new site is not on the real domain yet.
4. **SEC-001** (Medium) Security headers are missing on the current hosting.

## 2. New design check

Each page was checked section by section for the new design styles, and viewed in full-page screenshots.

| # | Page | Address | Status | New design |
|---|---|---|---|---|
| 1 | Home | / | 200 | Yes |
| 2 | Software and Website Development Services | /services | 200 | Yes |
| 3 | Digital Marketing, Local SEO and Listings | /service-digital-presence | 200 | Yes |
| 4 | Website and Portal Development | /service-websites-portals | 200 | Yes |
| 5 | Booking and E-commerce Development | /service-booking-commerce | 200 | Yes |
| 6 | Customer Engagement and Retention | /service-customer-engagement | 200 | Yes |
| 7 | Custom Business Software and Automation | /service-business-software | 200 | Yes |
| 8 | Industries We Build Software For | /industries | 200 | Yes |
| 9 | Healthcare Websites and Clinic Software | /industry-healthcare | 200 | Yes |
| 10 | Hotel and Travel Websites with Booking | /industry-travel-stays | 200 | Yes |
| 11 | Education, Retail and Service Websites | /industry-other-industries | 200 | Yes |
| 12 | Clinic, Pharmacy and Store Software | /products | 200 | Yes |
| 13 | Nexus Clinic Management Software | /nexus | 200 | Yes |
| 14 | PharmaSense Pharmacy Billing Software | /pharmasense | 200 | Yes |
| 15 | StoreSense Hardware Store Billing Software | /storesense | 200 | Yes |
| 16 | Our Work: Website and Software Projects | /work | 200 | Yes |
| 17 | DoctorVerse Health Case Study | /work-doctorverse | 200 | Yes |
| 18 | KLP Residency Website Case Study | /work-klp | 200 | Yes |
| 19 | Medayil Driving School Case Study | /work-medayil | 200 | Yes |
| 20 | Drona Case Study | /work-drona | 200 | Yes |
| 21 | KLP Finance Gold Loan Website | /work-klp-finance | 200 | Yes |
| 22 | City Hardware Case Study | /work-city-hardware | 200 | Yes |
| 23 | About Our Software Team in Technopark | /about | 200 | Yes |
| 24 | Careers and Open Roles | /careers | 200 | Yes |
| 25 | Contact Us: Call, Email or Visit | /contact | 200 | Yes |
| 26 | Free Digital Audit: Website and SEO Check | /audit | 200 | Yes |
| 27 | Office and Team Gallery | /gallery | 200 | Yes |
| 28 | Privacy Policy | /privacy | 200 | Yes |
| 29 | Terms of Service | /terms | 200 | Yes |
| 30 | Search results | /search?q=nexus | 200 | Yes |
| 31 | Page not found | (any missing address) | 404 | Yes |

## 3. Scope and method

- Build tested: the current working files on branch `developer-amal` (last commit 98a5f2c plus the uncommitted 22 December work), built as production in a separate folder.
- 31 addresses: all 29 content pages, Search results and a missing page.
- Every address was opened at 1440, 1024, 768 and 360px. Nine pages were also checked at 320px. No page scrolls sideways at any of these sizes.
- Tested with automated browser scripts: menus, mobile drawer, tabs, FAQ, testimonial slider, project filters, search, gallery pop-up, both forms and keyboard use on three pages.
- All 84 internal links and images found in the pages work.
- No real form was sent and no active security testing was done.

## 4. Scorecard

Each category starts at 100 and loses 25 per Critical, 10 per High, 4 per Medium and 1 per Low issue.

| Category | Result | Score | v3 | C | H | M | L | E |
|---|---|---|---|---|---|---|---|---|
| Website Discovery | Verified - No issues found | 100 | 100 |  |  |  |  |  |
| UI / UX | Issues found (2) | 98 | 94 |  |  |  | 2 |  |
| Responsive | Verified - No issues found | 100 | 100 |  |  |  |  |  |
| Functional | Issues found (1) | 90 | 90 |  | 1 |  |  |  |
| URL / Links | Issues found (1) | 99 | 99 |  |  |  | 1 |  |
| SEO | Issues found (2) | 96 | 96 |  |  | 1 |  | 1 |
| Accessibility | Issues found (1) | 99 | 85 |  |  |  | 1 |  |
| Performance | Issues found (4) | 87 | 86 |  | 1 |  | 3 |  |
| Security | Issues found (2) | 96 | 96 |  |  | 1 |  | 1 |
| Cross-Browser | Issues found (1) - code review only | 99 | 99 |  |  |  | 1 |  |
| Console | Verified - No issues found | 100 | 100 |  |  |  |  |  |
| Images | Issues found (2) | 98 | 98 |  |  |  | 2 |  |
| Content | Issues found (5) | 95 | 96 |  |  |  | 5 |  |
| Code quality | Issues found (3) | 97 | 97 |  |  |  | 3 |  |
| E-Commerce | Not applicable | N/A | N/A | | | | | |
| **Overall** | | **97** | 95 | 0 | 2 | 2 | 18 | 2 |

## 5. Fixed since v3

| ID | Issue | Now |
|---|---|---|
| A11Y-004 | Low colour contrast on buttons, labels and headings | No contrast failures on plain backgrounds on any of the 31 addresses at 1440 and 360px. |
| UX-003 | Search results and "Page not found" in the old design | Both use the new banner, headings and button. |
| PERF-003 | Heavy KLP Residency photo and late-loading first photos | 698,678 to 253,328 bytes. First photos on eight pages load straight away. |
| PERF-005 | Search results jumping while loading | Layout shift 0.605 to 0.019 or less at four sizes. |
| A11Y-002 | Hidden "Back to top" button took keyboard focus | It is skipped until it shows. |

## 6. Open issues

### Website Discovery

**Verified - No issues found.** All 29 content pages are in the sitemap and reachable.

### UI / UX

#### UX-001 - All three menus show the same heading, "Connected expertise."

- **Severity:** Low · **Status:** Open
- **Page:** All pages (header) · **Address:** all
- **Element:** .mega-intro h3
- **What is wrong:** The Services, Industries and Products menus repeat the same line, which reads like placeholder text.
- **Now:** The same h3 appears three times.
- **Expected:** One line written for each menu.
- **How to see it:** Open each menu
- **Evidence:** Heading list from the header.
- **Fix:** Write one short line per menu.
- **Developer notes:** components/Header.tsx

#### UX-004 - The menu does not show where you are on Services, Industries and Products pages

- **Severity:** Low · **Status:** Open
- **Page:** Services, Industries and Products pages · **Address:** /services, /service-*, /industr*, product pages
- **Element:** .nav-trigger
- **What is wrong:** About and Work are underlined in the menu when you are on those pages. The three menus with drop-downs never are.
- **Now:** No aria-current or active style on /services; About and Work have aria-current="page".
- **Expected:** The matching menu item is highlighted.
- **How to see it:** Compare the header on /about and /services
- **Evidence:** DOM check on /services, /about and /work-klp.
- **Fix:** Set the current state on the three menu buttons from the page group.
- **Developer notes:** components/Header.tsx

### Responsive

**Verified - No issues found.** No sideways scrolling at 1440, 1024, 768 and 360px on 31 addresses, or at 320px on nine pages. The mobile menu opens, moves focus inside and closes with Escape.

### Functional

#### FUN-001 - Contact and Free Digital Audit forms still do not send, because the Web3Forms key is not set

- **Severity:** High · **Status:** Partly fixed
- **Page:** Home, Contact, Free Digital Audit · **Address:** /, /contact, /audit
- **Element:** form.enquiry-form; NEXT_PUBLIC_WEB3FORMS_KEY
- **What is wrong:** Direct sending through Web3Forms is in the code and was tested today with a dummy key and a simulated reply, but no access key is configured. Without it, a valid submit only opens an email draft, so enquiries are lost when the visitor has no mail app or does not press Send. The Privacy Policy already says answers are sent through Web3Forms, which is not yet true.
- **Now:** A valid submit opens "Review your request" with a mailto: link and makes no network request. The live staging script contains the Web3Forms code but no key.
- **Expected:** The form sends, shows a success message, and the team receives the email.
- **How to see it:** 1. Open /contact  2. Enter a business name and valid email  3. Submit  4. A draft dialog opens and DevTools Network shows no request
- **Evidence:** Browser test on /contact and /audit in the production build; the staging form script still has no key.
- **Fix:** Create the free Web3Forms key for info@dockingstation.co.in, add it as the repository secret WEB3FORMS_ACCESS_KEY (and as NEXT_PUBLIC_WEB3FORMS_KEY for production), redeploy and send one real test.
- **Developer notes:** The repository has moved to a new account, so check whether the secret needs adding there. Validation works: an empty form and "abc" are both rejected with a message.

### URL / Links

#### URL-001 - The Instagram link includes a tracking code

- **Severity:** Low · **Status:** Open
- **Page:** All pages · **Address:** all
- **Element:** a.social-instagram
- **What is wrong:** The link was copied from a share button.
- **Now:** instagram.com/dockingstation.tech?hvrq=...
- **Expected:** https://www.instagram.com/dockingstation.tech/ (returns 200)
- **How to see it:** Hover the Instagram icon
- **Evidence:** External link list from all 31 addresses.
- **Fix:** Remove everything from the question mark onwards in lib/socialLinks.ts.

### SEO

#### SEO-007 - Staging works at a new address, but the new site is not on the real domain yet

- **Severity:** Medium · **Status:** Partly fixed
- **Page:** Staging and production · **Address:** https://soorajdsofficial.github.io/ds-website/ ; https://dockingstation.co.in/
- **Element:** .github/workflows/deploy.yml; hosting
- **What is wrong:** Staging is live and correctly hidden from Google at its new address. The real domain still serves the old single-page site, and nothing in the project deploys a production copy. The 22 December work is not committed yet, so it is not on staging either.
- **Now:** Old staging link: 404. New staging: 200, noindex, last updated 22 Dec 2026 03:29 GMT. dockingstation.co.in: 10,747-byte old page on Vercel.
- **Expected:** A production deployment on dockingstation.co.in built with its own settings.
- **How to see it:** 1. Open both addresses  2. Compare
- **Evidence:** curl of all three addresses; GitHub API reports the repository as soorajdsofficial/ds-website.
- **Fix:** Commit and merge the redesign, choose the production host, and build with NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in, an empty base path and no SITE_NOINDEX. Stop sharing the old staging link.
- **Developer notes:** The local git remote still uses the old address, which GitHub redirects for now. Update it with git remote set-url.

#### SEO-008 - Search results page is blocked in two ways that work against each other

- **Severity:** Enhancement · **Status:** New
- **Page:** Search results · **Address:** /robots.txt
- **Element:** Disallow: /search
- **What is wrong:** The page has a noindex tag, but robots.txt stops search engines from opening it, so they cannot read the tag.
- **Now:** robots.txt: Disallow: /search; page: noindex.
- **Expected:** Keep the noindex tag and allow crawling.
- **How to see it:** Open /robots.txt
- **Evidence:** robots.txt and page source from the production build.
- **Fix:** Remove the Disallow: /search lines.
- **Developer notes:** No visible effect today.

### Accessibility

#### A11Y-005 - The two phone numbers are slightly too close together on phones

- **Severity:** Low · **Status:** Open
- **Page:** All pages (Get in touch) · **Address:** all
- **Element:** .closing a.contact-value
- **What is wrong:** The stacked phone links are 22.5px high with no gap, so it is easy to tap the wrong one (WCAG 2.5.8 asks for 24px).
- **Now:** Each 268 x 22.5px, starting 22.5px apart.
- **Expected:** At least 24px each.
- **How to see it:** Open any page at 360px and inspect the phone links
- **Evidence:** Measured on / and /about at 360px.
- **Fix:** Add a few pixels of padding on mobile.

### Performance

#### PERF-001 - Home takes more than 4 seconds to show its main content on phones (large stylesheet)

- **Severity:** High · **Status:** Open (raised from Medium)
- **Page:** All pages · **Address:** /_next/static/chunks/3zzur0y2xkdj2.css
- **Element:** app/globals.css
- **What is wrong:** Nothing shows until the full stylesheet has downloaded, and it still contains 27 images embedded as text. Raised to High because Home was over 4 seconds in both runs, which the scoring rules class as High on a key page. The page itself has not become slower; v3 measured 3.9 and 4.8 s.
- **Now:** Stylesheet 596,269 bytes (166,129 compressed). Simulated mobile 4G: Home 4.2 and 4.8 s; Services 4.1 s; three other pages 3.4-3.7 s.
- **Expected:** Largest content within 2.5 s; stylesheet under about 100 KB compressed.
- **How to see it:** DevTools > Performance, slow 4G and 4x CPU slowdown, 375px, cache off
- **Evidence:** Seven throttled loads in Chromium (1.6 Mbps, 150 ms delay, 4x CPU). Layout shift was 0 on all of them.
- **Fix:** Remove the old styles that the redesign replaced, and move the 27 embedded images to files.
- **Developer notes:** Lab numbers from one computer; confirm with PageSpeed Insights once live.

#### PERF-002 - The text of every page is downloaded on every page

- **Severity:** Low · **Status:** Open
- **Page:** All pages · **Address:** /_next/static/chunks/3mrik2hkmal30.js
- **Element:** components/Header.tsx
- **What is wrong:** The header loads the full page data only to know which menu item is active.
- **Now:** 175,592 bytes (26,704 compressed), loaded on every page.
- **Expected:** A small list of page groups only.
- **How to see it:** Search the chunk for "work-klp-finance"
- **Evidence:** File search in the production build.
- **Fix:** Move the page groups to a small separate file.

#### PERF-004 - Files are cached for only 10 minutes

- **Severity:** Low · **Status:** Open
- **Page:** All pages (staging) · **Address:** https://soorajdsofficial.github.io/ds-website/
- **Element:** Cache-Control
- **What is wrong:** Returning visitors download files again. This comes with GitHub Pages.
- **Now:** Cache-Control: max-age=600
- **Expected:** One year for versioned files.
- **How to see it:** curl -I
- **Evidence:** Header output from 22 December.
- **Fix:** Solved by the hosting choice in SEC-001.

#### PERF-006 - Two case-study photos are still heavier than needed

- **Severity:** Low · **Status:** New
- **Page:** DoctorVerse, City Hardware · **Address:** /work-doctorverse, /work-city-hardware
- **Element:** media-1e8092980e19d0.webp, client-city-hardware.webp
- **What is wrong:** The KLP Residency photo was compressed today. These two are now the heaviest photos on their pages.
- **Now:** 331,360 and 228,232 bytes.
- **Expected:** About 200 KB or less.
- **How to see it:** DevTools > Network > Img
- **Evidence:** page_scan largest files at 1440px; file sizes.
- **Fix:** Re-save at quality 65-72. A trial on the DoctorVerse photo gave 211-224 KB.

### Security

#### SEC-001 - Security headers are missing on the current hosting

- **Severity:** Medium · **Status:** Open
- **Page:** All pages · **Address:** https://soorajdsofficial.github.io/ds-website/
- **Element:** HTTP response headers
- **What is wrong:** GitHub Pages cannot send these headers. The old site on Vercel does send most of them, so moving production to GitHub Pages would be a step back.
- **Now:** Only Strict-Transport-Security is sent. Missing: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- **Expected:** All of these headers on production.
- **How to see it:** curl -sSI https://soorajdsofficial.github.io/ds-website/
- **Evidence:** Header output from 22 December.
- **Fix:** Host production on Vercel, Netlify or Cloudflare Pages and set the headers there.
- **Developer notes:** Passive check only.

#### SEC-002 - No security contact file

- **Severity:** Enhancement · **Status:** Open
- **Page:** n/a · **Address:** /.well-known/security.txt
- **What is wrong:** A small file that tells researchers who to contact.
- **Now:** Not present.
- **Expected:** Present on production.
- **How to see it:** Open the address
- **Evidence:** Not in the build.
- **Fix:** Add it at launch.

### Cross-Browser

#### XB-001 - Frosted-glass effects may not show in older Safari

- **Severity:** Low · **Status:** Open
- **Page:** All pages · **Address:** all
- **Element:** app/globals.css
- **What is wrong:** Safari before version 18 needs the -webkit- form.
- **Now:** 49 backdrop-filter uses, 11 with -webkit-.
- **Expected:** Both forms everywhere.
- **How to see it:** Search globals.css
- **Evidence:** Text count.
- **Fix:** Add autoprefixer.
- **Developer notes:** Static check only; Safari was not tested.

### Console

**Verified - No issues found.** No JavaScript errors on any page or during the tests. The only messages were 404s for prefetch files from the local test server; the same file returns 200 on staging.

### Images

#### IMG-001 - The logo file is much larger than needed

- **Severity:** Low · **Status:** Partly fixed
- **Page:** All pages · **Address:** all
- **Element:** media-ecca5827a4c30d.webp, logo-docking-station.webp
- **What is wrong:** The browser and phone icons are now correct. The logo itself is still oversized.
- **Now:** 1180x866 shown at 119x87; 684x380 shown at 128x71.
- **Expected:** An SVG, or a file about 300px wide.
- **How to see it:** Inspect the logo
- **Evidence:** page_scan oversized list.
- **Fix:** Export the logo as SVG or 300px WebP.

#### IMG-002 - Gallery pop-up shows a small version of the photo

- **Severity:** Low · **Status:** Open
- **Page:** Gallery · **Address:** /gallery
- **Element:** #gallery-lightbox img
- **What is wrong:** The enlarged view reuses the small thumbnail file.
- **Now:** Opens office-entrance-768.webp at 1440px.
- **Expected:** The full-size photo.
- **How to see it:** Open /gallery and click a photo
- **Evidence:** Browser test.
- **Fix:** Use the original image address in PageEnhancer.tsx.

### Content

#### CNT-003 - StoreSense is missing from three lists

- **Severity:** Low · **Status:** Open
- **Page:** Products, footer, Contact · **Address:** /products, /contact, footer
- **Element:** Products page, footer list, interest menu
- **What is wrong:** StoreSense has its own page and is in the header menu, but not in these lists.
- **Now:** Products page and footer: Nexus and PharmaSense only. Contact menu: no StoreSense option.
- **Expected:** StoreSense in all three, or a decision to leave it out.
- **How to see it:** Compare the header menu with the three lists
- **Evidence:** Page content and components/Footer.tsx.
- **Fix:** Add it if the product is ready to promote.
- **Developer notes:** Content decision for the company.

#### CNT-004 - The Gallery page has very little content

- **Severity:** Low · **Status:** Open
- **Page:** Gallery · **Address:** /gallery
- **Element:** main
- **What is wrong:** It is a main menu item with four office photos and little text.
- **Now:** 4 photos and one heading.
- **Expected:** More photos with captions, or move them to About.
- **How to see it:** Open /gallery
- **Evidence:** Page content.
- **Fix:** Add team, event and project photos.

#### CNT-005 - Facebook is mentioned but there is no Facebook link

- **Severity:** Low · **Status:** Open
- **Page:** Contact, Terms · **Address:** /contact, /terms
- **Element:** "Facebook and Instagram"; Terms, third-party links
- **What is wrong:** The text does not match the links. Terms also mentions "our wider Elevieq ecosystem", a name used nowhere else on the site.
- **Now:** Contact says "Facebook and Instagram" beside one Instagram icon.
- **Expected:** The text matches the real accounts.
- **How to see it:** Open /contact and look under "Follow us"
- **Evidence:** Text search in data/pages.ts.
- **Fix:** Add the Facebook link or remove the word; confirm the Elevieq sentence.
- **Developer notes:** Terms wording should be approved by the company.

#### CNT-006 - Some search results have joined words

- **Severity:** Low · **Status:** Open
- **Page:** Search results · **Address:** /search?q=nexus
- **Element:** lib/siteSearch.ts
- **What is wrong:** Text from two elements is joined without a space.
- **Now:** "Clinic managementRecords, billing and daily operations..."; the StoreSense result is titled "StoreSense | Billing & Insights for Hard..."
- **Expected:** Clean sentences and a plain page name.
- **How to see it:** Search for nexus, then storesense
- **Evidence:** Screenshot and result text.
- **Fix:** Add a space between elements when building the search text, and use the short page name.

#### CNT-007 - The third Industries tab on Home is numbered 05

- **Severity:** Low · **Status:** New
- **Page:** Home · **Address:** /#industries
- **Element:** #industries .in-tab-num
- **What is wrong:** The numbers run 01, 02, 05. The gap was left when two industries were removed.
- **Now:** "05 Also built for"
- **Expected:** "03 Also built for"
- **How to see it:** Open Home and scroll to Industries
- **Evidence:** Tab text read during the interaction test: 01, 02, 05.
- **Fix:** Change the number to 03.
- **Developer notes:** Was already there before today; missed in v3.

### Code quality

#### CQ-001 - The code style check fails

- **Severity:** Low · **Status:** Open
- **Page:** n/a · **Address:** components/Header.tsx:130
- **Element:** submenuHover()
- **What is wrong:** No effect for visitors, but the check cannot be used as a safety gate.
- **Now:** 3 errors (react-hooks/refs) and 4 warnings.
- **Expected:** No errors.
- **How to see it:** npx eslint app lib components
- **Evidence:** Lint output from 22 December. The type check and build pass.
- **Fix:** Move the handler into useCallback.

#### CQ-002 - The stylesheet is one very large file with many overrides

- **Severity:** Low · **Status:** Open
- **Page:** n/a · **Address:** app/globals.css
- **Element:** stylesheet
- **What is wrong:** The redesign was added on top of the old styles, so old rules are still there.
- **Now:** 4,915 lines; 1,093 lines with !important.
- **Expected:** Old rules removed and styles split by section.
- **How to see it:** Count lines in the file
- **Evidence:** Text count.
- **Fix:** Clean up together with PERF-001, after the design is final.

#### CQ-003 - Unused images and starter files are published

- **Severity:** Low · **Status:** Open
- **Page:** n/a · **Address:** public/
- **Element:** images and SVGs
- **What is wrong:** 18 images are not referenced by name in the code (10 in v2). The Next.js starter icons and README are still there.
- **Now:** About 2.0 MB of unused images, 5 starter SVGs and the template README.
- **Expected:** Only files that are used.
- **How to see it:** Search the code for each file name
- **Evidence:** Name search across app, components, lib, data and scripts.
- **Fix:** Confirm the list, then delete.

## 7. Not verified, please check by hand

- **Real phones and other browsers:** only Chromium was tested. Check the header menus, Home and one form on an iPhone (Safari) and in Firefox.
- **Real-world speed:** the speed numbers are simulated on one computer. Run PageSpeed Insights once production is live.
- **Text on photos and gradients:** contrast there cannot be calculated reliably. It was only looked at in screenshots.
- **Screen reader:** do one pass with NVDA or VoiceOver on Home, Contact and Work.
- **Form delivery:** no form was sent. After adding the key, send one real test from Contact and one from Free Digital Audit.
- **Security:** only a passive check was done, not a penetration test.
