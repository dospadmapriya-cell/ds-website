// Product pages (content plan, version 2, phase 4). Only Nexus and PharmaSense have brand names.
// No product shows a price; every product leads to a demo.
import type { PageData } from './pages';
import { ctaButtons, demoChecklist, faqBlock, featureGrid, heroBlock, productCards, productIntro, proofBand } from '@/lib/blocks';

const demo = (interest: string) => ({ label: 'Book a demo', href: `/contact?interest=${interest}` });

const DEMO_STEPS = [
  { title: 'Your current setup', text: 'Existing tools, team size and the workflows you want to improve.' },
  { title: 'Your must-have requirements', text: 'The tasks and connections that matter to your operation.' },
  { title: 'Your questions', text: 'Pricing, access, support, onboarding and the handling of your existing data.' },
];

export const PRODUCT_PAGES: Record<string, PageData> = {
  'products/nexus': {
    title: 'Nexus',
    metaTitle: 'Nexus Clinic and Hospital Management System | Docking Station',
    description: 'Nexus clinic and hospital management system: front desk, doctors, pharmacy, laboratory and home care in one place, with daily figures for the owners.',
    group: 'products',
    body: [
      heroBlock({
        image: { src: '/images/hero-nexus-unique.webp', alt: 'Clinic reception desk with an appointment calendar on screen and a patient check-in tablet' },
        title: 'Nexus. Built around your daily work.',
      }),
      productIntro({
        id: 'intro',
        eyebrow: 'Nexus clinic and hospital management system',
        title: 'One system for the whole clinic or hospital,',
        accent: 'from the front desk to the doctor’s room.',
        lead: 'Nexus brings registration, consultations, the pharmacy, the laboratory and home care into one place. Staff see only what their role needs, and the owners see the day’s figures as they happen.',
        actions: ctaButtons(demo('nexus')),
        name: 'Nexus',
        icon: 7,
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What Nexus',
        accent: 'does for you.',
        grey: true,
        items: [
          { title: 'Front desk and queue', text: 'Register patients, start visits and see who is waiting for which doctor.', icon: 17 },
          { title: 'Doctor’s desk', text: 'History, vitals, prescriptions and lab orders on one screen.', icon: 7 },
          { title: 'Pharmacy', text: 'Billing, stock, purchases and expiry, linked to every prescription.', icon: 8 },
          { title: 'Laboratory', text: 'Orders, results and branded reports that go back to the doctor.', icon: 9 },
          { title: 'Home care', text: 'Visits, on-the-spot billing by the visiting doctor and balances per patient.', icon: 15 },
          { title: 'Owner’s view', text: 'Daily revenue, department performance and alerts that need attention.', icon: 1 },
          { title: 'Messages', text: 'WhatsApp and email updates from the clinic’s own numbers.', icon: 13 },
          { title: 'Roles and shared desks', text: 'Each role sees its own menu; staff switch users on a shared desk with a PIN.', icon: 21 },
          { title: 'Exports', text: 'Any list to Excel, CSV, Word or PDF, or straight to print.', icon: 14 },
        ],
      }),
      proofBand({
        id: 'in-use',
        title: 'In daily use since',
        accent: 'December 2026',
        text: ['At a multi-specialty clinic in Thiruvananthapuram, across OP, pharmacy, lab and home care.', 'Every clinic gets its own database, and your data stays yours.'],
        href: '/work/doctorverse',
      }),
      demoChecklist({ id: 'demo', title: 'What to bring', accent: 'to the demo.' }, DEMO_STEPS),
      faqBlock([
        { question: 'What is Nexus clinic and hospital management software?', answer: 'Nexus is a clinic and hospital management system built by Docking Station Technologies in Kerala. It runs registration, consultations, prescriptions, pharmacy billing and stock, laboratory results and home care in one system, and shows owners the day’s revenue and department performance as it happens.' },
        { question: 'Is Nexus suitable for hospitals as well as clinics?', answer: 'Yes. Nexus by Docking Station Technologies is built for clinics, polyclinics and hospitals with several departments, a pharmacy and a lab. Each role gets its own screens, departments are tracked separately, and new modules are added as a hospital grows.' },
        { question: 'Is Nexus in real use today?', answer: 'Yes. Nexus has run the daily work of a multi-specialty clinic in Thiruvananthapuram since December 2026, across OP, pharmacy, laboratory and home care. Docking Station Technologies improves it every month based on what nurses, doctors, pharmacists and owners ask for.' },
        { question: 'Can Nexus manage home care visits and billing?', answer: 'Yes. In Nexus, the visiting doctor sees the home care visit on a phone, records the care given and creates the bill on the spot. Earlier unpaid amounts show on each new bill, and the owners see home care balances for every patient.' },
        { question: 'Can we move our records from our current clinic software into Nexus?', answer: 'Yes. Docking Station Technologies moves patients, bills, stock and lab history from your current software into Nexus and checks it as part of setup. Old records become normal Nexus records, so staff can find and use them from the first day.' },
      ]),
    ].join(''),
  },
  'products/pharmasense': {
    title: 'PharmaSense',
    metaTitle: 'PharmaSense Pharmacy Management System | Docking Station',
    description: 'PharmaSense pharmacy management system: GST billing, stock, batches, expiry and purchase checks for one pharmacy or a group of outlets, by Docking Station.',
    group: 'products',
    body: [
      heroBlock({
        image: { src: '/images/hero-pharmasense-unique.webp', alt: 'Pharmacy billing counter with a barcode scanner, receipt printer and stock list on screen' },
        title: 'PharmaSense. Built around your daily work.',
      }),
      productIntro({
        id: 'intro',
        eyebrow: 'PharmaSense pharmacy management system',
        title: 'Faster billing at the counter,',
        accent: 'and fewer surprises in the stock room.',
        lead: 'PharmaSense handles GST billing, stock, batches and expiry for one pharmacy or a group of outlets, and shows the owner which medicines sell, which sit on the shelf and where money is tied up.',
        actions: ctaButtons(demo('pharmasense')),
        name: 'PharmaSense',
        icon: 8,
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What PharmaSense',
        accent: 'does for you.',
        grey: true,
        items: [
          { title: 'GST billing', text: 'Quick counter bills with HSN codes and the right tax slab.', icon: 14 },
          { title: 'Batches and expiry', text: 'Know what expires when, and sell the oldest stock first.', icon: 5 },
          { title: 'Purchase checks', text: 'Purchase entries checked against the bill total and item count before stock goes live.', icon: 4 },
          { title: 'Slow and fast movers', text: 'See new stock that hasn’t sold and old stock that never moves.', icon: 1 },
          { title: 'Licence reminders', text: 'Renewal dates flagged before they lapse.', icon: 16 },
          { title: 'Many outlets, one view', text: 'Every branch’s sales and stock, with owner reports on the phone.', icon: 22 },
        ],
      }),
      demoChecklist({ id: 'demo', title: 'What to bring', accent: 'to the demo.' }, DEMO_STEPS),
      faqBlock([
        { question: 'What is PharmaSense pharmacy management software?', answer: 'PharmaSense is a pharmacy management system built by Docking Station Technologies. It handles GST billing, stock, batches, expiry, purchases and supplier records for retail pharmacies, and gives owners clear reports on sales, slow-moving stock and money tied up in medicines.' },
        { question: 'Does PharmaSense handle GST, HSN codes and tax slabs?', answer: 'Yes. PharmaSense stores the HSN code and GST slab for each item, applies the right tax on every bill, and checks purchase entries against the supplier’s bill. Docking Station Technologies built these checks after seeing how often wrong HSN and tax entries cause trouble at audit time.' },
        { question: 'Can PharmaSense run several pharmacy outlets?', answer: 'Yes. PharmaSense supports multiple outlets in one account. Each branch bills and manages its own stock, while the owner sees sales, stock and slow movers for every outlet together on a phone or computer. Docking Station Technologies sets up each new outlet without disturbing the ones already running.' },
        { question: 'How does PharmaSense help with expiry and slow-moving stock?', answer: 'PharmaSense tracks every batch with its expiry date, warns before stock expires, and separates newly bought medicines from stock that has stopped selling. Owners see where money is tied up and can act before it turns into a loss.' },
      ]),
    ].join(''),
  },
  'products/laboratory-management': {
    title: 'Laboratory management system',
    metaTitle: 'Laboratory Management System for Diagnostic Labs | Docking Station',
    description: 'Lab software built for walk-ins: token queue, booked slots, home collection, results, branded reports and reagent stock, from Docking Station in Kerala.',
    group: 'products',
    draft: 'your check of each feature against the finished lab system',
    body: [
      heroBlock({
        image: { src: '/images/hero-tech-medical.webp', alt: 'Tablet showing a clinic schedule beside a stethoscope on a clinic counter' },
        title: 'A laboratory management system built for the walk-in rush.',
        lead: 'Most patients walk in without booking. Our lab system keeps the queue moving with tokens and booked slots, gets results to the report quickly, and shows the owner which tests earn and which cost.',
        actions: ctaButtons(demo('laboratory-management')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Token queue and slots', text: 'Walk-ins take a token; regulars book a time in advance.', icon: 5 },
          { title: 'Quick registration', text: 'Register a patient in seconds; a mobile number is optional.', icon: 17 },
          { title: 'Home collection', text: 'Schedule and track samples collected at home.', icon: 6 },
          { title: 'Results and reports', text: 'Results against reference ranges, printed with your lab’s own branding.', icon: 14 },
          { title: 'Outside-lab tests', text: 'Track tests sent out, their cost and the results that come back.', icon: 20 },
          { title: 'Reagent stock', text: 'Stock drawn down per test, with alerts before you run short.', icon: 2 },
        ],
      }),
      faqBlock([
        { question: 'What does the Docking Station laboratory management system do?', answer: 'The laboratory management system from Docking Station Technologies runs a diagnostic lab day to day: patient registration, token queue, test orders, sample collection, results, branded reports, outside-lab tests and reagent stock. Owners also see which tests bring in the most and where costs rise.' },
        { question: 'Is the laboratory system suited to walk-in labs?', answer: 'Yes. Most labs see far more walk-ins than home collections, so the Docking Station Technologies lab system is built around the walk-in counter: quick registration, a token queue and booked time slots for regulars, with home collection handled alongside.' },
        { question: 'Can the lab system track tests sent to outside labs?', answer: 'Yes. When a test goes to an outside lab, the Docking Station Technologies lab system records where it went, what it cost and when the result came back, then adds the result to your own report so the patient gets one clear document.' },
        { question: 'Can lab reports carry our own branding?', answer: 'Yes. Reports from the Docking Station Technologies lab system print with your lab’s name, logo and contact details, and your own reference ranges, so every report looks the same whether the test ran in-house or outside.' },
      ]),
    ].join(''),
  },
  'products/store-management': {
    title: 'Store management system',
    metaTitle: 'Store Management System for Shops and Stores | Docking Station',
    description: 'Know what is on your shelves, what is selling and what to reorder. A store management system for stock, purchases and suppliers, by Docking Station.',
    group: 'products',
    body: [
      heroBlock({
        image: { src: '/images/hero-digital-projects-unique.webp', alt: 'Laptop and phones showing a product catalogue beside a card payment terminal and parcel' },
        title: 'A store management system that tells you what to reorder.',
        lead: 'Know what is on your shelves, what is selling, what is running low and which supplier to call, without counting by hand. Built first for hardware and building-material stores, now used for shops of every kind.',
        actions: ctaButtons(demo('store-management')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Live stock', text: 'Every item’s stock updated with each sale and purchase.', icon: 2 },
          { title: 'Purchases and suppliers', text: 'Purchase entries, supplier records and what each supplier delivered.', icon: 14 },
          { title: 'Reorder suggestions', text: 'Items running low flagged before you run out.', icon: 3 },
          { title: 'Customer view', text: 'Who buys what, who hasn’t come back, and whom to call.', icon: 17 },
          { title: 'Staff sign-in', text: 'A simple sign-in for every person at the counter.', icon: 21 },
          { title: 'Works with our billing software', text: 'Bills reduce stock automatically.', icon: 20 },
        ],
      }),
      featureGrid({
        id: 'approach',
        eyebrow: 'Our approach',
        title: 'Software that respects',
        accent: 'how a store works.',
        grey: true,
        items: [
          { title: 'Start with the trade', text: 'We focused on hardware and building materials, so the product can speak the language of the people using it.', icon: 15 },
          { title: 'Keep the purpose clear', text: 'Billing comes first because the counter can’t wait. Insight follows from work the store is already doing.', icon: 19 },
          { title: 'Look beyond the record', text: 'Knowing what happened is useful. Knowing what to do next is what helps a store grow.', icon: 23 },
        ],
      }),
      demoChecklist({ id: 'made-for', title: 'Made for shops and stores', accent: 'of every kind.' }, [
        { title: 'Store owners', text: 'Who want a clearer view of how the business is doing, what to reorder, and which customers to call.' },
        { title: 'Store staff', text: 'Who handle billing through the day with a simple staff sign-in.' },
        { title: 'A day’s bills hold more than a day’s total', text: 'Every bill says something about the business—the software that records your sales should also help you grow them.' },
      ]),
      faqBlock([
        { question: 'What is the Docking Station store management system?', answer: 'The store management system from Docking Station Technologies keeps track of stock, purchases, suppliers and customers for shops and stores. It updates stock with every sale and purchase, flags items running low, and shows owners what sells and what sits on the shelf.' },
        { question: 'Which kinds of stores is the store management system for?', answer: 'It was built first for hardware and building-material stores, which handle thousands of items and bulk orders. Docking Station Technologies now sets it up for optical shops, print shops, general retail and any store that needs stock and supplier records.' },
        { question: 'Does the store management system suggest what to reorder?', answer: 'Yes. The Docking Station Technologies store system watches how fast each item sells and flags it before it runs out, so you reorder on time instead of finding an empty shelf. It also shows items that haven’t moved, so you stop buying them.' },
        { question: 'Does the store system work with billing at the counter?', answer: 'Yes. It works with the Docking Station Technologies billing software, so every bill reduces stock automatically and every purchase adds to it. Your stock, sales and reorder list always match what really happened at the counter.' },
      ]),
    ].join(''),
  },
  'products/billing-software': {
    title: 'Billing software',
    metaTitle: 'Billing Software with AI-Powered Analytics | Docking Station',
    description: 'GST billing software for shops, clinics, service businesses and more, with sales analytics and AI insights on your phone, from Docking Station in Kerala.',
    group: 'products',
    draft: 'your check of the bill types and AI insights in the current release',
    body: [
      heroBlock({
        image: { src: '/images/hero-audit-unique.webp', alt: 'Laptop showing performance scores, a traffic graph and charts' },
        title: 'Billing that tells you how your business is really doing.',
        lead: 'Most billing software stops once the sale is recorded. Ours keeps going: it shows what sells, what changed this month and what to do next, with AI-powered analytics that explain the numbers in plain words.',
        actions: ctaButtons(demo('billing-software')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Fast GST billing', text: 'Invoices in seconds, with the right tax on every line.', icon: 23 },
          { title: 'Every kind of bill', text: 'Counter sales, service bills, estimates, quotations and credit notes.', icon: 14 },
          { title: 'Sales analytics', text: 'Sales, margins and trends by day, product, staff and branch.', icon: 1 },
          { title: 'AI-powered insights', text: 'Plain-language answers to “what changed, and what should I do?”', icon: 9 },
          { title: 'Owner’s phone view', text: 'Today’s numbers wherever you are.', icon: 0 },
          { title: 'Bills on WhatsApp', text: 'Send bills and receipts to customers in a tap.', icon: 13 },
        ],
      }),
      faqBlock([
        { question: 'Which businesses can use Docking Station billing software?', answer: 'Any business that bills customers: shops, wholesalers, clinics, service companies, cafés and studios. Docking Station Technologies sets up the bill types each business needs, such as counter sales, service bills, estimates and quotations, with GST applied correctly on every line.' },
        { question: 'What does AI-powered analytics mean in billing software?', answer: 'It means the software reads your sales and explains them in plain words: which products grew, which slowed, which customers stopped coming and what to try next. Docking Station Technologies builds these insights on top of your own billing data, so the advice is about your business.' },
        { question: 'Does the billing software create GST invoices?', answer: 'Yes. The Docking Station Technologies billing software creates GST invoices with HSN or SAC codes, the right tax slab and the totals your accountant needs. Reports by tax slab make filing easier, and invoices can be printed or sent on WhatsApp.' },
        { question: 'Can business owners see sales on their phone?', answer: 'Yes. Owners using Docking Station Technologies billing software see today’s sales, collections and trends on their phone, for one counter or several branches, without waiting for a report at the end of the day or month.' },
      ]),
    ].join(''),
  },
  'products/print-shop-management': {
    title: 'Print shop management system',
    metaTitle: 'Print Shop Management System | Docking Station',
    description: 'Print shop software for online orders, quotes for custom work, billing and stock, built for print and signage shops by Docking Station in Kerala.',
    group: 'products',
    draft: 'your check of the product name and features',
    body: [
      heroBlock({
        image: { src: '/images/hero-digital-projects-unique.webp', alt: 'Laptop and phones showing a product catalogue beside a card payment terminal and parcel' },
        title: 'Run your print shop from one screen.',
        lead: 'Wedding cards, business cards, banners and boards all come with options, proofs and deadlines. Our print shop management system takes orders online, handles quotes for custom work, and keeps billing and stock in step.',
        actions: ctaButtons(demo('print-shop-management')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Online catalogue', text: 'Hundreds of products, each with its sizes, papers and finishes.', icon: 2 },
          { title: 'Order online, pay online', text: 'Fixed-price items ordered and paid for without a call.', icon: 16 },
          { title: 'Quotes for custom work', text: 'Customers pick options and send a ready-to-price request.', icon: 10 },
          { title: 'WhatsApp for details', text: 'Names, dates and photos collected on WhatsApp after the order.', icon: 13 },
          { title: 'Billing and stock', text: 'Every bill reduces stock against your product master.', icon: 14 },
          { title: 'Price tiers', text: 'Budget and premium ranges shown clearly on every product.', icon: 22 },
        ],
      }),
      faqBlock([
        { question: 'What does the print shop management system do?', answer: 'The print shop management system from Docking Station Technologies runs a print and signage business end to end: an online catalogue with product options, online orders and payment, quote requests for custom jobs, WhatsApp follow-up for personal details, billing and stock.' },
        { question: 'Can print shop customers order and pay online?', answer: 'Yes. For fixed-price items like business cards and standard wedding cards, customers choose options and pay online. The Docking Station Technologies print system then collects names, dates and photos on WhatsApp, so your team can start designing straight away.' },
        { question: 'How does the print system handle custom jobs like boards and banners?', answer: 'For custom work, customers pick the size, material and finish and send a quote request. It reaches your team with every detail filled in, so you can price it quickly and reply on WhatsApp, without a long back-and-forth.' },
        { question: 'Does the print system track paper and material stock?', answer: 'Yes. Every bill in the Docking Station Technologies print shop system reduces stock against your product and material master, so you can see what is running low before a big order arrives. Owners also see which products and materials earn the most, which helps when planning purchases for the wedding season.' },
      ]),
    ].join(''),
  },
  'products/whatsapp-shop': {
    title: 'WhatsApp shop management',
    metaTitle: 'WhatsApp Shop Management for Small Shops | Docking Station',
    description: 'Turn WhatsApp chats into an organised shop: a catalogue customers can browse, orders in one list and automatic updates, set up by Docking Station.',
    group: 'products',
    draft: 'your check of the product name and features',
    body: [
      heroBlock({
        image: { src: '/images/hero-tech-mobile.webp', alt: 'Two phones showing an online store and an appointment booking calendar' },
        title: 'Your shop on WhatsApp, organised.',
        lead: 'Many customers already order by WhatsApp message. WhatsApp shop management turns those chats into a proper shop: a catalogue they can browse, orders your team can track, and updates that go out on their own.',
        actions: ctaButtons(demo('whatsapp-shop')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Catalogue on WhatsApp', text: 'Share products, prices and photos in the chat.', icon: 2 },
          { title: 'Orders in one list', text: 'Every WhatsApp order logged, not lost in chats.', icon: 14 },
          { title: 'Order updates', text: 'Confirmed, packed, out for delivery, sent automatically.', icon: 4 },
          { title: 'Repeat orders', text: 'Customers reorder their usual items in a tap.', icon: 3 },
          { title: 'Offers', text: 'Send offers to customers who asked to hear from you.', icon: 13 },
          { title: 'Works with billing', text: 'Orders flow into your bills and stock.', icon: 20 },
        ],
      }),
      faqBlock([
        { question: 'What is WhatsApp shop management?', answer: 'WhatsApp shop management from Docking Station Technologies lets a shop sell properly on WhatsApp. Customers browse a catalogue in the chat and place orders, your team sees every order in one list, and customers get automatic updates as the order moves along.' },
        { question: 'Can customers browse our products on WhatsApp?', answer: 'Yes. Your products, prices and photos can be shared as a catalogue inside WhatsApp. Customers browse and choose without leaving the chat, and their choices arrive as a clear order instead of a string of messages.' },
        { question: 'How are WhatsApp orders tracked?', answer: 'Every order placed through the Docking Station Technologies WhatsApp shop is saved with the customer’s details, items and status. Your team updates the status and the customer is told automatically, so no order gets lost in a busy phone.' },
        { question: 'Is WhatsApp shop management right for a small shop?', answer: 'Yes. It suits small shops that already take orders by WhatsApp and are starting to miss messages. Docking Station Technologies sets it up on your existing business number, so customers keep messaging you exactly as before.' },
      ]),
    ].join(''),
  },
  'products/whatsapp-automation': {
    title: 'WhatsApp integration and work automation',
    metaTitle: 'WhatsApp Integration and Work Automation | Docking Station',
    description: 'Connect WhatsApp to your website and business software, and automate confirmations, reminders, reports and follow-ups, with Docking Station.',
    group: 'products',
    draft: 'your answer on whether it is in customer use today',
    body: [
      heroBlock({
        image: { src: '/images/hero-service-customer-engagement-unique.webp', alt: 'Phone showing customer messages and notifications beside a smart speaker and loyalty cards' },
        title: 'Let routine messages and tasks run on their own.',
        lead: 'Connect WhatsApp to your website, Nexus, PharmaSense, the lab system or your billing software, and automate the steps your team repeats every day: confirmations, reminders, reports and follow-ups.',
        actions: ctaButtons(demo('whatsapp-automation')),
      }),
      featureGrid({
        id: 'features',
        eyebrow: 'Features',
        title: 'What it',
        accent: 'does for you.',
        items: [
          { title: 'Booking confirmations', text: 'The moment a slot is booked.', icon: 5 },
          { title: 'Reminders', text: 'Appointments, refills, renewals and payments due.', icon: 12 },
          { title: 'Bills and reports', text: 'Sent straight from the software, no forwarding.', icon: 14 },
          { title: 'Review requests', text: 'A friendly ask a day or two after the visit.', icon: 13 },
          { title: 'Enquiries in one place', text: 'Website and WhatsApp enquiries land in one list for your team.', icon: 17 },
          { title: 'Work automation', text: 'Repeat steps such as assigning tasks, follow-up calls and daily summaries run on their own.', icon: 3 },
        ],
      }),
      faqBlock([
        { question: 'Which systems can WhatsApp integration connect to?', answer: 'WhatsApp integration from Docking Station Technologies connects to your website, Nexus, PharmaSense, the laboratory system, the store and billing software, and most custom business software. Messages go out from your own business number whenever something happens in those systems.' },
        { question: 'What is work automation?', answer: 'Work automation means the software does the repeat steps your team does by hand: sending reminders, assigning tasks, sending daily summaries or following up when nobody replies. Docking Station Technologies looks at your daily routine first, then automates the steps that take the most time.' },
        { question: 'Do we need a WhatsApp Business account for integration?', answer: 'You need a WhatsApp Business number that can be connected to software. Docking Station Technologies helps you set it up or move your existing number, register your business name and get message templates approved, so automated messages are delivered reliably.' },
        { question: 'Can automated WhatsApp messages include bills and reports?', answer: 'Yes. Bills, receipts, lab reports and documents can be sent automatically as WhatsApp messages from your own number. Docking Station Technologies connects this to the software that creates them, so customers get them as soon as they are ready.' },
      ]),
    ].join(''),
  },
};

/** Cards on the Products hub. A card shows once its page is no longer a draft. */
const HEALTHCARE = [
  { path: 'products/nexus', title: 'Nexus', kind: 'Clinic and hospital management system', text: 'Front desk, doctors, pharmacy, lab and home care in one system, with daily figures for the owners.', icon: 7 },
  { path: 'products/pharmasense', title: 'PharmaSense', kind: 'Pharmacy management system', text: 'GST billing, batch and expiry tracking and purchase checks, for one outlet or several.', icon: 8 },
  { path: 'products/laboratory-management', title: 'Laboratory management system', text: 'Walk-ins with tokens, home collection, results and branded reports.', icon: 9 },
];
const EVERY_BUSINESS = [
  { path: 'products/store-management', title: 'Store management system', text: 'Stock, purchases, suppliers and reorders for shops and stores.', icon: 2 },
  { path: 'products/billing-software', title: 'Billing software', text: 'Modern, smart billing for every kind of business, with AI-powered analytics.', icon: 14 },
  { path: 'products/print-shop-management', title: 'Print shop management system', text: 'Orders, quotes, billing and stock for print and signage shops.', icon: 10 },
  { path: 'products/whatsapp-shop', title: 'WhatsApp shop management', text: 'Share your catalogue, take orders and update customers, all on WhatsApp.', icon: 13 },
  { path: 'products/whatsapp-automation', title: 'WhatsApp integration and work automation', text: 'Routine messages and repeat tasks that run on their own.', icon: 3 },
];
const live = <Card extends { path: string }>(cards: Card[]) => cards.filter(({ path }) => !PRODUCT_PAGES[path].draft);

export const PRODUCTS_HUB: PageData = {
  title: 'Products',
  metaTitle: 'Clinic, Pharmacy, Lab, Store and Billing Software | Docking Station',
  description: 'Software for clinics, hospitals, pharmacies and stores, built and supported by Docking Station in Technopark, Kerala. See the products and book a demo.',
  group: 'products',
  body: [
    heroBlock({
      image: { src: '/images/hero-products-unique.webp', alt: 'Appointment calendar on a monitor beside a barcode scanner and receipt printer' },
      title: 'Software we built, own and use every day.',
      lead: 'Our products started as answers to real problems at real counters. Each one is used daily, improved every month and backed by the team that built it.',
    }),
    productCards({ id: 'healthcare', title: 'For', accent: 'healthcare.' }, live(HEALTHCARE)),
    productCards({ id: 'every-business', title: 'For', accent: 'every business.', grey: true }, live(EVERY_BUSINESS)),
    faqBlock([
      { question: 'Which Docking Station product fits my business?', answer: 'Clinics and hospitals use Nexus, pharmacies use PharmaSense, and labs use our laboratory management system. Shops and stores use the store management system and billing software, print shops use the print shop system, and any business can add WhatsApp shop management or WhatsApp automation. Docking Station Technologies helps you choose on a short call.' },
      { question: 'Can we see a Docking Station product before we decide?', answer: 'Yes. Docking Station Technologies gives a guided demo of every product, using your own workflow as the example. Bring your current setup and your questions, and we’ll show how the product would handle a normal day at your counter before you commit to anything.' },
      { question: 'Do Docking Station products work together?', answer: 'Yes. Docking Station Technologies products are built to connect: Nexus includes its own pharmacy and lab modules, the billing software works with the store management system, and WhatsApp automation works with all of them and with your website, so details are entered once.' },
      { question: 'How are Docking Station products priced?', answer: 'Pricing depends on the product, the number of outlets and users, and the modules you need. Docking Station Technologies shares a clear written price after the demo, once we know your setup, so you pay for what your business actually uses.' },
    ]),
  ].join(''),
};
