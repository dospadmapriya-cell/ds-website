// Answer-first pages for searches buyers make by place or trade (Audit 2, B10).
// Every fact here already appears on another page of the site. No question repeats one used elsewhere.
import type { PageData } from './pages';
import { ctaButtons, faqBlock, featureGrid, heroBlock, howWeStart, proofBand } from '@/lib/blocks';

export const SEARCH_PAGES: Record<string, PageData> = {
  'clinic-management-software-thiruvananthapuram': {
    title: 'Clinic Management Software in Thiruvananthapuram',
    metaTitle: 'Clinic Management Software in Thiruvananthapuram',
    description: 'Clinic management software built in Technopark: Nexus by Docking Station runs the front desk, doctors, pharmacy, laboratory and home care in one system.',
    group: 'products',
    draft: 'your OK on the wording, and links to it from the Nexus and Healthcare pages',
    body: [
      heroBlock({
        image: { src: '/images/ds-nexus-hero.webp', alt: 'Clinic reception desk with a computer and a wall display' },
        title: 'Clinic management software in Thiruvananthapuram.',
        lead: 'Nexus by Docking Station is clinic and hospital management software built in Technopark. It runs registration, consultations, pharmacy, laboratory and home care in one system, and a multi-specialty clinic in the city has used it since December 2026.',
        actions: ctaButtons({ label: 'Book a demo', href: '/contact?interest=nexus' }),
      }),
      featureGrid({
        id: 'covers',
        eyebrow: 'What it covers',
        title: 'One system for',
        accent: 'the whole clinic.',
        items: [
          { title: 'Front Desk', text: 'Register patients, start visits and see who is waiting for which doctor.', icon: 17 },
          { title: 'Doctors', text: 'History, vitals, prescriptions and lab orders on one screen.', icon: 7 },
          { title: 'Pharmacy', text: 'Billing, stock and expiry, linked to every prescription.', icon: 8, link: { href: '/products/pharmasense', label: 'See PharmaSense', name: 'See PharmaSense, for standalone pharmacies' } },
          { title: 'Laboratory', text: 'Orders, results and branded reports that go back to the doctor.', icon: 9 },
          { title: 'Home Care', text: 'Visits, on-the-spot billing and balances per patient.', icon: 15 },
          { title: 'Owner’s View', text: 'Daily revenue and department performance as the day happens.', icon: 1, link: { href: '/products/nexus', label: 'Explore Nexus', name: 'Explore every Nexus feature' } },
        ],
      }),
      howWeStart([
        { title: 'Can every department use it?', text: 'Ask to see the front desk, doctor, pharmacy and lab screens, not just billing.' },
        { title: 'Who holds the patient data?', text: 'In Nexus, each clinic has its own database, and staff see only what their role needs.' },
        { title: 'Will your old records move?', text: 'Patients, bills, stock and lab history should come across and be checked during setup.' },
      ], { id: 'choose', title: 'Three things to ask', accent: 'before you choose.' }),
      proofBand({
        id: 'local-use',
        title: 'Used in Thiruvananthapuram since',
        accent: 'December 2026',
        text: ['Nexus runs OP, pharmacy, laboratory and home care at a multi-specialty clinic in the city.'],
        href: '/work/doctorverse',
      }),
      faqBlock([
        { question: 'Which clinic management software is built in Thiruvananthapuram?', answer: 'Nexus by Docking Station is built in Technopark, Thiruvananthapuram. It is a clinic and hospital management system that covers registration, consultations, prescriptions, pharmacy, laboratory and home care. Docking Station Technologies has used feedback from a multi-specialty clinic in the city to keep improving it.' },
        { question: 'Can Docking Station show Nexus at our clinic in Thiruvananthapuram?', answer: 'Yes. Docking Station Technologies is based at Technopark, so we can arrange a demo in person or on a video call. Share your departments, team size and current software first, and we’ll use a normal day at your clinic as the example.' },
        { question: 'Is Nexus by Docking Station the same as Nexus Clinical?', answer: 'No. Nexus by Docking Station is a clinic and hospital management system made in Kerala, India, by Docking Station Technologies. Nexus Clinical is a separate company in the USA with its own products. The two are not connected, so contact Docking Station for demos and support.' },
      ]),
    ].join(''),
  },
  'pharmacy-billing-software-kerala': {
    title: 'Pharmacy Billing Software in Kerala',
    metaTitle: 'Pharmacy Billing Software in Kerala | Docking Station',
    description: 'Pharmacy billing software for Kerala: PharmaSense by Docking Station handles GST bills, HSN codes, batches, expiry and stock for one outlet or several.',
    group: 'products',
    draft: 'your OK on the wording, and links to it from the PharmaSense and Healthcare pages',
    body: [
      heroBlock({
        image: { src: '/images/ds-pharmasense-hero.webp', alt: 'Pharmacy counter with a computer, barcode scanner and receipt printer' },
        title: 'Pharmacy billing software in Kerala.',
        lead: 'PharmaSense by Docking Station is pharmacy billing and stock software built in Kerala. It makes GST bills with the right HSN code and tax slab, tracks every batch and expiry date, and works for one outlet or a group.',
        actions: ctaButtons({ label: 'Book a demo', href: '/contact?interest=pharmasense' }),
      }),
      featureGrid({
        id: 'covers',
        eyebrow: 'What it covers',
        title: 'From the counter',
        accent: 'to the owner’s phone.',
        items: [
          { title: 'GST Billing', text: 'Quick counter bills with HSN codes and the right tax slab.', icon: 14 },
          { title: 'Batches and Expiry', text: 'Know what expires when, and sell the oldest stock first.', icon: 5 },
          { title: 'Purchase Checks', text: 'Entries checked against the bill total and item count before stock goes live.', icon: 4 },
          { title: 'Slow and Fast Movers', text: 'See new stock that hasn’t sold and old stock that never moves.', icon: 1 },
          { title: 'Licence Reminders', text: 'Renewal dates flagged before they lapse.', icon: 16 },
          { title: 'Many Outlets, One View', text: 'Every branch’s sales and stock together.', icon: 22, link: { href: '/products/pharmasense', label: 'Explore PharmaSense', name: 'Explore every PharmaSense feature' } },
        ],
      }),
      howWeStart([
        { title: 'Does it check purchases?', text: 'Wrong HSN and tax entries cause trouble at audit time, so they should be caught at entry.' },
        { title: 'Does it warn before expiry?', text: 'You need the warning while there is still time to act on the stock.' },
        { title: 'Can it grow with you?', text: 'A second outlet should join without disturbing the first.' },
      ], { id: 'choose', title: 'Three things to ask', accent: 'before you choose.' }),
      faqBlock([
        { question: 'Which pharmacy billing software is made in Kerala?', answer: 'PharmaSense is made in Kerala by Docking Station Technologies, at Technopark in Thiruvananthapuram. It handles GST billing, stock, batches, expiry, purchases and supplier records for retail pharmacies, and shows owners which medicines sell, which stay on the shelf and where money is tied up.' },
        { question: 'Should a clinic pharmacy use PharmaSense or Nexus?', answer: 'A standalone pharmacy or a group of outlets should start with PharmaSense. A pharmacy inside a clinic or hospital usually fits Nexus by Docking Station better, because its pharmacy is linked to each prescription. Docking Station Technologies builds both and will help you choose on a short call.' },
        { question: 'How do we see PharmaSense working before we buy?', answer: 'Book a demo with Docking Station Technologies. Bring your current setup, the number of outlets and a few real situations from your counter, and we’ll show how PharmaSense handles them. You get a clear written price after the demo, once we know what you need.' },
      ]),
    ].join(''),
  },
  'software-company-technopark': {
    title: 'Software Company in Technopark',
    metaTitle: 'Software Company in Technopark, Trivandrum | Docking Station',
    description: 'Docking Station Technologies is a software company in Technopark, Thiruvananthapuram, building websites, business software and its own products since 2013.',
    group: 'about',
    draft: 'your OK on the wording, and links to it from the About and Services pages',
    body: [
      heroBlock({
        image: { src: '/images/ds-about-hero.webp', alt: 'Office reception with a stone desk, wood-slat wall and plants' },
        title: 'A software company in Technopark, Thiruvananthapuram.',
        lead: 'Docking Station Technologies builds websites, business software and its own products from the Gayatri Building, Technopark. Founded in 2013, we have spent around 14 years working with clients in India, the UAE, the USA, Ireland and across Europe.',
        actions: ctaButtons({ label: 'Talk to us', href: '/contact' }),
      }),
      featureGrid({
        id: 'what-we-build',
        eyebrow: 'What we do',
        title: 'One team for software,',
        accent: 'websites and growth.',
        items: [
          { title: 'Business Software', text: 'Dashboards, service management, document systems and workflow automation.', icon: 3, link: { href: '/services/business-software', label: 'Explore', name: 'Explore business software' } },
          { title: 'Websites and Portals', text: 'Company sites, multi-branch sites and customer portals.', icon: 18, link: { href: '/services/websites-portals', label: 'Explore', name: 'Explore websites and portals' } },
          { title: 'Search and AI Visibility', text: 'Be found on Google, on maps and in AI answers.', icon: 1, link: { href: '/services/search-ai-visibility', label: 'Explore', name: 'Explore search and AI visibility' } },
          { title: 'Our Own Products', text: 'Nexus by Docking Station for clinics, PharmaSense for pharmacies and a store management system.', icon: 7, link: { href: '/products', label: 'Explore', name: 'Explore our products' } },
        ],
      }),
      howWeStart([
        { title: 'Have they run their own software?', text: 'A team that supports its own products knows what happens after launch.' },
        { title: 'Who looks after it later?', text: 'Ask whether the people who build it will also support it.' },
        { title: 'Can you see similar work?', text: 'Look for a project close to your trade, not just a list of logos.' },
      ], { id: 'choose', title: 'Three things to ask', accent: 'any software company.' }),
      proofBand({
        id: 'local-work',
        title: 'Work close',
        accent: 'to home.',
        text: ['For a multi-specialty clinic in Thiruvananthapuram, we built the website, run monthly search work and provide the system that runs the clinic.'],
        href: '/work/doctorverse',
      }),
      faqBlock([
        { question: 'Where in Technopark is Docking Station Technologies?', answer: 'Docking Station Technologies is on the 3rd Floor of the Gayatri Building, Technopark Campus, Kazhakkoottam, Thiruvananthapuram 695581. The office is open Monday to Friday, 9:30 AM to 6:30 PM. Call +91 94964 68961 before you visit, so the right person is ready to meet you.' },
        { question: 'What kind of software company is Docking Station?', answer: 'Docking Station Technologies is a software and digital growth company. We build custom business software and websites, and we make our own products, including Nexus by Docking Station for clinics and PharmaSense for pharmacies. The same team also handles search visibility, videos and social content.' },
        { question: 'Does Docking Station take small software projects?', answer: 'Yes. Docking Station Technologies often starts with one working module that fixes the costliest step, then adds the next when it is needed. Starting small shows you how we work, keeps the first cost clear and lets your team get used to the change.' },
      ]),
    ].join(''),
  },
};
