// Enquiry form delivery (FUN-001).
//
// Forms post to Web3Forms, which emails each submission to the inbox the
// access key was created for. The key is public by design (it only allows
// sending to that inbox), but it lives in NEXT_PUBLIC_WEB3FORMS_KEY so each
// environment can use its own. Without a key the forms keep the older
// behaviour: they open a draft in the visitor's email app.

import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from './company';

export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const FORMS_SEND_DIRECTLY = Boolean(WEB3FORMS_KEY);

const MAILTO_NOTE = 'Opens a draft in your email app. Review and send it to complete your request. ';
const FORM_LINE =
  `We’ll reply on the phone number or email you give us. Prefer to talk? Call <a href="${PHONE_HREF}">${PHONE_DISPLAY}</a>` +
  (WHATSAPP_HREF ? ` or <a href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.` : '.');

// Hidden spam trap. People never see or tick it; bots that fill every field do.
const HONEYPOT =
  '<div class="form-hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">' +
  '<label>Leave this box unticked<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label></div>';

/** Adjust the enquiry forms in page markup: add the spam trap, the line under the form and, when forms send directly, the button text. */
export function prepareFormMarkup(html: string): string {
  if (!html.includes('enquiry-form')) return html;
  const page = FORMS_SEND_DIRECTLY ? html.replace('Prepare and send the email request with', 'Send the form with') : html;
  return page.replace(/<form class="form-card enquiry-form"[^>]*>[\s\S]*?<\/form>/g, (form) => {
    let updated = form.replace(/<button class="btn btn-primary[^"]*" type="submit">/, (button) => HONEYPOT + button)
      .replace(/<p class="note">[\s\S]*?<\/p>/, () => `<p class="note">${FORMS_SEND_DIRECTLY ? '' : MAILTO_NOTE}${FORM_LINE}</p>`);
    if (FORMS_SEND_DIRECTLY) {
      updated = updated
        .replace('<span class="inner">Prepare audit request</span>', '<span class="inner">Send audit request</span>')
        .replace('<span class="inner">Prepare enquiry</span>', '<span class="inner">Send enquiry</span>');
    }
    return updated;
  });
}
