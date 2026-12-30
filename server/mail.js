import { FIRM } from '../src/site.js'

// Emails an enquiry to the firm through Resend's web API, because DigitalOcean blocks the SMTP ports.
// shortcut: the resend.dev sender only reaches the Resend account's own address; verify the domain there to send to anyone else.
export async function mailEnquiry(d, key = process.env.RESEND_API_KEY) {
  if (!key) throw new Error('RESEND_API_KEY is not set')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Website enquiry <onboarding@resend.dev>',
      to: FIRM.email,
      reply_to: [d.email],
      subject: `Website enquiry from ${d.name.replace(/\s+/g, ' ')}`,
      text: `Name: ${d.name}\nEmail: ${d.email}\nCountry: ${d.country || 'Not given'}\nService: ${d.service || 'Not sure yet'}\n\n${d.message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${await res.text()}`)
}
