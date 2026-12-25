import { SITE } from '../data/site.js'
import { findService } from '../data/services.js'

export const EMPTY = {
  service: 'private-jet-charter',
  trip: 'one-way',
  from: '',
  to: '',
  date: '',
  returnDate: '',
  time: 'Any time',
  passengers: '2',
  notes: '',
  name: '',
  phone: '',
  email: '',
}

export const TRIPS = [
  ['one-way', 'One way'],
  ['return', 'Return'],
  ['multi', 'Several stops'],
]

export const TIMES = ['Any time', 'Early morning', 'Morning', 'Afternoon', 'Evening']

export function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function validate(form, today = '') {
  const errors = {}
  if (!form.from.trim()) errors.from = 'Add the city or place you’re leaving from.'
  if (!form.to.trim()) errors.to = 'Add the city or place you’re going to.'
  if (form.from.trim() && form.from.trim().toLowerCase() === form.to.trim().toLowerCase()) errors.to = 'This is the same as where you’re leaving from.'
  if (!form.date) errors.date = 'Choose a date. An approximate one is fine.'
  else if (today && form.date < today) errors.date = 'This date has passed. Choose a later one.'
  if (form.trip === 'return' && form.returnDate && form.returnDate < form.date) errors.returnDate = 'The return is before the outbound flight.'
  if (!(Number(form.passengers) >= 1)) errors.passengers = 'Add at least one passenger.'
  if (!form.name.trim()) errors.name = 'Add your name so we know who to ask for.'
  if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Add a phone number with at least 10 digits.'
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Check this email address. It looks incomplete.'
  return errors
}

export function compose(form) {
  const people = `${form.passengers} ${Number(form.passengers) === 1 ? 'passenger' : 'passengers'}`
  const lines = [
    ['Service', findService(form.service)?.name],
    ['Trip', TRIPS.find(([value]) => value === form.trip)?.[1]],
    ['From', form.from.trim()],
    ['To', form.to.trim()],
    ['Date', formatDate(form.date)],
    ['Preferred time', form.time],
    form.trip === 'return' && ['Return date', formatDate(form.returnDate) || 'Not fixed yet'],
    ['Passengers', form.passengers],
    form.notes.trim() && ['Notes', form.notes.trim()],
    ['Name', form.name.trim()],
    ['Phone', form.phone.trim()],
    form.email.trim() && ['Email', form.email.trim()],
  ].filter(Boolean)

  return {
    subject: `Charter request: ${form.from.trim()} to ${form.to.trim()}, ${formatDate(form.date)}, ${people}`,
    body: lines.map(([label, value]) => `${label}: ${value}`).join('\n'),
  }
}

export const mailtoLink = ({ subject, body }) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

export const whatsappLink = ({ subject, body }) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
