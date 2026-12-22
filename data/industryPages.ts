// Industry pages (content plan, version 2, phase 5).
import type { PageData } from './pages';
import { PRODUCT_PAGES } from './productPages';
import { SERVICE_PAGES } from './servicePages';
import { faqBlock, featureGrid, heroBlock, relevantExperience } from '@/lib/blocks';

/** Link from a tile to the service or product behind it. It appears once that page is no longer a draft. */
function linkTo(path: string) {
  const page = SERVICE_PAGES[path] ?? PRODUCT_PAGES[path];
  return page.draft ? undefined : { href: `/${path}`, label: page.title };
}

export const INDUSTRY_PAGES: Record<string, PageData> = {
  'industries/healthcare-new': {
    title: 'Healthcare',
    metaTitle: 'Healthcare Websites and Clinic Software | Docking Station',
    description: 'Websites, booking, search visibility and software for hospitals, clinics, dental, skin and Ayurveda centres, veterinary care, labs and pharmacies.',
    group: 'industries',
    draft: 'a legal check of this page. It will replace the current Healthcare page once approved',
    body: [
      heroBlock({
        image: { src: '/images/ds-industry-healthcare-hero.webp', alt: 'Clinic reception desk with a waiting area and potted plants' },
        title: 'Digital systems for every kind of healthcare.',
        lead: 'Patients now search, compare and ask AI assistants before they choose where to go. We help them find you, book easily and come back, and give your team software that keeps up with a busy day.',
      }),
      featureGrid({
        id: 'who-we-work-with',
        eyebrow: 'Who we work with',
        title: 'Built for every',
        accent: 'kind of practice.',
        items: [
          { title: 'Hospitals', text: 'Departments, doctors and timings kept right across Google, maps and AI answers, plus booking, WhatsApp and Nexus.', icon: 15, link: linkTo('products/nexus') },
          { title: 'Clinics and polyclinics', text: 'Nexus for the whole clinic, a website that books, and monthly search work.', icon: 7, link: linkTo('products/nexus') },
          { title: 'Dental clinics', text: 'Treatment pages, before-and-after content and online appointments.', icon: 5, link: linkTo('services/search-ai-visibility') },
          { title: 'Skin and dermatology', text: 'Rank for the treatments people search for, with video that builds trust.', icon: 13, link: linkTo('services/brand-video-content') },
          { title: 'Ayurveda and wellness', text: 'Year-round marketing, including the off-season, for centres and resorts.', icon: 21, link: linkTo('services/search-ai-visibility') },
          { title: 'Veterinary care', text: 'The right Google category, 24-hour visibility and reminders for pet owners.', icon: 20, link: linkTo('services/customer-engagement') },
          { title: 'Laboratories', text: 'Our laboratory management system, and reports on WhatsApp.', icon: 9, link: linkTo('products/laboratory-management') },
          { title: 'Pharmacies', text: 'PharmaSense for billing and stock, and local search for “pharmacy near me”.', icon: 8, link: linkTo('products/pharmasense') },
          { title: 'Home care', text: 'Visit scheduling, on-the-spot billing and patient updates.', icon: 17, link: linkTo('products/nexus') },
        ],
      }),
      relevantExperience({
        image: { src: '/images/industry-healthcare-desk.webp', alt: 'Tablet showing a clinic schedule beside a stethoscope', width: 853, height: 640 },
        title: 'From a business need',
        accent: 'to a working solution.',
        text: 'We run our own clinic, pharmacy and lab software in a multi-specialty clinic in Thiruvananthapuram every day, and handle its website and marketing too.',
        button: { label: 'Read the case study', href: '/work/doctorverse' },
      }),
      faqBlock([
        { question: 'Does Docking Station work with hospitals or only small clinics?', answer: 'Both. Docking Station Technologies works with multi-department hospitals, polyclinics and single-doctor clinics. Hospitals usually need department pages, doctor listings, AI search visibility and records software; smaller clinics often start with Google visibility, a booking website and Nexus.' },
        { question: 'Can Docking Station help dental, skin and Ayurveda clinics get more patients?', answer: 'Yes. Docking Station Technologies builds treatment-focused pages, before-and-after content and short videos that answer what patients search for, then works on Google, maps and AI answers so the clinic appears for those treatments nearby. Ayurveda centres also get off-season marketing plans.' },
        { question: 'Does Docking Station work with veterinary hospitals?', answer: 'Yes. Pet owners search urgently, so the right Google category, opening hours and reviews matter a lot. Docking Station Technologies fixes listings, builds a clear website with services and timings, and sets up WhatsApp reminders for vaccinations and check-ups.' },
        { question: 'How does Docking Station handle patient data?', answer: 'Patient data stays with the healthcare provider. In Nexus each clinic has its own database, and staff see only what their role needs. Docking Station Technologies uses patient details only to run the systems the clinic asked for.' },
        { question: 'Can patients book appointments from Google and WhatsApp?', answer: 'Yes. Docking Station Technologies connects booking links on your Google profile, website and WhatsApp to the same appointment calendar, so patients pick a free slot themselves and your front desk sees it straight away. A short confirmation call or WhatsApp message from the clinic then completes the booking.' },
      ]),
    ].join(''),
  },
  'industries/retail': {
    title: 'Retail and trade',
    metaTitle: 'Websites and Billing Software for Shops | Docking Station',
    description: 'Online catalogues, Google visibility, billing and store software for hardware, optical, print and signage shops, built by Docking Station in Kerala.',
    group: 'industries',
    body: [
      heroBlock({
        image: { src: '/images/ds-industry-other-industries-hero.webp', alt: 'Row of glass-fronted shops lit up in the evening' },
        title: 'Get more customers through the door, and know what to stock when they arrive.',
        lead: 'Shoppers check online before they visit. We put your range online, make it easy to ask for a quote, and give your counter billing and store software that tells you what to reorder.',
      }),
      featureGrid({
        id: 'who-we-work-with',
        eyebrow: 'Who we work with',
        title: 'Built for shops',
        accent: 'of every kind.',
        items: [
          { title: 'Hardware and building materials', text: 'Online catalogues, quote lists and the store management system at the counter.', icon: 15, link: linkTo('products/store-management') },
          { title: 'Optical shops', text: 'Brand, website and Google visibility from opening day.', icon: 9, link: linkTo('services/search-ai-visibility') },
          { title: 'Print and signage', text: 'Online storefronts and the print shop management system.', icon: 10, link: linkTo('products/print-shop-management') },
          { title: 'Other shops', text: 'Billing software, WhatsApp shop management and stock for any counter.', icon: 2, link: linkTo('products/billing-software') },
        ],
      }),
      faqBlock([
        { question: 'Can Docking Station put our product range online?', answer: 'Yes. Docking Station Technologies builds online catalogues for shops with hundreds or thousands of items, organised by category and brand, in English and Malayalam if needed. Customers can browse, build a quote list and send it on WhatsApp before they visit.' },
        { question: 'Does Docking Station have software for hardware stores?', answer: 'Yes. Our store management system and billing software were first built for hardware and building-material stores. They handle large ranges, bulk orders and quotations, and show the owner what sells, what to reorder and which customers to follow up.' },
        { question: 'Can Docking Station help a new shop before it opens?', answer: 'Yes. For new shops Docking Station Technologies designs the logo and brand kit, sets up the Google Business Profile, builds the website and plans the first posts, so customers can find the shop from the day the shutters open.' },
      ]),
    ].join(''),
  },
  'industries/hospitality': {
    title: 'Hospitality, food and travel',
    metaTitle: 'Hotel and Travel Websites with Booking | Docking Station',
    description: 'Hospitality websites, reservation journeys and guest enquiries that take visitors from browsing rooms and locations to booking direct with your property.',
    group: 'industries',
    body: [
      heroBlock({
        image: { src: '/images/ds-industry-travel-stays-hero.webp', alt: 'Resort villa with loungers beside a pool at dusk' },
        title: 'Fill rooms and tables with direct bookings.',
        lead: 'Guests compare online and book wherever it’s easiest. We help them find you directly, see what makes you special, and book or ask on WhatsApp in a tap.',
      }),
      featureGrid({
        id: 'who-we-work-with',
        eyebrow: 'Who we work with',
        title: 'Built for stays, tables',
        accent: 'and tours.',
        items: [
          { title: 'Stays and serviced apartments', text: 'Room pages, enquiries and Instagram that shows the place.', icon: 21, link: linkTo('services/booking-ecommerce') },
          { title: 'Resorts', text: 'Video, social content and AI search visibility for every season.', icon: 13, link: linkTo('services/brand-video-content') },
          { title: 'Cafés and restaurants', text: 'Websites, Google profiles and monthly growth plans.', icon: 9, link: linkTo('services/search-ai-visibility') },
          { title: 'Tours and travel', text: 'Tour websites with itineraries, enquiries and booking tools.', icon: 17, link: linkTo('services/websites-portals') },
        ],
      }),
      featureGrid({
        id: 'how-we-help',
        eyebrow: 'How we help',
        title: 'Solutions shaped around',
        accent: 'your sector.',
        grey: true,
        items: [
          { title: 'Booking-ready websites', text: 'Present rooms, locations and the information guests need before booking.', icon: 23 },
          { title: 'Reservation journeys', text: 'Connect stay and service information to a clear reservation path.', icon: 21 },
          { title: 'Guest enquiries', text: 'Make it easy to ask about availability and specific requirements.', icon: 22 },
          { title: 'Direct booking visibility', text: 'Improve search and map visibility so guests find your property directly instead of relying only on aggregators.', icon: 6 },
          { title: 'Guest follow-ups & updates', text: 'Send clear booking confirmations, check-in details and post-stay follow-ups automatically.', icon: 13 },
        ],
      }),
      relevantExperience({
        image: { src: '/images/industry-hospitality-desk.webp', alt: 'Hotel reception desk with a brass bell and booking tablet beside a Kerala backwater resort', width: 853, height: 640 },
        title: 'From a business need',
        accent: 'to a working solution.',
        text: 'Explore the scope of our work and the services that came together for the project.',
        button: { label: 'Read the case study', href: '/work/klp-residency' },
      }),
      faqBlock([
        { question: 'How can a hotel or homestay get more direct bookings?', answer: 'Make booking direct easier than booking elsewhere. Docking Station Technologies builds clear room pages with photos and prices, adds WhatsApp enquiries, keeps your Google profile and reviews strong, and works on AI search so guests asking for stays nearby are pointed to you.' },
        { question: 'Does Docking Station make content for resorts in the off-season?', answer: 'Yes. Docking Station Technologies plans content around your seasons, including the quiet months, with videos, offers and stories aimed at the guests most likely to travel then, so bookings don’t drop to nothing between peaks.' },
        { question: 'Can Docking Station build websites for tour operators?', answer: 'Yes. Docking Station Technologies builds tour websites with day-by-day itineraries, galleries, enquiry and booking forms, and an admin panel to add new tours. One of our tour clients has run on its site in production since November 2026.' },
      ]),
    ].join(''),
  },
  'industries/professional-services': {
    title: 'Professional and property services',
    metaTitle: 'Websites for Builders and Architects | Docking Station',
    description: 'Portfolio websites, search visibility and service software for builders, architects, finance and fire safety companies in India and the UAE.',
    group: 'industries',
    body: [
      heroBlock({
        image: { src: '/images/ds-gallery-hero.webp', alt: 'Glass-walled meeting room beside a green plant wall' },
        title: 'Look as good online as your work does in person.',
        lead: 'Your best work is often your best salesperson. We show it well, help the right clients find you, and build the software that keeps your service running on time.',
      }),
      featureGrid({
        id: 'who-we-work-with',
        eyebrow: 'Who we work with',
        title: 'Built around',
        accent: 'your profession.',
        items: [
          { title: 'Construction and interiors', text: 'Project galleries, Google profiles and monthly search plans.', icon: 15, link: linkTo('services/websites-portals') },
          { title: 'Architecture and design studios', text: 'Story-led video and sites AI assistants describe correctly.', icon: 10, link: linkTo('services/brand-video-content') },
          { title: 'Finance and gold loans', text: 'Rate boards, loan calculators and branch finders.', icon: 1, link: linkTo('services/websites-portals') },
          { title: 'Fire, safety and technical services', text: 'AMC, quotation and invoice software, in India and the UAE.', icon: 16, link: linkTo('services/business-software') },
        ],
      }),
      faqBlock([
        { question: 'Can Docking Station build a portfolio website for our projects?', answer: 'Yes. Docking Station Technologies builds project portfolio sites for builders, interior designers and architects, with galleries, project details and enquiry forms, and structures them so Google and AI assistants describe your firm and specialities correctly.' },
        { question: 'Does Docking Station build service software for companies in the UAE?', answer: 'Yes. Docking Station Technologies builds service software for companies in the UAE, including AMC scheduling, quotations and automatic invoicing for a fire and safety company in Dubai. We work over video calls and shared updates, with the same team throughout.' },
        { question: 'Can Docking Station build gold rate boards and loan calculators?', answer: 'Yes. Docking Station Technologies builds finance websites with a daily gold rate, a gold loan calculator, a branch finder and clear explanations of the process, so customers can plan before visiting a branch. We have built exactly this for a gold loan company in Kerala, with the rate updated by the team each day.' },
      ]),
    ].join(''),
  },
};

export const INDUSTRIES_HUB: PageData = {
  title: 'Industries',
  metaTitle: 'Industries We Build Software For | Docking Station',
  description: 'Websites, booking and business software for healthcare, retail and trade, hospitality and travel, and professional services, by Docking Station in Kerala.',
  group: 'industries',
  body: [
    heroBlock({
      image: { src: '/images/ds-industries-hero.webp', alt: 'Reception desk beside a glass-fronted pharmacy with stocked shelves' },
      title: 'Different sectors. Practical digital solutions.',
      lead: 'A clinic, a hardware shop and an architecture studio lose customers in different ways. We start from how your sector works, then build what fits.',
    }),
    featureGrid({
      id: 'sectors',
      eyebrow: 'Sector experience',
      title: 'How we help',
      accent: 'each sector.',
      items: [
        { title: 'Healthcare', text: 'Hospitals, clinics, dental, skin care, Ayurveda, veterinary, labs and pharmacies.', icon: 7, link: { href: '/industries/healthcare', label: 'Explore', name: 'Explore Healthcare' } },
        { title: 'Retail and trade', text: 'Hardware, optical, print and signage, and shops of every kind.', icon: 2, link: { href: '/industries/retail', label: 'Explore', name: 'Explore Retail and trade' } },
        { title: 'Hospitality, food and travel', text: 'Stays, resorts, cafés, restaurants and tour operators.', icon: 21, link: { href: '/industries/hospitality', label: 'Explore', name: 'Explore Hospitality, food and travel' } },
        { title: 'Professional and property services', text: 'Construction, architecture, finance and technical service companies.', icon: 15, link: { href: '/industries/professional-services', label: 'Explore', name: 'Explore Professional and property services' } },
      ],
    }),
    faqBlock([
      { question: 'Which industries does Docking Station work with?', answer: 'Docking Station Technologies works mainly with healthcare (hospitals, clinics, labs and pharmacies), retail and trade, hospitality, food and travel, and professional services such as construction, architecture, finance and fire and safety. We also take on other sectors when the problem is one we know how to solve.' },
      { question: 'Does Docking Station only work with healthcare businesses?', answer: 'No. Healthcare is our deepest area because we build and run our own clinic, pharmacy and lab software, but Docking Station Technologies also works with hardware and optical shops, print studios, cafés, stays, tour operators, architects, builders and service companies in India and abroad.' },
      { question: 'Can Docking Station help a business in a sector not listed here?', answer: 'Usually, yes. The problems are often the same: customers can’t find you, enquiries get lost, or the team does too much by hand. Docking Station Technologies starts with a free Digital Audit or a short call, then tells you honestly whether we are the right fit.' },
    ]),
  ].join(''),
};
