// The HTML reference supplies platform homepages. Replace these with the verified profile URLs when available.
export const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dockingstation.tech?hvrq=cWM3NXY2eDcwdnd3',
    className: 'social-instagram',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
  },
];

export const socialLinksHtml = socialLinks.map(({ label, href, className, icon }) =>
  `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${icon}</a>`,
).join('');
