// Describes what this site does today. Update it when you add analytics, email delivery, a CRM or any cookie.
import { FIRM } from './site'

export const UPDATED = '30 December 2026'
const write = `Write to ${FIRM.email}`

export const LEGAL = {
  notfound: { title: 'Page not found', intro: 'There is nothing at this address. It may have been mistyped, or the page may have moved.', parts: [] },
  privacy: {
    title: 'Privacy',
    intro: 'What we collect when you use this website, why we need it, and what you can ask us to do with it.',
    parts: [
      ['What you send us', ['The enquiry form asks for your name, email address and a message. Country and service are optional. We also record the date and time you sent it.', 'Please do not put PAN, Aadhaar, bank details, passwords or financial documents in the form. If we need documents, we will agree a safe way to share them first.']],
      ['What is collected automatically', ['Our server uses your IP address to limit repeated form submissions. That record is held in memory only and is not saved with your enquiry.', 'The web server may also keep standard access logs, such as IP address, time, page requested and browser type, for security and troubleshooting.']],
      ['How we use it', ['We use your enquiry to reply to you, arrange a consultation and prepare a proposal if you ask for one. We do not sell your details or use them for advertising.']],
      ['Who else is involved', ['The website and its enquiries are hosted on servers provided by DigitalOcean. A copy of each enquiry is emailed to us through Resend and arrives in our Gmail inbox, so both companies process it for us. The fonts are loaded from Google Fonts, so Google receives your IP address and browser details when a page opens.', 'We may also share information where the law requires it.']],
      ['How long we keep it', ['We keep an enquiry for as long as we need it to deal with your request, or until you ask us to delete it, unless the law requires us to keep it longer. If you become a client, your engagement letter covers your client records.']],
      ['Your choices', [`You can ask to see, correct or delete your information, or withdraw your consent. Depending on where you live, you may have further rights, including under India's Digital Personal Data Protection Act, 2023. ${write} and we may ask you to confirm your identity first.`]],
    ],
  },
  terms: {
    title: 'Terms',
    intro: 'The terms for using this website. Professional work is covered by a separate engagement letter.',
    parts: [
      ['General information only', ['This website describes our services in general terms. It is not tax, legal, audit or investment advice, and you should not act on it without advice about your own situation.']],
      ['When you become a client', ['Sending an enquiry or having a first call does not make you a client. That happens only when both sides accept a written engagement letter, which sets out the scope, timelines and fees.', 'Until then, you remain responsible for your own filings, replies to notices and due dates.']],
      ['Your enquiry', ['Please give accurate details and only send information you are entitled to share. Do not misuse the form, try to disrupt the website or try to reach parts of it that are not public.']],
      ['Accuracy and availability', ['We try to keep this website correct and available, but tax rules change and we cannot promise that every page is complete, current or free of interruptions.']],
      ['Content', [`The text and design of this website belong to ${FIRM.name} or are used with permission. You may read, print and share pages for personal use, but please ask before republishing them.`]],
      ['Responsibility', ['As far as the law allows, we are not responsible for loss caused by relying on this website alone. Nothing here limits a responsibility that cannot be limited by law.']],
      ['Governing law', [`These terms are governed by the laws of India. ${write} if you have a question about them.`]],
    ],
  },
  cookies: {
    title: 'Cookies',
    intro: 'This website does not set any cookies, so there is no cookie banner to click through.',
    parts: [
      ['What we use', ['We set no cookies and save nothing in your browser\'s local storage. There are no analytics, advertising or social media trackers on this website.']],
      ['Fonts from Google', ['Pages load their fonts from Google Fonts. Your browser contacts Google to fetch them and may keep the font files in its normal cache so later pages open faster.']],
      ['Your browser settings', ['You can clear or block cookies and cached files in your browser at any time. This website will keep working.']],
      ['If this changes', ['If we add a feature that needs cookies, we will update this page first and ask for your consent where the law requires it.', `${write} with any questions.`]],
    ],
  },
}
