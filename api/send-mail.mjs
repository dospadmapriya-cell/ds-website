// Enquiry form handler, run by Vercel as a serverless function at /api/send-mail.
//
// Carries over what the previous dockingstation.co.in did with every enquiry:
//  - honeypot ticked -> answer as if it worked, keep nothing
//  - save the enquiry to the Postgres table contact_submissions (best effort)
//  - email it to the team through SMTP2GO, or over SMTP when no SMTP2GO key is set
//  - answer { ok: true } if either the save or the email worked
//
// Settings come only from Vercel environment variables, never from the repo:
//   DATABASE_URL, and SMTP2GO_API_KEY (or SMTP_USER and SMTP_PASS)
//   optional: SMTP_HOST (smtp.mandrillapp.com), SMTP_PORT (587),
//             MAIL_TO (info@dockingstation.co.in), MAIL_FROM (contact@dockingstation.co.in)

import nodemailer from 'nodemailer';
import pg from 'pg';

const ALLOWED_ORIGINS = ['https://dockingstation.co.in', 'https://www.dockingstation.co.in'];

const line = (v, max = 500) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const text = (v, max = 5000) => String(v ?? '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v) => /^[+()\d\s.-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15;

const TEAM_INBOX = 'info@dockingstation.co.in';
const SENDER = 'contact@dockingstation.co.in';

/** Sends one plain-text email. Throws when the mail service does not accept it. */
async function sendEmail({ subject, body, replyTo }) {
  const from = `Docking Station Website <${process.env.MAIL_FROM || SENDER}>`;
  const to = process.env.MAIL_TO || TEAM_INBOX;

  if (process.env.SMTP2GO_API_KEY) {
    const response = await fetch('https://api.smtp2go.com/v3/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Smtp2go-Api-Key': process.env.SMTP2GO_API_KEY.trim() },
      body: JSON.stringify({
        sender: from,
        to: [to],
        subject,
        text_body: body,
        ...(replyTo && { custom_headers: [{ header: 'Reply-To', value: replyTo }] }),
      }),
      signal: AbortSignal.timeout(10000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.data?.succeeded) {
      throw new Error(`SMTP2GO refused the email: ${result?.data?.error_code || result?.data?.error || `HTTP ${response.status}`}`);
    }
    return;
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) throw new Error('Email not configured');
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mandrillapp.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    requireTLS: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    name: 'dockingstation.co.in',
  });
  await transporter.sendMail({ from, to, ...(replyTo && { replyTo }), subject, text: body });
}

let pool;
function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 1,
      connectionTimeoutMillis: 8000,
    });
  }
  return pool;
}

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin) || /\.vercel\.app$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { data = null; }
  }
  if (!data || typeof data !== 'object') return res.status(400).json({ ok: false, error: 'Invalid request body' });

  // Spam trap ticked: act as if it worked, keep nothing.
  if (data.botcheck === true || data.botcheck === 'on') return res.status(200).json({ ok: true });

  const form = line(data.form, 80) || 'Website enquiry';
  const company = line(data.company, 200);
  const site = line(data.site, 500);
  const contact = line(data.contact, 200);
  const interest = line(data.interest, 200);
  const message = text(data.message);
  const page = line(data.page, 500);

  if (!company) return res.status(422).json({ ok: false, error: 'Business name is required' });
  if (!isEmail(contact) && !isPhone(contact)) {
    return res.status(422).json({ ok: false, error: 'A valid email address or phone number is required' });
  }
  const email = isEmail(contact) ? contact : '';
  const phone = isEmail(contact) ? '' : contact;

  const subject = `${form}: ${company}`;
  const body = [
    `New ${form.toLowerCase()} from dockingstation.co.in`,
    '',
    `Business: ${company}`,
    `Website or listing: ${site || 'Not provided'}`,
    `Contact: ${contact}`,
    ...(interest ? [`Interest: ${interest}`] : []),
    ...(page ? [`Sent from: ${page}`] : []),
    '',
    'Message:',
    message || '(none provided)',
  ].join('\r\n');

  // Save to the database (best effort).
  let dbSaveOk = false;
  let submissionId = null;
  const db = getPool();
  if (db) {
    try {
      const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || null;
      const stored = [interest ? `Interest: ${interest}` : '', `Form: ${form}`, message].filter(Boolean).join('\n');
      const r = await db.query(
        `INSERT INTO contact_submissions
           (fullname, email, phone, website_url, message, source_page, ip_address, user_agent)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id`,
        [company, email, phone, site, stored || null, page || null, ip, req.headers['user-agent'] || null],
      );
      submissionId = r.rows[0]?.id ?? null;
      dbSaveOk = submissionId !== null;
    } catch (e) {
      console.error('[send-mail] DB insert failed:', e.message);
    }
  }

  // Email the team.
  let emailOk = false;
  let emailInfo = null;
  try {
    await sendEmail({ subject, body, replyTo: email });
    emailOk = true;
  } catch (e) {
    emailInfo = e.message;
    console.error('[send-mail] Email failed:', e.message);
  }

  if (db && submissionId !== null) {
    try {
      await db.query('UPDATE contact_submissions SET email_sent = $1, email_error = $2 WHERE id = $3', [
        emailOk,
        emailOk ? null : emailInfo.slice(0, 500),
        submissionId,
      ]);
    } catch (e) {
      console.error('[send-mail] DB update failed:', e.message);
    }
  }

  if (dbSaveOk || emailOk) return res.status(200).json({ ok: true });
  return res.status(500).json({ ok: false, error: 'Could not deliver the enquiry' });
}
