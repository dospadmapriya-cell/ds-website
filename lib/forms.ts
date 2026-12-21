// Enquiry form delivery (FUN-001).
//
// Forms post to Web3Forms, which emails each submission to the inbox the
// access key was created for. The key is public by design (it only allows
// sending to that inbox), but it lives in NEXT_PUBLIC_WEB3FORMS_KEY so each
// environment can use its own. Without a key the forms keep the older
// behaviour: they open a draft in the visitor's email app.

export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const FORMS_SEND_DIRECTLY = Boolean(WEB3FORMS_KEY);

const MAILTO_NOTE = 'Opens a draft in your email app. Review and send it to complete your request.';
const DIRECT_NOTE = 'Your details go straight to our team by email.';

// Hidden spam trap. People never see or tick it; bots that fill every field do.
const HONEYPOT =
  '<div class="form-hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">' +
  '<label>Leave this box unticked<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label></div>';

/** Adjust the enquiry forms in page markup: add the spam trap and, when forms send directly, the button and note text. */
export function prepareFormMarkup(html: string): string {
  if (!html.includes('enquiry-form')) return html;
  return html.replace(/<form class="form-card enquiry-form"[^>]*>[\s\S]*?<\/form>/g, (form) => {
    let updated = form.replace(/<button class="btn btn-primary[^"]*" type="submit">/, (button) => HONEYPOT + button);
    if (FORMS_SEND_DIRECTLY) {
      updated = updated
        .replace('<span class="inner">Prepare audit request</span>', '<span class="inner">Send audit request</span>')
        .replace('<span class="inner">Prepare enquiry</span>', '<span class="inner">Send enquiry</span>')
        .replace(MAILTO_NOTE, DIRECT_NOTE);
    }
    return updated;
  });
}
