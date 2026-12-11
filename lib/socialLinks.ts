// The HTML reference supplies platform homepages. Replace these with the verified profile URLs when available.
export const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    className: 'social-facebook',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z"/></svg>',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    className: 'social-instagram',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
  },
];

export const socialLinksHtml = socialLinks.map(({ label, href, className, icon }) =>
  `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${icon}</a>`,
).join('');
