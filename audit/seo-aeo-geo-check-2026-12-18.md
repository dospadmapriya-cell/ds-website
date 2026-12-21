# SEO, AEO and GEO check: Docking Station Technologies

Date: 18 December 2026. Branch: `fix/prelaunch-audit` (not pushed or deployed).
Method: production build (`NEXT_PUBLIC_SITE_URL=https://dockingstation.co.in`) and staging build (`/ds-website`, noindex), every exported page scanned for titles, descriptions, canonicals, headings, JSON-LD, internal links and word count, plus robots.txt, sitemap.xml and llms.txt.

- **SEO**: classic search engine optimisation.
- **AEO** (answer engine optimisation): being picked up for direct answers, such as Google featured snippets and voice assistants.
- **GEO** (generative engine optimisation): being understood and cited by AI search and chat tools.

## Verdict

**The technical side is ready. The content side is the main gap.** After this branch, the site has correct canonical tags, a dated sitemap, structured data for the company, services, products and FAQ, an `llms.txt` summary, explicit rules for AI crawlers, and clear name, address and phone (NAP) details. What still holds it back for AEO and GEO is how much each page says: most inner pages have 50 to 270 words and few direct question-and-answer passages that an answer engine can quote.

| Area | Before | After this branch |
| --- | --- | --- |
| Canonical / og:url / sitemap agree | No (SEO-001) | Yes, on all 29 pages, staging and production |
| Staging kept out of search | No | `noindex, nofollow` on all staging pages |
| Titles 30-60 characters, one suffix | 9 short, 1 long, 2 suffixes | All 29 between 31 and 60, one ` \| Docking Station` suffix |
| Meta descriptions | 2 short or stale | All 101-152 characters, none stale |
| Share images | WebP, staging host | 1200x630 JPG on the canonical origin |
| 404 page | Home title and canonical | Own title, no canonical, noindex |
| Sitemap lastmod | Missing | Last content commit date |
| Organization schema | Basic | `@id`, contact point, areas served, Instagram `sameAs`, shared by every entity |
| Service schema | None | On all 5 service pages |
| FAQPage schema | None | Home page, from its 8 visible FAQs |
| SoftwareApplication | 3 products | Kept, now linked to the Organization |
| llms.txt | None | `/llms.txt`, generated from page data |
| AI crawler rules | Implicit allow | GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others explicitly allowed; `/search` disallowed |
| Favicon in search results | Next.js "N" logo | Docking Station mark (ico, 512 px PNG, apple-touch) |
| Site search | Stale manufacturing entry, duplicate StoreSense result | Cleaned |

## Fixed on the branch

- `lib/structuredData.ts`: Organization, WebSite, Service and FAQPage builders, used in `app/layout.tsx`, `app/page.tsx` and `app/[slug]/page.tsx`.
- `app/llms.txt/route.ts`: company summary, NAP, then every page grouped as Services, Products, Industries, Work and Company, with descriptions.
- `app/robots.ts`: named AI crawlers, `/search` disallowed, base-path aware, no sitemap line on staging.
- `app/sitemap.ts`: `lastmod`.
- `app/not-found.tsx`: own metadata.
- `scripts/prepare-images.mjs` and `lib/siteMetadata.ts`: 1200x630 JPG share images with width, height and type.
- `data/pages.ts`: 14 new or corrected meta titles; descriptions for Gallery, KLP Finance and Industries; home description now names the markets served.
- `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`: company mark.
- `lib/siteSearch.ts`: stale entries removed.

## Recommendations still open (larger, need content or decisions)

1. **Add answer-style content to inner pages (AEO/GEO, high impact).** Service, product and industry pages have 100 to 270 words; case studies about 100; Products 60; Careers 46; Gallery almost none. Give each service and product page 3 to 5 FAQs written as real customer questions ("How long does a clinic website take?", "Does Nexus work offline?"), each answered in 2 to 3 plain sentences in the first lines. The FAQPage schema builder already picks up any `<details><summary>` FAQ block, so new FAQs get structured data automatically.
2. **Make case studies quotable.** Add the year, the problem, what was built, and one measurable result per project (for example bookings, time saved, enquiries), plus a short client quote if the client agrees. Answer engines cite numbers and named outcomes.
3. **Strengthen internal linking.** Case studies, products, About, Contact and Audit have 0 to 2 in-content links. Link each case study to the service and industry it shows, each product to its industry page, and each service to one or two case studies.
4. **Fix the heading outline.** Products, Contact and Audit jump from h1 to h3 (A11Y-003), and the three header menus each start with an identical h3 "Connected expertise." (UX-001). Clean headings help answer engines split pages into sections.
5. **Show expertise and trust (E-E-A-T).** The About page has 127 words. Add when the company was founded, the team's background, technologies used, and clients or sectors served. Consider an author or team line on case studies.
6. **Claim and align profiles.** Create or verify the Google Business Profile with the exact NAP used on the site (Gayatri Building, Technopark, +91 94964 68961). Add LinkedIn and other real profiles to `lib/socialLinks.ts` so they flow into `sameAs`. Instagram is the only one listed today.
7. **Performance (ranking signal).** PERF-002 (every page body in a 144 KB JS chunk) and PERF-003 (683 KB lazy above-the-fold photo on case studies) are still open and will affect Core Web Vitals.
8. **After launch.** Deploy to the confirmed production host, then submit `https://<host>/sitemap.xml` to Google Search Console and Bing Webmaster Tools, request indexing of the home page, and check the Rich Results Test for the FAQ, Service and SoftwareApplication markup. Bing feeds several AI assistants, so do not skip it.
9. **Decide on AI crawler policy.** The branch allows the main AI crawlers so the company can be cited in AI answers. If the company prefers not to have its content used for model training, remove `GPTBot`, `Google-Extended` and `Applebot-Extended` from `app/robots.ts` but keep the search ones (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`).

## Notes

- Staging (GitHub Pages) serves the site under `/ds-website/`, so its `robots.txt` and `llms.txt` are not at the host root and have no effect there. Pages there are noindexed instead.
- With a base path, Next.js does not emit a `favicon.ico` link; the PNG icon covers it. On the root production host all three icons are linked.
