const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Returns { data } with trimmed fields, or { errors } keyed by field name.
export function validateEnquiry(body = {}) {
  const f = k => (typeof body[k] === 'string' ? body[k].trim() : '')
  const data = { name: f('name'), email: f('email'), country: f('country'), service: f('service'), message: f('message') }
  const errors = {}
  if (data.name.length < 2 || data.name.length > 100) errors.name = 'Please enter your full name.'
  if (!EMAIL.test(data.email) || data.email.length > 200) errors.email = 'Please enter a valid email address.'
  if (data.country.length > 80) errors.country = 'Country is too long.'
  if (data.service.length > 80) errors.service = 'Please pick a service.'
  if (data.message.length < 10 || data.message.length > 4000) errors.message = 'Tell us a little more (at least 10 characters).'
  return Object.keys(errors).length ? { errors } : { data }
}
