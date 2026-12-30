export const FIRM = {
  name: 'CA Abhay Agarwal',
  tagline: 'Chartered Accountant',
  email: 'caagarwalabhay@gmail.com',
  phone: '+91 94108 46049',
  city: 'India',
}

export const ORIGIN = 'https://caabhayagarwal.com'

// The page in the address bar: '' for the home page, else privacy, terms, cookies or notfound.
const path = typeof location === 'undefined' ? '' : location.pathname.replace(/\/|\.html$/g, '')
export const PAGE = ['privacy', 'terms', 'cookies'].includes(path) ? path : ['', 'index'].includes(path) ? '' : 'notfound'
export const LINKS = [['Why us', 'why'], ['Services', 'services'], ['Approach', 'approach'], ['Global', 'global']].map(([label, id]) => [label, id, `${PAGE && '/'}#${id}`])
export const LEGAL_LINKS = [['Privacy', 'privacy', '/privacy'], ['Terms', 'terms', '/terms'], ['Cookies', 'cookies', '/cookies']]

export const SERVICES = [
  { title: 'Audit & Assurance', includes: ["Statutory audit under the Companies Act", "Tax audit under Section 44AB", "Internal and concurrent audit", "Stock and due-diligence audit"], text: 'Statutory, internal, tax and stock audits run to ICAI standards, with findings you can act on rather than file away.' },
  { title: 'Direct Tax', includes: ["Returns for individuals, firms and companies", "Advance tax and TDS returns", "Scrutiny assessments and notices", "Appeals before CIT(A) and ITAT"], text: 'Income tax planning, returns, TDS compliance, assessments and appeals for individuals, firms and companies.' },
  { title: 'GST & Indirect Tax', includes: ["Registration and amendments", "GSTR-1, 3B and annual returns", "ITC reconciliation with GSTR-2B", "Refunds, notices and GST audits"], text: 'Registration, monthly and annual returns, reconciliations, refunds and representation before GST authorities.' },
  { title: 'International Tax', includes: ["NRI returns and DTAA relief", "Transfer pricing documentation", "FEMA, ODI and FDI filings", "Repatriation and Form 15CA/CB"], text: 'DTAA advisory, transfer pricing, FEMA and cross-border structuring for NRIs and companies working across borders.' },
  { title: 'Company Law & ROC', includes: ["Company, LLP and OPC incorporation", "Annual ROC filings (AOC-4, MGT-7)", "Director KYC and event-based filings", "Mergers, strike-off and conversions"], text: 'Incorporation, annual ROC filings, LLP and company compliance, restructuring and secretarial support.' },
  { title: 'Virtual CFO', includes: ["Monthly MIS and management accounts", "Budgets and cash-flow forecasts", "Investor and lender reporting", "Payroll and vendor-payment oversight"], text: 'Monthly MIS, budgeting, cash-flow forecasting and investor-ready financials, without a full-time hire.' },
  { title: 'Technical Services', includes: ["Business websites", "Custom software", "Other technical projects"], text: 'Websites, software and other technical projects for your business, scoped and agreed with you before work starts.' },
]

export const REASONS = [
  { title: 'A partner signs every file', text: 'Your work is reviewed by a qualified Chartered Accountant, never passed to an anonymous back office.' },
  { title: 'Deadlines tracked before they bite', text: 'A compliance calendar for every entity you own, with reminders weeks ahead of each due date.' },
  { title: 'Cross-border from day one', text: 'NRI tax, DTAA relief and FEMA filings handled alongside your Indian compliance, not as an afterthought.' },
  { title: 'Numbers you can decide with', text: 'Monthly MIS and cash-flow views written for owners and boards, not only for the auditor.' },
]

export const PROCESS = [
  ['Discovery call', 'Thirty minutes on your situation, deadlines and worries. Free, with no obligation.'],
  ['Diagnosis', 'We review books, past filings and notices, and tell you plainly what is in order.'],
  ['Fixed-scope proposal', 'An engagement letter with deliverables, timelines and fees agreed upfront.'],
  ['Execution and filing', 'We prepare, review and file, and you see every document before it goes out.'],
  ['Ongoing advisory', 'Quarterly check-ins, a compliance calendar and a direct line for questions.'],
]

export const CITIES = [
  ['New Delhi', 'Asia/Kolkata', 28.6, 77.2], ['Dubai', 'Asia/Dubai', 25.2, 55.3], ['London', 'Europe/London', 51.5, -0.1], ['New York', 'America/New_York', 40.7, -74],
  ['Singapore', 'Asia/Singapore', 1.35, 103.8], ['Toronto', 'America/Toronto', 43.7, -79.4], ['Sydney', 'Australia/Sydney', -33.9, 151.2], ['Frankfurt', 'Europe/Berlin', 50.1, 8.7],
  ['Hong Kong', 'Asia/Hong_Kong', 22.3, 114.2], ['Riyadh', 'Asia/Riyadh', 24.7, 46.7],
]
