// The site map (content plan, version 2). The menu and footer show a page only once it
// exists in data/pages.ts, so planned pages appear by themselves when they are added.
import { PAGES } from '@/data/pages';

export interface NavLink {
  path: string;
  label: string;
}

export interface NavSection {
  id: 'services' | 'products' | 'industries';
  label: string;
  tagline: string;
  all: string;
  links: NavLink[];
}

const SECTIONS: NavSection[] = [
  {
    id: 'services',
    label: 'Services',
    tagline: 'One team, from first search to daily operations.',
    all: 'All services',
    links: [
      { path: 'services/search-ai-visibility', label: 'Search and AI visibility' },
      { path: 'services/brand-video-content', label: 'Brand, video and social content' },
      { path: 'services/websites-portals', label: 'Websites and portals' },
      { path: 'services/mobile-apps', label: 'Mobile apps' },
      { path: 'services/booking-ecommerce', label: 'Booking, ordering and e-commerce' },
      { path: 'services/customer-engagement', label: 'Customer engagement and WhatsApp' },
      { path: 'services/business-software', label: 'Business software and automation' },
      { path: 'services/feasibility', label: 'Product feasibility and planning' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    tagline: 'Software we built, own and use every day.',
    all: 'All products',
    links: [
      { path: 'products/nexus', label: 'Nexus · Clinic and hospital management' },
      { path: 'products/pharmasense', label: 'PharmaSense · Pharmacy management' },
      { path: 'products/laboratory-management', label: 'Laboratory management system' },
      { path: 'products/store-management', label: 'Store management system' },
      { path: 'products/billing-software', label: 'Billing software with AI analytics' },
      { path: 'products/print-shop-management', label: 'Print shop management system' },
      { path: 'products/whatsapp-shop', label: 'WhatsApp shop management' },
      { path: 'products/whatsapp-automation', label: 'WhatsApp integration and work automation' },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    tagline: 'Built around how your sector works.',
    all: 'All industries',
    links: [
      { path: 'industries/healthcare', label: 'Healthcare' },
      { path: 'industries/retail', label: 'Retail and trade' },
      { path: 'industries/hospitality', label: 'Hospitality, food and travel' },
      { path: 'industries/professional-services', label: 'Professional and property services' },
    ],
  },
];

export const NAV_SECTIONS: NavSection[] = SECTIONS.map((section) => ({
  ...section,
  links: section.links.filter(({ path }) => Object.hasOwn(PAGES, path)),
}));
