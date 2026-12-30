const wall = (tz, at) => Date.parse(at.toLocaleString('en-US', { timeZone: tz }) + ' UTC')

// "5 h 30 min behind India", worked out from the live time zone rules so daylight saving is right.
export function offsetFromIndia(tz, at = new Date()) {
  const min = Math.round((wall(tz, at) - wall('Asia/Kolkata', at)) / 60000), m = Math.abs(min)
  if (!m) return 'Same time as India'
  const span = [m >= 60 && `${Math.floor(m / 60)} h`, m % 60 && `${m % 60} min`].filter(Boolean).join(' ')
  return `${span} ${min < 0 ? 'behind' : 'ahead of'} India`
}
