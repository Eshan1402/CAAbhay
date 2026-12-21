// Replace the placeholder contact details before going live.
export const FIRM = {
  name: 'CA Abhay Agarwal',
  initials: 'AA',
  tagline: 'Chartered Accountant',
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  city: 'India',
}

export const SERVICES = [
  { title: 'Audit & Assurance', includes: ["Statutory audit under the Companies Act", "Tax audit under Section 44AB", "Internal and concurrent audit", "Stock and due-diligence audit"], img: 'ledger', text: 'Statutory, internal, tax and stock audits run to ICAI standards, with findings you can act on rather than file away.' },
  { title: 'Direct Tax', includes: ["Returns for individuals, firms and companies", "Advance tax and TDS returns", "Scrutiny assessments and notices", "Appeals before CIT(A) and ITAT"], img: 'documents', text: 'Income tax planning, returns, TDS compliance, assessments and appeals for individuals, firms and companies.' },
  { title: 'GST & Indirect Tax', includes: ["Registration and amendments", "GSTR-1, 3B and annual returns", "ITC reconciliation with GSTR-2B", "Refunds, notices and GST audits"], img: 'warehouse', text: 'Registration, monthly and annual returns, reconciliations, refunds and representation before GST authorities.' },
  { title: 'International Tax', includes: ["NRI returns and DTAA relief", "Transfer pricing documentation", "FEMA, ODI and FDI filings", "Repatriation and Form 15CA/CB"], img: 'airport', text: 'DTAA advisory, transfer pricing, FEMA and cross-border structuring for NRIs and companies working across borders.' },
  { title: 'Company Law & ROC', includes: ["Company, LLP and OPC incorporation", "Annual ROC filings (AOC-4, MGT-7)", "Director KYC and event-based filings", "Mergers, strike-off and conversions"], img: 'boardroom', text: 'Incorporation, annual ROC filings, LLP and company compliance, restructuring and secretarial support.' },
  { title: 'Virtual CFO', includes: ["Monthly MIS and management accounts", "Budgets and cash-flow forecasts", "Investor and lender reporting", "Payroll and vendor-payment oversight"], img: 'skyline', text: 'Monthly MIS, budgeting, cash-flow forecasting and investor-ready financials, without a full-time hire.' },
]

export const REASONS = [
  { title: 'A partner signs every file', text: 'Your work is reviewed by a qualified Chartered Accountant, never passed to an anonymous back office.' },
  { title: 'Deadlines tracked before they bite', text: 'A compliance calendar for every entity you own, with reminders weeks ahead of each due date.' },
  { title: 'Cross-border from day one', text: 'NRI tax, DTAA relief and FEMA filings handled alongside your Indian compliance, not as an afterthought.' },
  { title: 'Numbers you can decide with', text: 'Monthly MIS and cash-flow views written for owners and boards, not only for the auditor.' },
]

// Usual statutory due dates; the government sometimes extends them by notification.
export const DEADLINES = [
  { label: '15 March', act: 'Income-tax Act, 1961', title: 'Final advance tax instalment' },
  { label: '31 July', act: 'Income-tax Act, 1961', title: 'Income tax returns, non-audit cases' },
  { label: '30 September', act: 'Income-tax Act, 1961', title: 'Tax audit report in Form 3CD' },
  { label: '31 December', act: 'CGST Act, 2017', title: 'GST annual return in GSTR-9' },
]

export const PROCESS = [
  ['Discovery call', 'Thirty minutes on your situation, deadlines and worries. Free, with no obligation.'],
  ['Diagnosis', 'We review books, past filings and notices, and tell you plainly what is in order.'],
  ['Fixed-scope proposal', 'An engagement letter with deliverables, timelines and fees agreed upfront.'],
  ['Execution and filing', 'We prepare, review and file, and you see every document before it goes out.'],
  ['Ongoing advisory', 'Quarterly check-ins, a compliance calendar and a direct line for questions.'],
]

export const CITIES = [
  ['New Delhi', 'Asia/Kolkata'], ['Dubai', 'Asia/Dubai'], ['London', 'Europe/London'], ['New York', 'America/New_York'],
  ['Singapore', 'Asia/Singapore'], ['Toronto', 'America/Toronto'], ['Sydney', 'Australia/Sydney'], ['Frankfurt', 'Europe/Berlin'],
  ['Hong Kong', 'Asia/Hong_Kong'], ['Riyadh', 'Asia/Riyadh'],
]
