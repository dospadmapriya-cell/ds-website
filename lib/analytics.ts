// Website analytics for dockingstation.co.in: Google Analytics 4 and Microsoft Clarity.
// Both IDs are public (they are visible in every page's source), so they can live here.
// NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_CLARITY_ID override them at build time.
// Nothing loads on the noindex staging build, so test visits never reach the reports.
import { SITE_NOINDEX } from '@/lib/site';

// GA4 property "dockingstation.co.in" in the Docking Station Technologies account (dsproducts2026).
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? 'G-0GQG07M9KD';
// Clarity project "Docking Station website" (sooraj.ds.official; shared with the team).
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? 'zxcijr0ohu';
export const ANALYTICS_ON = !SITE_NOINDEX && process.env.NODE_ENV === 'production';
