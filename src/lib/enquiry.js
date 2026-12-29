import { SITE } from '../data/site.js'
import { findService } from '../data/services.js'

export const EMPTY = {
  service: 'private-jet-charter',
  trip: 'one-way',
  from: '',
  to: '',
  date: '',
  returnDate: '',
  time: 'any',
  passengers: '2',
  notes: '',
  name: '',
  phone: '',
  email: '',
}

export const TRIPS = ['one-way', 'return', 'multi']
export const TIMES = ['any', 'early', 'morning', 'afternoon', 'evening']

export function formatDate(iso, lang) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === 'hi' ? 'hi-IN-u-nu-latn' : 'en-IN', {
    day: 'numeric',
    month: lang === 'hi' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

// Returns the name of a message from `t.errors` for each field with a problem.
export function validate(form, today = '') {
  const errors = {}
  if (!form.from.trim()) errors.from = 'from'
  if (!form.to.trim()) errors.to = 'to'
  if (form.from.trim() && form.from.trim().toLowerCase() === form.to.trim().toLowerCase()) errors.to = 'same'
  if (!form.date) errors.date = 'date'
  else if (today && form.date < today) errors.date = 'past'
  if (form.trip === 'return' && form.returnDate && form.returnDate < form.date) errors.returnDate = 'returnDate'
  if (!(Number(form.passengers) >= 1)) errors.passengers = 'passengers'
  if (!form.name.trim()) errors.name = 'name'
  if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'phone'
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'email'
  return errors
}

// The message is written in the language the visitor is using.
export function compose(form, lang, t) {
  const m = t.message
  const from = form.from.trim()
  const to = form.to.trim()
  const date = formatDate(form.date, lang)
  const lines = [
    [m.service, findService(form.service, lang)?.name],
    [m.trip, t.trips[form.trip]],
    [m.from, from],
    [m.to, to],
    [m.date, date],
    [m.time, t.times[form.time]],
    form.trip === 'return' && [m.returnDate, formatDate(form.returnDate, lang) || m.noReturn],
    [m.passengers, form.passengers],
    form.notes.trim() && [m.notes, form.notes.trim()],
    [m.name, form.name.trim()],
    [m.phone, form.phone.trim()],
    form.email.trim() && [m.email, form.email.trim()],
  ].filter(Boolean)

  return {
    subject: m.subject(from, to, date, Number(form.passengers)),
    body: lines.map(([label, value]) => `${label}: ${value}`).join('\n'),
  }
}

export const mailtoLink = ({ subject, body }) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

export const whatsappLink = ({ subject, body }) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
