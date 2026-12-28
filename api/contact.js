// Vercel serverless function: POST /api/contact
// Sends the contact form to my inbox through Resend's REST API.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required
//   CONTACT_TO      optional, defaults to omogopeter48@gmail.com
//   CONTACT_FROM    optional, defaults to Resend's test sender. Once devomogo.tech is
//                   verified in Resend, set it to e.g. "Portfolio <hello@devomogo.tech>".

const LIMITS = { name: 120, email: 200, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  body = body || {}

  // Honeypot: a field real visitors never see. Bots fill it in; pretend it worked.
  if (clean(body.company, 200)) return res.status(200).json({ ok: true })

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const message = clean(body.message, LIMITS.message)

  if (!name || !message) return res.status(400).json({ error: 'Please add your name and a message.' })
  if (email && !EMAIL_RE.test(email)) return res.status(400).json({ error: 'That email address doesn’t look right.' })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('contact: RESEND_API_KEY is not set')
    return res.status(500).json({ error: 'The form isn’t set up yet.' })
  }

  const sentAt = new Date().toLocaleString('en-GB', { timeZone: 'Africa/Lagos', dateStyle: 'medium', timeStyle: 'short' })

  const payload = {
    from: process.env.CONTACT_FROM || 'Portfolio contact form <onboarding@resend.dev>',
    to: [process.env.CONTACT_TO || 'omogopeter48@gmail.com'],
    subject: `New project enquiry from ${name}`,
    text: [
      'New project enquiry from devomogo.tech',
      '',
      `Name:  ${name}`,
      `Email: ${email || 'not given'}`,
      `Sent:  ${sentAt} (Lagos time)`,
      '',
      'Message:',
      message,
      '',
      email ? `Reply to this email to answer ${name} directly.` : 'No email was given, so this enquiry cannot be replied to.',
    ].join('\n'),
    html: enquiryHtml({ name, email, message, sentAt }),
    ...(email ? { reply_to: email } : {}),
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!r.ok) {
      console.error('contact: Resend responded', r.status, await r.text())
      return res.status(502).json({ error: 'Couldn’t send right now.' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('contact: request to Resend failed', err)
    return res.status(502).json({ error: 'Couldn’t send right now.' })
  }
}

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

// A plain, table-based layout so it looks the same in Gmail, Outlook and phone mail apps.
function enquiryHtml({ name, email, message, sentAt }) {
  const row = (label, value) => `
    <tr>
      <td style="padding:6px 0;width:72px;color:#64748B;font-size:13px;vertical-align:top">${label}</td>
      <td style="padding:6px 0;color:#0F172A;font-size:14px;font-weight:600">${value}</td>
    </tr>`
  const emailCell = email
    ? `<a href="mailto:${esc(email)}" style="color:#1D4ED8;text-decoration:none">${esc(email)}</a>`
    : '<span style="color:#94A3B8;font-weight:400">not given</span>'
  const replyButton = email
    ? `<a href="mailto:${esc(email)}?subject=${encodeURIComponent('Re: your project enquiry')}" style="display:inline-block;background:#0F172A;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 22px;border-radius:999px">Reply to ${esc(name)}</a>`
    : '<span style="color:#64748B;font-size:13px">No email was given, so this enquiry can’t be replied to.</span>'

  return `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#F1F5F9;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F5F9;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #E2E8F0;border-radius:14px">
        <tr><td style="padding:24px 28px;border-bottom:1px solid #E2E8F0">
          <div style="font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#1D4ED8">DevOmogo · Contact form</div>
          <div style="font-size:20px;font-weight:800;color:#0F172A;margin-top:6px">New project enquiry</div>
        </td></tr>
        <tr><td style="padding:20px 28px 4px">
          <table role="presentation" cellpadding="0" cellspacing="0">
            ${row('Name', esc(name))}
            ${row('Email', emailCell)}
            ${row('Sent', `<span style="font-weight:400">${esc(sentAt)} (Lagos time)</span>`)}
          </table>
        </td></tr>
        <tr><td style="padding:16px 28px 8px">
          <div style="font-size:13px;color:#64748B;margin-bottom:8px">Message</div>
          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:16px 18px;color:#0F172A;font-size:15px;line-height:1.65;white-space:pre-wrap">${esc(message)}</div>
        </td></tr>
        <tr><td style="padding:20px 28px 28px">${replyButton}</td></tr>
      </table>
      <div style="font-size:12px;color:#94A3B8;margin-top:14px">Sent from the contact form on devomogo.tech</div>
    </td></tr>
  </table>
</body></html>`
}
