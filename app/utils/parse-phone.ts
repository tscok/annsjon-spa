export function parsePhone(tel: string, countryCode = '46'): string {
  // "(0)" is the trunk prefix, left out when dialling from abroad:
  // +46 (0)70 123 45 67 is dialled +46701234567.
  const digits = tel.replaceAll('(0)', '').replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return digits
  if (digits.startsWith('00')) return `+${digits.slice(2)}`
  if (digits.startsWith('0')) return `+${countryCode}${digits.slice(1)}`
  return digits
}
