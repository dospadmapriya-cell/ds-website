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
    all: 'All Services',
    links: [
      { path: 'services/search-ai-visibility', label: 'Search and AI Visibility' },
      { path: 'services/brand-video-content', label: 'Brand, Video and Social Content' },
      { path: 'services/websites-portals', label: 'Websites and Portals' },
      { path: 'services/mobile-apps', label: 'Mobile Apps' },
      { path: 'services/booking-ecommerce', label: 'Booking, Ordering and E-Commerce' },
      { path: 'services/customer-engagement', label: 'Customer Engagement and WhatsApp' },
      { path: 'services/business-software', label: 'Business Software and Automation' },
      { path: 'services/feasibility', label: 'Product Feasibility and Planning' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    tagline: 'Software we built, own and use every day.',
    all: 'All Products',
    links: [
      { path: 'products/nexus', label: 'Nexus · Clinic and Hospital Management' },
      { path: 'products/pharmasense', label: 'PharmaSense · Pharmacy Management' },
      { path: 'products/laboratory-management', label: 'Laboratory Management System' },
      { path: 'products/store-management', label: 'Store Management System' },
      { path: 'products/billing-software', label: 'Billing Software With AI Analytics' },
      { path: 'products/print-shop-management', label: 'Print Shop Management System' },
      { path: 'products/whatsapp-shop', label: 'WhatsApp Shop Management' },
      { path: 'products/whatsapp-automation', label: 'WhatsApp Integration and Work Automation' },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    tagline: 'Built around how your sector works.',
    all: 'All Industries',
    links: [
      { path: 'industries/healthcare', label: 'Healthcare' },
      { path: 'industries/retail', label: 'Retail and Trade' },
      { path: 'industries/hospitality', label: 'Hospitality, Food and Travel' },
      { path: 'industries/professional-services', label: 'Professional and Property Services' },
    ],
  },
];

export const NAV_SECTIONS: NavSection[] = SECTIONS.map((section) => ({
  ...section,
  links: section.links.filter(({ path }) => Object.hasOwn(PAGES, path)),
}));
