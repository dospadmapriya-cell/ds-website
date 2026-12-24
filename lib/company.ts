// Company facts used across the site: footer, forms, structured data and llms.txt.

export const COMPANY_LINE =
  'Docking Station Technologies is a software and digital growth company in Technopark, Thiruvananthapuram. ' +
  'Founded in 2013, we have spent around 14 years building websites, business software and products for clients ' +
  'in India, the UAE, the USA, Ireland and across Europe.';

export const MARKETS_LINE = 'For businesses in India, the UAE, the USA, Ireland and across Europe.';

export const PHONE_DISPLAY = '+91 94964 68961';
export const PHONE_HREF = 'tel:+919496468961';

/** WhatsApp number, digits only with the country code, for example 919496468961.
 * While it is empty, the WhatsApp button and every mention of WhatsApp contact stay hidden. */
export const WHATSAPP_NUMBER: string = '';

export const WHATSAPP_HREF = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Docking Station, I\'d like to know more about…')}`
  : '';

// Short version for the footer, where the tagline beside it already says what we do
export const FOOTER_LINE = 'Founded in 2013 in Technopark, Thiruvananthapuram, with clients in India, the UAE, the USA, Ireland and across Europe.';
