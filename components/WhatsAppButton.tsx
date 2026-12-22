import React from 'react';
import { WHATSAPP_HREF } from '@/lib/company';

/** Floating chat button on every page. Hidden until the number is set in lib/company.ts. */
export default function WhatsAppButton() {
  if (!WHATSAPP_HREF) return null;
  return (
    <a className="wa-float" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3A2.900 2.900 0 0 0 6.800 10c0 1.300.9 2.500 1 2.700s1.800 2.800 4.400 3.900c1.600.7 2.300.7 3.100.6.5-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.7-.7Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
