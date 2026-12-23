// Our work (content plan, version 2, phase 6): the only place on the site that names clients.
//
// A case study with a `draft` note is held until that client agrees in writing. To publish it:
// 1. remove its `draft` line, 2. add its address to LINKED_CASE_STUDIES in lib/blocks.ts,
// 3. point its old address in vercel.json back to the case study.
import type { PageData } from './pages';
import { caseStudy, faqBlock, heroBlock, workCards } from '@/lib/blocks';

interface CaseStudy {
  name: string;
  /** Sector filter on the Our work page. */
  filter: { value: string; label: string };
  tag: string;
  text: string;
  delivered: string[];
  photo: { src: string; alt: string; width: number; height: number };
}

const CLIENTS: Record<string, CaseStudy> = {
  'work/doctorverse': {
    name: 'DoctorVerse Health',
    filter: { value: 'healthcare', label: 'Healthcare' },
    tag: 'Healthcare, Kazhakkoottam',
    text: 'A new website, monthly search and social media work, and Nexus running the clinic every day.',
    delivered: ['Website', 'Search and social media', 'Nexus clinic management'],
    photo: { src: '/images/media-1e8092980e19d0.webp', alt: 'DoctorVerse Health clinic, laboratory and pharmacy storefront in Kerala', width: 1338, height: 1176 },
  },
  'work/klp-residency': {
    name: 'KLP Residency',
    filter: { value: 'stays', label: 'Stays' },
    tag: 'Stays, Thiruvananthapuram',
    text: 'Separate pages for corporate apartments and a homestay, so guests pick the right stay before they enquire.',
    delivered: ['Website'],
    photo: { src: '/images/client-klp-residency.webp', alt: 'Street view of KLP Residency and its gated entrance', width: 1920, height: 1440 },
  },
  'work/medayil': {
    name: 'Medayil Motor Driving School',
    filter: { value: 'driver-training', label: 'Driver training' },
    tag: 'Driver training, Pettah',
    text: 'A bilingual site to compare courses, reserve seats and explore licence steps.',
    delivered: ['Website', 'Promotional content'],
    photo: { src: '/images/media-5baa93a4b76ede.webp', alt: 'Medayil driving school training cars parked in a row', width: 1280, height: 852 },
  },
  'work/klp-finance': {
    name: 'KLP Finance',
    filter: { value: 'finance', label: 'Finance' },
    tag: 'Gold loans, Kerala',
    text: 'A website for KLP Finance with a daily gold rate, a calculator for loan estimates and a branch directory.',
    delivered: ['Website'],
    photo: { src: '/images/client-klp-finance.webp', alt: 'Reception counter at KLP Finance', width: 1920, height: 997 },
  },
  'work/city-hardwares': {
    name: 'City Hardwares',
    filter: { value: 'retail', label: 'Retail' },
    tag: 'Hardware retail, Varkala',
    text: 'A bilingual catalogue to browse hardware and request quotes before visiting the showroom.',
    delivered: ['Website'],
    photo: { src: '/images/client-city-hardware.webp', alt: 'City Hardwares showroom with sinks, taps and bathroom fixtures on display', width: 1360, height: 1020 },
  },
  'work/drona': {
    name: 'DRONA Print & Sign Technologies',
    filter: { value: 'print', label: 'Print and signage' },
    tag: 'Print and signage, Attingal',
    text: 'An online storefront with options, online payment and quote requests, plus billing with stock.',
    delivered: ['Online storefront', 'Billing and stock'],
    photo: { src: '/images/client-drona.webp', alt: 'Printed business card designs by DRONA laid out on a wooden surface', width: 1200, height: 675 },
  },
};

export const WORK_PAGES: Record<string, PageData> = {
  'work/doctorverse': {
    title: 'DoctorVerse Health',
    metaTitle: 'DoctorVerse Health Case Study | Docking Station',
    description: 'One partner for DoctorVerse Health’s website, search and social media, and Nexus, the system that runs the clinic, pharmacy, laboratory and home care.',
    group: 'work',
    body: [
      heroBlock({
        image: { src: '/images/ds-work-doctorverse-hero.webp', alt: 'Modern clinic building with a lit reception at dusk' },
        title: 'DoctorVerse Health: one partner for the website, marketing and the clinic’s whole system.',
        lead: 'Healthcare · Kazhakkoottam, Thiruvananthapuram · Client since October 2026',
      }),
      caseStudy(CLIENTS['work/doctorverse'], {
        lead: 'How one partner brought the clinic’s website, marketing and clinic software together.',
        steps: [
          { title: 'The need', text: 'A multi-specialty clinic with a 24-hour pharmacy, a laboratory and home care wanted one partner to handle how patients find it online and how its team works every day.' },
          { title: 'What we built', text: 'A new website and Google profiles for the clinic and the pharmacy, monthly search, AI visibility and social media work, and Nexus, our clinic and hospital management system, running OP, pharmacy, laboratory and home care since December 2026. Patients get WhatsApp and email updates from the clinic’s own numbers.' },
          { title: 'What changed', text: 'The team works from one system instead of several, the directors see daily figures as they happen, and patients can book and hear back without calling.' },
        ],
      }),
      faqBlock([
        { question: 'What did Docking Station build for DoctorVerse Health?', answer: 'Docking Station Technologies built DoctorVerse Health’s website, runs its search, AI visibility and social media work, and set up Nexus, our clinic and hospital management system, which runs the clinic’s OP, pharmacy, laboratory and home care in one place since December 2026.' },
        { question: 'Which clinic software does DoctorVerse Health use?', answer: 'DoctorVerse Health uses Nexus, the clinic and hospital management system built by Docking Station Technologies. Nurses, doctors, pharmacists, lab staff and directors all work in it daily, with patient messages sent from the clinic’s own WhatsApp and email.' },
        { question: 'How do DoctorVerse Health patients get updates from the clinic?', answer: 'DoctorVerse Health patients get updates by WhatsApp and email, sent from the clinic’s own numbers. Docking Station Technologies set this up with Nexus, the clinic and hospital management system the clinic runs on, so patients can book and hear back without having to call the front desk.' },
      ]),
    ].join(''),
  },
  'work/klp-residency': {
    title: 'KLP Residency',
    metaTitle: 'KLP Residency Website Case Study | Docking Station',
    description: 'See how Docking Station built a website for KLP Residency’s corporate accommodation near Technopark to help prospective guests explore the property.',
    group: 'work',
    body: [
      heroBlock({
        image: { src: '/images/ds-work-klp-hero.webp', alt: 'Hotel room with a bed, desk and city view at dusk' },
        title: 'KLP Residency: a website that helps guests pick the right stay.',
        lead: 'Stays · Thiruvananthapuram',
      }),
      caseStudy(CLIENTS['work/klp-residency'], {
        lead: 'How the website was shaped around the guest journey.',
        steps: [
          { title: 'The need', text: 'KLP Residency offers corporate apartments near Technopark and a homestay for families and groups. It needed a website that made it easy for guests to find the right property and enquire about their stay.' },
          { title: 'Our scope', text: 'Docking Station Technologies built a website with separate pages for the corporate apartments and the homestay. It covers rooms, facilities, and nearby places, with enquiry options by form, phone, or WhatsApp.' },
          { title: 'The customer journey', text: 'Guests can choose the type of stay they need, check the facilities and location, then contact KLP Residency to discuss dates and requirements.' },
        ],
      }),
      faqBlock([
        { question: 'What does the KLP Residency website do?', answer: 'The KLP Residency website, built by Docking Station Technologies, presents corporate apartments near Technopark and a homestay for families and groups on separate pages, with rooms, facilities and nearby places, so guests choose the right stay before they enquire.' },
        { question: 'How do guests enquire about a stay at KLP Residency?', answer: 'Guests choose the type of stay, check facilities and location, then contact KLP Residency by form, phone or WhatsApp to discuss dates and requirements. Docking Station Technologies built the site so each step takes a tap or two on a phone.' },
        { question: 'What kinds of stay does KLP Residency offer?', answer: 'KLP Residency offers corporate apartments near Technopark and a homestay for families and groups in Thiruvananthapuram. Docking Station Technologies gave each one its own page on the website, covering rooms, facilities and nearby places, so guests can compare the two and see which suits their trip.' },
      ]),
    ].join(''),
  },
  'work/medayil': {
    title: 'Medayil Motor Driving School',
    metaTitle: 'Medayil Driving School Case Study | Docking Station',
    description: 'See how an English and Malayalam website with course comparisons and online seat reservations helps Medayil driving school reach new learners.',
    group: 'work',
    body: [
      heroBlock({
        image: { src: '/images/ds-work-medayil-hero.webp', alt: 'White car on a driving practice track marked with traffic cones' },
        title: 'Medayil Motor Driving School',
        lead: 'Driver training · Pettah, Thiruvananthapuram',
      }),
      caseStudy(CLIENTS['work/medayil'], {
        lead: 'How the website helps learners choose a driving course and take the first step towards enrolment.',
        steps: [
          { title: 'The need', text: 'Medayil needed a website where new learners could compare driving courses, see what the fees include, and understand the licence process before contacting the school.' },
          { title: 'Our scope', text: 'Docking Station Technologies built an English and Malayalam website with course comparisons, online seat reservations, and a step-by-step RTO licence guide. Learners can see what each course includes and share their preferences when they reserve a seat.' },
          { title: 'A clearer starting point', text: 'Learners can choose a course and reserve a seat online, then visit the Pettah office to pay and complete their enrolment. The Medayil team receives their course and scheduling preferences before they arrive.' },
        ],
      }),
      faqBlock([
        { question: 'What does the Medayil Motor Driving School website do?', answer: 'The Medayil website, built by Docking Station Technologies in English and Malayalam, lets learners compare driving courses, see what fees include, follow a step-by-step RTO licence guide and reserve a seat online before visiting the Pettah office.' },
        { question: 'How do learners reserve a seat at Medayil?', answer: 'Learners choose a course on the website and reserve a seat with their schedule preferences. They then visit the Pettah office to pay and complete enrolment, and the Medayil team already has their details when they arrive.' },
        { question: 'Is the Medayil Motor Driving School website available in Malayalam?', answer: 'Yes. Docking Station Technologies built the Medayil Motor Driving School website in both English and Malayalam, so learners can read about the courses, what the fees include and the RTO licence steps in the language they prefer before they reserve a seat or visit the Pettah office.' },
      ]),
    ].join(''),
  },
  'work/klp-finance': {
    title: 'KLP Finance',
    metaTitle: 'KLP Finance Gold Loan Website | Docking Station',
    description: 'KLP Finance gold loan website by Docking Station: a daily gold rate, a loan calculator and a branch directory so customers can plan before they visit.',
    group: 'work',
    draft: 'KLP Finance’s written OK to be named',
    body: [
      heroBlock({
        image: { src: '/images/client-klp-finance.webp', alt: 'Reception counter at KLP Finance' },
        title: 'KLP Finance',
        lead: 'Gold loans · Kerala',
      }),
      caseStudy(CLIENTS['work/klp-finance'], {
        steps: [
          { title: 'The need', text: 'KLP Finance wanted customers to understand how gold loans work, get an idea of what they could borrow, and find a nearby branch before visiting.' },
          { title: 'Our scope', text: 'Docking Station Technologies built a website with a daily gold rate, a gold loan calculator, and a branch directory. The site also explains the valuation process and documents customers need to bring.' },
          { title: 'A connected approach', text: 'Customers can check the gold rate, estimate a loan amount, and choose a branch online. The branch team confirms the final loan amount after valuing the gold in person.' },
        ],
      }),
      faqBlock([
        { question: 'What does the KLP Finance website offer customers?', answer: 'The KLP Finance website, built by Docking Station Technologies, shows the day’s gold rate, estimates a gold loan with a calculator, lists the branches and explains the valuation process and documents to bring, so customers can plan before visiting.' },
        { question: 'How does the KLP Finance gold loan calculator work?', answer: 'Customers enter the weight and purity of their gold, and the calculator uses the day’s rate to show an estimated loan amount. The branch confirms the final amount after valuing the gold in person, as the website explains.' },
      ]),
    ].join(''),
  },
  'work/city-hardwares': {
    title: 'City Hardwares',
    metaTitle: 'City Hardwares Case Study | Docking Station',
    description: 'How Docking Station gave City Hardwares in Varkala an English and Malayalam website with a searchable catalogue, quote list and WhatsApp enquiries.',
    group: 'work',
    draft: 'the site going live, and City Hardwares’ written OK to be named',
    body: [
      heroBlock({
        image: { src: '/images/ds-work-city-hardware-hero.webp', alt: 'Open hardware store with paint, pipes, tools and cement bags' },
        title: 'City Hardwares',
        lead: 'Hardware retail · Varkala',
      }),
      caseStudy(CLIENTS['work/city-hardwares'], {
        lead: 'How the website helps customers choose before they visit the showroom.',
        steps: [
          { title: 'The need', text: 'City Hardwares needed a website where customers could browse its range before visiting the Varkala showroom and request a quote for individual products or a full materials list.' },
          { title: 'Our scope', text: 'Docking Station Technologies built a website in English and Malayalam with a searchable product catalogue. Customers can browse by category or brand, add products to a quote list, or send their own materials list by email or WhatsApp.' },
          { title: 'A connected approach', text: 'Customers can browse online and share what they need before visiting the showroom. The store team uses those details to follow up with a quote and confirm delivery options for bulk orders.' },
        ],
      }),
      faqBlock([
        { question: 'What did Docking Station build for City Hardwares in Varkala?', answer: 'Docking Station Technologies built City Hardwares an English and Malayalam website with a searchable catalogue, so customers browse by category or brand, build a quote list or send their own materials list on WhatsApp before visiting the Varkala showroom.' },
        { question: 'Can City Hardwares customers get a quote online?', answer: 'Yes. Customers add products to a quote list or send their full materials list by email or WhatsApp. The City Hardwares team replies with prices and confirms delivery options for bulk orders, so customers know the cost before they travel to the Varkala showroom.' },
      ]),
    ].join(''),
  },
  'work/drona': {
    title: 'DRONA Print & Sign Technologies',
    metaTitle: 'DRONA Print & Sign Case Study | Docking Station',
    description: 'How Docking Station built DRONA in Attingal an online storefront for printing, signage and wedding cards, with online payment, quotes and billing.',
    group: 'work',
    draft: 'the site going live, and DRONA’s written OK to be named',
    body: [
      heroBlock({
        image: { src: '/images/ds-work-drona-hero.webp', alt: 'Print studio with a large-format printer, brochures and a colour swatch fan' },
        title: 'DRONA Print & Sign Technologies',
        lead: 'Print and signage · Attingal',
      }),
      caseStudy(CLIENTS['work/drona'], {
        lead: 'How the catalogue and quote flow were shaped around custom print orders.',
        steps: [
          { title: 'The need', text: 'DRONA Print & Sign Technologies in Attingal wanted customers to browse over 100 printing, signage, and wedding card products online and request custom quotes easily.' },
          { title: 'Our scope', text: 'An online storefront for hundreds of printing, signage and wedding card products in clear categories, with product options, online payment for fixed-price items, quote requests for custom work and WhatsApp follow-up, plus billing with stock that reduces against the product master.' },
          { title: 'A connected approach', text: 'Customers can pick their options and send a ready-to-quote message on WhatsApp, so the DRONA team can focus straight on design, materials, and pricing.' },
        ],
      }),
      faqBlock([
        { question: 'What did Docking Station build for DRONA in Attingal?', answer: 'Docking Station Technologies built DRONA Print & Sign Technologies an online storefront for its printing, signage and wedding card products, with options, online payment and quote requests, plus billing with stock that updates against the product master.' },
        { question: 'How do DRONA customers order custom prints?', answer: 'Customers choose a product and its options online. Fixed-price items are paid for on the site, and custom jobs go as a ready-to-quote request. Names, dates and photos are then collected on WhatsApp so the DRONA team can start designing.' },
      ]),
    ].join(''),
  },
};

export const WORK_HUB: PageData = {
  title: 'Our work',
  metaTitle: 'Our Work and Clients | Docking Station Technologies',
  description: 'See who Docking Station works with and what we built together: websites, clinic software, search and social media for clinics, stays and training schools.',
  group: 'work',
  body: [
    heroBlock({
      image: { src: '/images/ds-work-hero.webp', alt: 'Desk with a laptop and lamp below a pinboard of design prints' },
      title: 'Businesses that trust us with their growth.',
      lead: 'Clinics, shops, studios, stays and service companies in Kerala and abroad. Here is who we work with, and what we built together.',
    }),
    workCards(Object.entries(CLIENTS)
      .filter(([path]) => !WORK_PAGES[path].draft)
      .map(([path, client]) => ({ path, ...client }))),
    faqBlock([
      { question: 'Who are Docking Station Technologies’ clients?', answer: 'Docking Station Technologies works with clinics, hospitals, pharmacies, hardware and optical shops, print studios, cafés, stays, tour operators, architects, builders and service companies. Most are in Kerala, with clients in the UAE, the USA, Ireland and across Europe. Our work page lists the clients who have agreed to be named.' },
      { question: 'Does Docking Station work with clients outside Kerala and India?', answer: 'Yes. Alongside clients across Kerala, Docking Station Technologies works with businesses in the UAE, the USA, Ireland and across Europe, including software for a fire and safety company in Dubai and a tour company website. Projects run over video calls and shared progress updates.' },
      { question: 'What kind of projects has Docking Station delivered?', answer: 'Websites, online stores and booking systems, clinic and pharmacy software, billing and stock systems, WhatsApp automation, videos and social media, brand kits, AI search visibility work and feasibility reports. Each case study on this page shows what the client needed and what we built.' },
    ]),
  ].join(''),
};
