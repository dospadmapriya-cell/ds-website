// Home page (content plan, version 2, phase 6). No client names here: they live in Our work.
// Services, products and their count follow the published pages, so they update by themselves.
import { faqBlock, homeProductTiles } from '@/lib/blocks';
import { WHATSAPP_NUMBER } from '@/lib/company';
import { PRODUCT_PAGES } from './productPages';
import { SERVICE_CARDS } from './servicePages';

const isLive = (path: string) => !PRODUCT_PAGES[path].draft;
const LIVE_PRODUCTS = Object.keys(PRODUCT_PAGES).filter(isLive).length;
const ALL_PRODUCTS_LIVE = LIVE_PRODUCTS === Object.keys(PRODUCT_PAGES).length;

const HERO = `<section class="hero-banner" aria-labelledby="hero-title"><div class="hb-inner"><div class="hb-copy">
<p class="hb-eyebrow">Your business growth partner</p>
<h1 id="hero-title" class="hb-title" tabindex="-1"><span class="hb-blue">Websites</span> and <span class="hb-green">software</span> that fit the way you work</h1>
<p class="hb-lead">Start with a free look at how customers find you and how your team works. Then one team builds what’s needed: a website that brings enquiries, software that cuts the paperwork, videos that keep you visible, and WhatsApp that replies on time.</p>
<div class="hb-actions"><a class="hb-cta" href="/audit#audit-form">Get your free Digital Audit</a><a class="hb-work" href="/products"><span>See our products</span><span class="hb-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div>
</div>
<div class="hb-visual"><span class="hb-bar hb-bar-blue" aria-hidden="true"></span><span class="hb-bar hb-bar-green" aria-hidden="true"></span><div class="hb-photo"><img src="/images/hero-banner-office.webp" alt="Bright office meeting room with the Docking Station logo on a glass wall panel" width="1315" height="1197" fetchpriority="high" decoding="async"></div></div>
</div></section>`;

// The lab and billing products are named once they are published.
const RUN_OURSELVES = isLive('products/laboratory-management') && isLive('products/billing-software')
  ? 'Our clinic, pharmacy, lab and billing software is used at real counters every day, so we know what works when the queue is long.'
  : 'Our clinic and pharmacy software is used at real counters every day, so we know what works when the queue is long.';

const WHY = `<section class="why-block" id="why" aria-labelledby="why-title"><div class="wd-inner">
<div class="wd-intro"><div class="wd-heading"><p class="wd-eyebrow">Why Docking Station</p><h2 id="why-title" class="wd-title">An engineering team that <span class="wd-accent">works as one.</span></h2></div>
<div class="wd-about"><p>Docking Station Technologies is an engineering company in Thiruvananthapuram, Kerala, building software, websites and digital growth for businesses at home and abroad.</p><a class="wd-more" href="/about"><span>More about us</span><span class="wd-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div>
<ul class="wd-stats" aria-label="Company facts">
<li class="wd-stat wd-stat-founded"><img class="wd-art" src="/images/why-stat-infinity.webp" alt="" width="440" height="220" loading="lazy" decoding="async"><strong class="wd-num">2013</strong><span class="wd-label">Founded in Technopark</span></li>
<li class="wd-stat wd-stat-countries"><img class="wd-art" src="/images/why-stat-orbits.webp" alt="" width="360" height="294" loading="lazy" decoding="async"><strong class="wd-num">5</strong><span class="wd-label">Markets Served</span></li>
<li class="wd-stat wd-stat-products"><img class="wd-art" src="/images/why-stat-products.webp" alt="" width="400" height="267" loading="lazy" decoding="async"><strong class="wd-num">${LIVE_PRODUCTS}</strong><span class="wd-label">Software Products of Our Own</span></li>
</ul>
<ul class="wd-reasons">
<li class="wd-reason"><span class="wd-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10.5" r="4.5" stroke="#1a8fa6"/><path d="M4.5 26.5a7.5 7.5 0 0 1 15 0" stroke="#1a8fa6"/><path d="M23.5 13l-3 3 3 3M26.5 13l3 3-3 3" stroke="#94ca4c"/></svg></span><h3>Local Engineering Team</h3><p>Talk directly with the people who plan, design and build your project.</p></li>
<li class="wd-reason"><span class="wd-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 14.7l10.8-5.4" stroke="#1a8fa6"/><path d="M10.6 17.3l10.8 5.4" stroke="#5fb77a"/><circle cx="8" cy="16" r="3" fill="#0dafdf" stroke="#0dafdf"/><circle cx="24" cy="8" r="3" stroke="#1a8fa6"/><circle cx="24" cy="24" r="3" fill="#94ca4c" stroke="#94ca4c"/></svg></span><h3>Connected Services</h3><p>We plan websites, marketing and software together to simplify customer enquiries.</p></li>
<li class="wd-reason"><span class="wd-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4l10 3.6V15c0 6.4-4.2 10.6-10 13-5.8-2.4-10-6.6-10-13V7.6z" stroke="#1a8fa6"/><path d="M16 11.5v9M11.5 16h9" stroke="#94ca4c" stroke-width="2.5"/></svg></span><h3>Products We Run Ourselves</h3><p>${RUN_OURSELVES}</p></li>
<li class="wd-reason"><span class="wd-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18v-3a9 9 0 0 1 18 0v3" stroke="#1a8fa6"/><rect x="5" y="16" width="4.5" height="7.5" rx="2.25" fill="#0dafdf" stroke="#0dafdf"/><rect x="22.5" y="16" width="4.5" height="7.5" rx="2.25" fill="#94ca4c" stroke="#94ca4c"/><path d="M24.75 23.5v.5a3 3 0 0 1-3 3H18" stroke="#94ca4c"/></svg></span><h3>Support After Launch</h3><p>Updates, fixes and improvements from the team that built it.</p></li>
</ul>
</div></section>`;

const serviceTiles = SERVICE_CARDS.map(({ path, title, text, image }) =>
  `<li class="sv-card ts-card"><span class="sv-chip" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 9.5 2.5M3.8 2.5h5.7v5.7"/></svg></span><img class="sv-icon" src="${image.src}" alt="" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"><h3 class="sv-name"><a class="sv-link" href="/${path}">${title}</a></h3><p class="sv-desc">${text}</p><a class="sv-go" href="/${path}" tabindex="-1" aria-hidden="true" aria-label="Explore ${title}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></a></li>`).join('');

const SERVICES = `<section class="sv-block" id="services" aria-labelledby="services-title"><div class="sv-inner">
<div class="sv-head"><p class="sv-eyebrow">Services</p><div class="sv-title-row"><h2 id="services-title" class="sv-title">Everything your business needs to grow, <span class="sv-accent">from one team.</span></h2><a class="sv-more" href="/services"><span>All services</span><span class="sv-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div>
<svg class="sv-path" viewBox="0 0 1235 58" aria-hidden="true" focusable="false"><defs><linearGradient id="sv-path-grad" x1="0" x2="1235" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#44b5d9"/><stop offset="1" stop-color="#8cc63e"/></linearGradient><mask id="sv-path-mask" maskUnits="userSpaceOnUse" x="-20" y="-30" width="1290" height="120"><path d="M0 50.3C36.7 46.1 146.7 32.9 220 25.3S370 3 440 4.6 574.2 26.4 640 35 768.3 55.7 835 56.5 977.2 47 1040 39.6 1183.3 16.6 1212 12" fill="none" stroke="#fff" stroke-width="12" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" values="1;1;0;0;0" keyTimes="0;.06;.78;.94;1" dur="7s" repeatCount="indefinite"/></path></mask></defs><g class="sv-path-static"><path d="M0 50.3C36.7 46.1 146.7 32.9 220 25.3S370 3 440 4.6 574.2 26.4 640 35 768.3 55.7 835 56.5 977.2 47 1040 39.6 1183.3 16.6 1212 12" fill="none" stroke="url(#sv-path-grad)" stroke-width="2.4" stroke-dasharray="8 6" stroke-linecap="butt"/><path d="M1232 9.5 1211.1 4 1213.1 19.8Z" fill="#8cc63e"/></g><g class="sv-path-anim" opacity=".5"><animate attributeName="opacity" values=".5;.5;1;1;0" keyTimes="0;.06;.78;.94;1" dur="7s" repeatCount="indefinite"/><path d="M0 50.3C36.7 46.1 146.7 32.9 220 25.3S370 3 440 4.6 574.2 26.4 640 35 768.3 55.7 835 56.5 977.2 47 1040 39.6 1183.3 16.6 1212 12" fill="none" stroke="url(#sv-path-grad)" stroke-width="2.4" stroke-dasharray="8 6" stroke-linecap="butt" mask="url(#sv-path-mask)"/><path d="M20.15 .69 .38-8.04-.15 7.88Z" fill="#8cc63e"><animateMotion path="M0 50.3C36.7 46.1 146.7 32.9 220 25.3S370 3 440 4.6 574.2 26.4 640 35 768.3 55.7 835 56.5 977.2 47 1040 39.6 1183.3 16.6 1212 12" rotate="auto" calcMode="linear" keyPoints="0;0;1;1;1" keyTimes="0;.06;.78;.94;1" dur="7s" repeatCount="indefinite"/></path></g></svg>
<div class="sv-slider" data-ts-slider><ul class="sv-cards ts-viewport">${serviceTiles}</ul><button class="sv-nav sv-prev ts-prev" type="button" aria-label="Previous service"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="sv-nav sv-next ts-next" type="button" aria-label="Next service"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
</div></section>`;

const SECTORS = [
  {
    id: 'healthcare',
    short: 'healthcare',
    name: 'Healthcare',
    text: 'Hospitals, Clinics, Dental, Skin Care, Ayurveda, Veterinary, Labs and Pharmacies.',
    image: { src: '/images/ds-industry-healthcare-hero.webp', alt: 'Clinic reception desk with a waiting area and potted plants' },
    help: [
      ['Multi-Location Websites', 'One site that serves every branch, each with its own page, hours and directions.'],
      ['Appointment Booking', 'Patients book online at any hour, without calling the front desk.'],
      ['Pharmacy E-Commerce', 'Online stores for medicines, nutrition and wellness products.'],
      ['Clinic Management', 'Records, billing and daily operations in one system, with Nexus by Docking Station.'],
    ],
  },
  {
    id: 'retail',
    short: 'retail and trade',
    name: 'Retail and Trade',
    text: 'Hardware, Optical, Print and Signage, and Shops of Every Kind.',
    image: { src: '/images/ds-industry-other-industries-hero.webp', alt: 'Row of glass-fronted shops lit up in the evening' },
    help: [
      ['Hardware and Building Materials', 'Online catalogues, quote lists and the store management system at the counter.'],
      ['Optical Shops', 'Brand, website and Google visibility from opening day.'],
      ['Print and Signage', 'Online storefronts, with stock and supplier records in one system.'],
      ['Other Shops', 'Stock, purchases, suppliers and reorders for any counter.'],
    ],
  },
  {
    id: 'hospitality',
    short: 'hospitality',
    name: 'Hospitality, Food and Travel',
    text: 'Stays, Resorts, Cafés, Restaurants and Tour Operators.',
    image: { src: '/images/ds-industry-travel-stays-hero.webp', alt: 'Resort villa with loungers beside a pool at dusk' },
    help: [
      ['Stays and Serviced Apartments', 'Room pages, enquiries and Instagram that shows the place.'],
      ['Resorts', 'Video, social content and AI search visibility for every season.'],
      ['Cafés and Restaurants', 'Websites, Google profiles and monthly growth plans.'],
      ['Tours and Travel', 'Tour websites with itineraries, enquiries and booking tools.'],
    ],
  },
  {
    id: 'professional-services',
    short: 'professional services',
    name: 'Professional and Property Services',
    text: 'Construction, Architecture, Finance and Technical Service Companies.',
    image: { src: '/images/ds-gallery-hero.webp', alt: 'Glass-walled meeting room beside a green plant wall' },
    help: [
      ['Construction and Interiors', 'Project galleries, Google profiles and monthly search plans.'],
      ['Architecture and Design Studios', 'Story-led video and sites AI assistants describe correctly.'],
      ['Finance and Gold Loans', 'Rate boards, loan calculators and branch finders.'],
      ['Fire, Safety and Technical Services', 'AMC, quotation and invoice software, in India and the UAE.'],
    ],
  },
];

const sectorTabs = SECTORS.map(({ id, name }, index) =>
  `<button class="tab in-tab" type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}"><span class="in-tab-name">${name}</span><span class="in-tab-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></button>`).join('');

const sectorPanels = SECTORS.map(({ id, name, short, text, image, help }, index) =>
  `<div class="tab-panel in-panel" role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}"${index ? ' hidden' : ''}><figure class="in-photo"><img src="${image.src}" alt="${image.alt}" width="1920" height="640" loading="lazy" decoding="async"></figure><div class="in-copy"><h3 class="in-name">${name}</h3><p class="in-label">Who We Work With</p><p class="in-text">${text}</p><p class="in-label in-label-help">How We Help</p><ul class="in-solutions">${help.map(([title, detail]) => `<li><h4>${title}</h4><p>${detail}</p></li>`).join('')}</ul><div class="in-cta"><a class="in-btn" href="/industries/${id}" data-industry-panel="panel-${id}">Explore ${short}</a></div></div></div>`).join('');

const INDUSTRIES = `<section class="in-block" id="industries" aria-labelledby="industries-title"><div class="in-inner"><div class="in-head"><p class="in-eyebrow">Industries</p><h2 id="industries-title" class="in-title">How we help <span class="in-accent">each sector.</span></h2></div><div class="industry-browser in-browser"><div class="tabs in-tabs" role="tablist" aria-label="Industries" aria-orientation="vertical">${sectorTabs}</div><div class="industry-panels in-panels">${sectorPanels}</div></div></div></section>`;

const WORK_BAND = `<section class="wb-block" id="work" aria-labelledby="work-title"><img class="wb-bg" src="/images/ds-work-hero.webp" alt="" width="1920" height="640" loading="lazy" decoding="async"><div class="wb-inner"><p class="wb-eyebrow">Our work</p><h2 id="work-title" class="wb-title">Trusted by clinics, shops, studios and service companies in Kerala and abroad.</h2><p class="wb-text">From a 24-hour clinic in Thiruvananthapuram to a corporate stay near Technopark, see who we work with and what we built together.</p><a class="wb-btn" href="/work">See our work</a></div></section>`;

// Nexus, PharmaSense and Store Management System have large cards; other live products follow as tiles.
const MORE_PRODUCTS = [
  { path: 'products/laboratory-management', title: 'Laboratory Management System', text: 'Walk-ins, home collection, results and branded reports.', icon: 9 },
  { path: 'products/billing-software', title: 'Billing Software', text: 'Modern billing for every kind of business, with AI-powered analytics.', icon: 14 },
  { path: 'products/print-shop-management', title: 'Print Shop Management System', text: 'Orders, quotes, billing and stock for print and signage shops.', icon: 10 },
  { path: 'products/whatsapp-shop', title: 'WhatsApp Shop Management', text: 'Take orders, share your catalogue and update customers on WhatsApp.', icon: 13 },
  { path: 'products/whatsapp-automation', title: 'WhatsApp Integration and Work Automation', text: 'Routine messages and repeat tasks that run on their own.', icon: 3 },
].filter(({ path }) => isLive(path));

const PRODUCTS = `<section class="pr-block" id="products" aria-labelledby="products-title"><div class="pr-inner"><div class="pr-head"><p class="pr-eyebrow">Products</p><h2 id="products-title" class="pr-title">Software <span class="pr-accent">of our own.</span></h2></div><div class="pr-list"><article class="pr-card pr-nexus"><div class="pr-copy"><p class="pr-tag">For clinics and hospitals</p><h3 class="pr-name">Nexus</h3><p class="pr-text">Nexus clinic and hospital management by Docking Station: front desk, doctors, pharmacy, lab and home care in one place.</p><ul class="pr-chips"><li>Clinic Management</li></ul></div><div class="pr-side"><figure class="pr-photo"><img src="/images/hero-nexus-unique.webp" alt="Illustrative clinic reception environment" loading="lazy" decoding="async" width="1920" height="640"><span class="pr-orb" aria-hidden="true"><span class="png-icon" data-icon="7" style="background-position:20% 33.333333%"></span></span><figcaption class="pr-caption">Connected Clinic Operations</figcaption></figure><div class="pr-actions"><a class="pr-btn" href="/contact?interest=nexus#contact-form">Book a demo</a><a class="pr-more" href="/products/nexus"><span>Explore Nexus</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div></article><article class="pr-card pr-pharma"><div class="pr-copy"><p class="pr-tag">For pharmacies</p><h3 class="pr-name">PharmaSense</h3><p class="pr-text">Pharmacy management system for billing, stock and expiry, for one outlet or many.</p><ul class="pr-chips"><li>Pharmacy Billing</li></ul></div><div class="pr-side"><figure class="pr-photo"><img src="/images/hero-pharmasense-unique.webp" alt="Illustrative pharmacy billing environment" loading="lazy" decoding="async" width="1920" height="640"><span class="pr-orb" aria-hidden="true"><span class="png-icon" data-icon="8" style="background-position:40% 33.333333%"></span></span><figcaption class="pr-caption">A Clearer Day at the Pharmacy</figcaption></figure><div class="pr-actions"><a class="pr-btn" href="/contact?interest=pharmasense#contact-form">Book a demo</a><a class="pr-more" href="/products/pharmasense"><span>Explore PharmaSense</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div></article><article class="pr-card pr-pharma pr-store"><div class="pr-copy"><p class="pr-tag">For hardware and retail stores</p><h3 class="pr-name">Store Management System</h3><p class="pr-text">Stock, purchases, suppliers and reorders for shops and stores.</p><ul class="pr-chips"><li>Stock and Purchases</li></ul></div><div class="pr-side"><figure class="pr-photo"><img src="/images/store-management-counter.webp" alt="Hardware store counter with a barcode scanner, receipt printer and computer" loading="lazy" decoding="async" width="1200" height="800"><span class="pr-orb" aria-hidden="true"><span class="png-icon" data-icon="2" style="background-position:40% 0%"></span></span><figcaption class="pr-caption">A Clearer Day at the Counter</figcaption></figure><div class="pr-actions"><a class="pr-btn" href="/contact?interest=store-management#contact-form" aria-label="Book a demo: Store Management System">Book a demo</a><a class="pr-more" href="/products/store-management" aria-label="Explore Store Management System"><span>Explore Store Management</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div></article></div>${homeProductTiles(MORE_PRODUCTS)}<div class="pr-foot"><a class="pr-explore" href="/products"><span>Explore products</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></div></section>`;

const PROCESS = `<section class="hw-block" id="process" aria-labelledby="process-title"><div class="hw-inner"><div class="hw-head"><p class="hw-eyebrow">How we work</p><h2 id="process-title" class="hw-title">A clear process from first call <span class="hw-accent">to launch and beyond.</span></h2></div><ol class="hw-steps"><li class="hw-step hw-txt hw-s1"><span class="hw-num">Step 1</span><h3 class="hw-name">Discover</h3><p class="hw-text">We review your goals, customers and current setup.</p></li><li class="hw-step hw-img hw-s2"><img class="hw-bg" src="/images/hero-tech-bright.webp" alt="" loading="lazy" decoding="async"><span class="hw-num">Step 2</span><h3 class="hw-name">Design</h3><p class="hw-text">We plan the structure and design the key screens.</p></li><li class="hw-step hw-img hw-s3"><img class="hw-bg" src="/images/office-workspace.webp" alt="" loading="lazy" decoding="async"><span class="hw-num">Step 3</span><h3 class="hw-name">Build</h3><p class="hw-text">We develop, test and launch.</p></li><li class="hw-step hw-grad hw-s4"><span class="hw-num">Step 4</span><h3 class="hw-name">Support</h3><p class="hw-text">We update, fix and improve after launch.</p></li></ol></div></section>`;

const AUDIT = `<section class="au-block" id="audit" aria-labelledby="audit-title"><div class="au-inner"><div class="au-main"><div class="au-intro"><p class="au-eyebrow">Free Digital Audit</p><h2 id="audit-title" class="au-title">Can customers find <span class="au-accent">your business online?</span></h2><p class="au-lead">Your first audit report within one working hour. No cost, no obligation.</p></div><form class="form-card enquiry-form" data-kind="audit"><h3><span class="au-form-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></span>Request Your Free Digital Audit</h3><div class="au-fields"><div class="field au-field"><label for="audit-business">Business name</label><div class="audit-input-wrap au-input"><span class="audit-field-icon" aria-hidden="true"><span class="png-icon" data-icon="15"></span></span><input id="audit-business" name="business" type="text" maxlength="180" autocomplete="organization" required pattern=".*\\S.*"></div></div><div class="field au-field"><label for="audit-site">Website or Google listing</label><div class="audit-input-wrap au-input"><span class="audit-field-icon" aria-hidden="true"><span class="png-icon" data-icon="18"></span></span><input id="audit-site" name="site" type="text" maxlength="500" inputmode="url" placeholder="Website or Maps link"></div></div><div class="field au-field"><label for="audit-reach">Phone or email for your report</label><div class="audit-input-wrap au-input"><span class="audit-field-icon" aria-hidden="true"><span class="png-icon" data-icon="13"></span></span><input id="audit-reach" name="reach" type="text" maxlength="180" required></div></div><button class="btn btn-primary ds-gloss unified-button au-btn" type="submit"><span class="inner">Prepare audit request</span></button></div><p class="form-status" role="status"></p><p class="note">Opens a draft in your email app. Review and send it to complete your request. Prefer to talk? Call <a href="tel:+919496468961">+91 94964 68961</a>.</p></form></div><div class="au-side"><article class="report au-report" aria-labelledby="au-report-title"><div class="report-head au-rhead"><h3 id="au-report-title" class="au-rtitle">Example Report</h3><span class="audit-score-summary au-overall"><span class="audit-score-caption">Overall score </span><span class="audit-score-ring au-ring"><span class="audit-score-value"><strong>59</strong><small>/100</small></span></span></span></div><ul class="audit-metrics au-metrics"><li class="score au-metric"><span class="audit-metric-icon au-micon" aria-hidden="true"><span class="png-icon" data-icon="9"></span></span><span class="au-mlabel">Search Visibility</span><b class="au-mval">62</b><div class="score-track au-track" role="presentation"><i style="width:62%"></i></div></li><li class="score au-metric"><span class="audit-metric-icon au-micon" aria-hidden="true"><span class="png-icon" data-icon="6"></span></span><span class="au-mlabel">Business Listings</span><b class="au-mval">48</b><div class="score-track au-track" role="presentation"><i style="width:48%"></i></div></li><li class="score au-metric"><span class="audit-metric-icon au-micon" aria-hidden="true"><span class="png-icon" data-icon="0"></span></span><span class="au-mlabel">Website on Mobile</span><b class="au-mval">71</b><div class="score-track au-track" role="presentation"><i style="width:71%"></i></div></li><li class="score au-metric"><span class="audit-metric-icon au-micon" aria-hidden="true"><span class="png-icon" data-icon="23"></span></span><span class="au-mlabel">Page Speed</span><b class="au-mval">55</b><div class="score-track au-track" role="presentation"><i style="width:55%"></i></div></li></ul></article><div class="checks au-checks"><fieldset><legend>Check these three things today.</legend><label><input type="checkbox"><span>Search your business name and area on Google.</span></label><label><input type="checkbox"><span>Check your phone number and opening hours are right.</span></label><label><input type="checkbox"><span>Open your website on a phone. Does it load and read well?</span></label></fieldset><p class="check-status" aria-live="polite"></p></div></div></div></section>`;

const FAQ = faqBlock([
  { question: 'What does Docking Station Technologies do?', answer: 'Docking Station Technologies helps businesses grow online and run better inside. We build websites, mobile apps and business software, make videos and social content, and improve how businesses appear on Google and in AI answers. We also make our own products, including Nexus for clinics and PharmaSense for pharmacies.' },
  { question: 'Which countries does Docking Station work in?', answer: 'Docking Station Technologies works with clients in India, the UAE, the USA, Ireland and across Europe. Our team is based in Technopark, Thiruvananthapuram, and works with overseas clients over video calls, shared progress updates and messaging, so distance doesn’t slow a project down.' },
  { question: 'How is Docking Station different from a web design agency?', answer: 'A web agency builds a website and steps away. Docking Station Technologies starts by finding where a business loses customers or time, then fixes it with whatever fits: a website, software, videos, WhatsApp or search work. The same team stays on to look after it and improve it.' },
  {
    question: 'Does Docking Station build its own software products?',
    answer: ALL_PRODUCTS_LIVE
      ? 'Yes. Docking Station Technologies builds and runs eight products of its own, including Nexus clinic and hospital management, PharmaSense pharmacy management, a laboratory management system, a store management system and billing software with AI-powered analytics. Several of them run real businesses every day.'
      : 'Yes. Docking Station Technologies builds and runs software products of its own, including Nexus clinic and hospital management by Docking Station, PharmaSense pharmacy management and a store management system. Nexus has run a multi-specialty clinic in Thiruvananthapuram every day since December 2026.',
  },
  { question: 'How do we start working with Docking Station?', answer: `Most businesses start with the free Digital Audit, which shows how customers find you online, with a first report within one working hour. You can also call${WHATSAPP_NUMBER ? ', message us on WhatsApp' : ''} or fill in the contact form, and we’ll set up a short conversation about what you need.` },
]);

export const HOME_BODY = [HERO, WHY, SERVICES, INDUSTRIES, WORK_BAND, PRODUCTS, PROCESS, AUDIT, FAQ].join('');
