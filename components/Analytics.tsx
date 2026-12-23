'use client';

// Loads Google Analytics 4 and Microsoft Clarity, then reports the actions that matter
// for a services site: enquiries sent, and taps on call, email, WhatsApp and
// "contact / free audit" buttons. Page views (including in-app navigation) and
// outbound links come from GA4's enhanced measurement.
import Script from 'next/script';
import { useEffect } from 'react';
import { ANALYTICS_ON, CLARITY_ID, GA_ID } from '@/lib/analytics';

type Gtag = (...args: unknown[]) => void;
type Clarity = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    clarity?: Clarity;
  }
}

function track(name: string, params: Record<string, string> = {}) {
  window.gtag?.('event', name, params);
  window.clarity?.('event', name);
}

const CTA_PATHS = /\/(contact|audit|digital-audit|free-digital-audit)(\/|$|#|\?)/;

function clickName(link: HTMLAnchorElement): string | null {
  const href = link.getAttribute('href') ?? '';
  if (href.startsWith('tel:')) return 'contact_call';
  if (href.startsWith('mailto:')) return 'contact_email';
  if (/wa\.me|whatsapp\.com/.test(href)) return 'contact_whatsapp';
  if (CTA_PATHS.test(link.pathname + '/') && link.origin === window.location.origin) return 'cta_click';
  return null;
}

export default function Analytics() {
  useEffect(() => {
    if (!ANALYTICS_ON) return;
    const onLead = (event: Event) => {
      const form = (event as CustomEvent<{ form?: string }>).detail?.form ?? 'contact';
      track('generate_lead', { form_name: form, page_path: window.location.pathname });
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link) return;
      const name = clickName(link as HTMLAnchorElement);
      if (!name) return;
      track(name, {
        link_text: (link.textContent ?? '').trim().slice(0, 80),
        link_url: name === 'cta_click' ? (link as HTMLAnchorElement).pathname : name.replace('contact_', ''),
        page_path: window.location.pathname,
      });
    };
    window.addEventListener('ds:lead', onLead);
    document.addEventListener('click', onClick, { capture: true });
    return () => {
      window.removeEventListener('ds:lead', onLead);
      document.removeEventListener('click', onClick, { capture: true });
    };
  }, []);

  if (!ANALYTICS_ON) return null;
  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {CLARITY_ID && (
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
