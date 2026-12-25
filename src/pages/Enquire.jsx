import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowRight, Check, Copy, Globe, Helicopter, Plane, Star } from 'lucide-react'
import AirBridge from '../components/AirBridge.jsx'
import CityPicker from '../components/CityPicker.jsx'
import { CITIES } from '../data/airfields.js'
import { SERVICES, findService } from '../data/services.js'
import { SITE } from '../data/site.js'
import { EMPTY, TIMES, TRIPS, compose, formatDate, mailtoLink, validate, whatsappLink } from '../lib/enquiry.js'
import { estimate, formatDuration } from '../lib/route.js'

const ICONS = { jet: Plane, helicopter: Helicopter, travel: Globe, event: Star }
const FIELD_ORDER = ['from', 'to', 'date', 'returnDate', 'passengers', 'name', 'phone', 'email']

const findCity = (text) => {
  const name = text.trim().toLowerCase()
  return name ? CITIES.find((city) => city.name.toLowerCase() === name || city.name.toLowerCase().replace(/ \(.*/, '') === name) : undefined
}

const today = () => {
  const now = new Date()
  return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function Field({ name, label, optional, error, hint, className = '', children }) {
  return (
    <div className={`field ${className}`} data-invalid={Boolean(error)}>
      <label htmlFor={name}>{label}{optional && <span> (optional)</span>}</label>
      {children}
      {hint && !error && <p className="field__hint" id={`${name}-hint`}>{hint}</p>}
      {error && <p className="field__error" id={`${name}-error`}>{error}</p>}
    </div>
  )
}

function TripCard({ form }) {
  const from = findCity(form.from)
  const to = findCity(form.to)
  const route = useMemo(() => (from && to && from.code !== to.code ? estimate(from, to) : null), [from, to])
  const kind = { 'private-jet-charter': 'jet', 'helicopter-charter': 'helicopter' }[form.service] ?? route?.best

  return (
    <aside className="trip" aria-label="Your trip so far">
      <div className="trip__map"><AirBridge from={from} to={to} /></div>
      <div className="trip__body">
        <p className="trip__route">
          <span>{form.from.trim() || 'From'}</span>
          <ArrowRight aria-label="to" />
          <span>{form.to.trim() || 'To'}</span>
        </p>
        <dl>
          <div><dt>Service</dt><dd>{findService(form.service).name}</dd></div>
          <div><dt>Date</dt><dd>{formatDate(form.date) || 'Not chosen yet'}</dd></div>
          {form.trip === 'return' && <div><dt>Return</dt><dd>{formatDate(form.returnDate) || 'Not fixed yet'}</dd></div>}
          <div><dt>Passengers</dt><dd>{form.passengers || '0'}</dd></div>
          {route && <div><dt>Flying time</dt><dd>{route.minutes[kind] ? `About ${formatDuration(route.minutes[kind])} by ${kind}` : 'Too far for one helicopter flight'}</dd></div>}
        </dl>
      </div>
    </aside>
  )
}

function Ready({ message, onEdit }) {
  const heading = useRef(null)
  const text = useRef(null)
  const [copied, setCopied] = useState(false)
  const onWhatsApp = message.via === 'whatsapp'

  useEffect(() => heading.current.focus(), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${SITE.email}\nSubject: ${message.subject}\n\n${message.body}`)
      setCopied(true)
    } catch {
      // Some in-app browsers block copying. Select the text so it can be copied by hand.
      window.getSelection().selectAllChildren(text.current)
    }
  }

  return (
    <div className="ready">
      <h2 ref={heading} tabIndex={-1}>Your request is ready to send</h2>
      <p>
        {onWhatsApp ? 'WhatsApp' : 'Your email app'} should have opened with everything filled in. Press send there and it reaches us. If nothing
        opened, copy the message and send it to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
      <pre ref={text}>{message.body}</pre>
      <div className="actions">
        {onWhatsApp ? (
          <a className="btn btn--gold" href={whatsappLink(message)} target="_blank" rel="noopener">Open WhatsApp</a>
        ) : (
          <a className="btn btn--gold" href={mailtoLink(message)}>Open my email app</a>
        )}
        <button type="button" className="btn btn--outline" onClick={copy}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy the message'}</span>
        </button>
        <button type="button" className="text-link" onClick={onEdit}>Change something</button>
      </div>
    </div>
  )
}

export default function Enquire() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)
  const [minDate, setMinDate] = useState('')

  // Applied after load so the page matches its ready-made HTML first.
  useEffect(() => {
    setMinDate(today())
    setForm((current) => ({
      ...current,
      service: findService(params.get('service'))?.slug ?? current.service,
      from: params.get('from') ?? current.from,
      to: params.get('to') ?? current.to,
    }))
  }, [params])

  const set = (name) => (event) => {
    const { value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest)
  }

  const setPlace = (name) => (value) => set(name)({ target: { value } })

  const input = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: set(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  const submit = (via, open) => (event) => {
    event.preventDefault()
    const found = validate(form, today())
    setErrors(found)
    const first = FIELD_ORDER.find((name) => found[name])
    if (first) return document.getElementById(first).focus()
    const ready = { ...compose(form), via }
    setMessage(ready)
    open(ready)
  }
  const byEmail = submit('email', (ready) => window.location.assign(mailtoLink(ready)))
  const byWhatsApp = submit('whatsapp', (ready) => window.open(whatsappLink(ready), '_blank', 'noopener'))

  return (
    <section className="enquire">
      <div className="wrap">
        <div className="enquire__head">
          <h1>Tell us about your trip</h1>
          <p className="lede">The more you can tell us, the closer our first quote will be. If something isn’t fixed yet, say so in the notes.</p>
        </div>

        <div className="enquire__grid">
          {message ? (
            <Ready message={message} onEdit={() => setMessage(null)} />
          ) : (
            <form className="form" onSubmit={byEmail} noValidate>
              <fieldset className="choice">
                <legend>What do you need?</legend>
                <div className="choice__row choice__row--services">
                  {SERVICES.map((service) => {
                    const Icon = ICONS[service.image]
                    return (
                      <label key={service.slug}>
                        <input type="radio" name="service" value={service.slug} checked={form.service === service.slug} onChange={set('service')} />
                        <span><Icon aria-hidden="true" strokeWidth={1.5} />{service.name}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset className="choice">
                <legend>Type of trip</legend>
                <div className="choice__row">
                  {TRIPS.map(([value, label]) => (
                    <label key={value}>
                      <input type="radio" name="trip" value={value} checked={form.trip === value} onChange={set('trip')} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form__row">
                <Field name="from" label="From" error={errors.from}>
                  <CityPicker {...input('from')} onChange={setPlace('from')} anyPlace placeholder="City, airport or place" />
                </Field>
                <Field name="to" label={form.trip === 'multi' ? 'Final stop' : 'To'} error={errors.to}>
                  <CityPicker {...input('to')} onChange={setPlace('to')} anyPlace placeholder="City, airport or place" />
                </Field>
              </div>

              <div className="form__row form__row--three">
                <Field name="date" label="Date" error={errors.date}>
                  <input {...input('date')} type="date" min={minDate || undefined} />
                </Field>
                {form.trip === 'return' && (
                  <Field name="returnDate" label="Return date" optional error={errors.returnDate}>
                    <input {...input('returnDate')} type="date" min={form.date || minDate || undefined} />
                  </Field>
                )}
                <Field name="time" label="Preferred time">
                  <select {...input('time')}>{TIMES.map((time) => <option key={time}>{time}</option>)}</select>
                </Field>
                <Field name="passengers" label="Passengers" error={errors.passengers}>
                  <input {...input('passengers')} type="number" inputMode="numeric" min="1" max="200" />
                </Field>
              </div>

              <Field name="notes" label={form.trip === 'multi' ? 'Stops on the way, and anything else' : 'Anything else we should know?'} optional>
                <textarea {...input('notes')} rows="3" placeholder="Luggage, meals, older passengers, a landing site, flexible dates" />
              </Field>

              <div className="form__row form__row--three">
                <Field name="name" label="Your name" error={errors.name}>
                  <input {...input('name')} autoComplete="name" />
                </Field>
                <Field name="phone" label="Phone" error={errors.phone}>
                  <input {...input('phone')} type="tel" autoComplete="tel" />
                </Field>
                <Field name="email" label="Email" optional error={errors.email}>
                  <input {...input('email')} type="email" autoComplete="email" />
                </Field>
              </div>

              <div className="actions">
                <button className="btn btn--gold" type="submit">Continue in email <ArrowRight aria-hidden="true" /></button>
                {SITE.whatsapp && <button className="btn btn--outline" type="button" onClick={byWhatsApp}>Send on WhatsApp</button>}
              </div>
              <p className="form__note">This opens your email app{SITE.whatsapp && ' or WhatsApp'} with the request filled in. Nothing you type is stored on this website.</p>
            </form>
          )}

          <div className="enquire__side">
            <TripCard form={form} />
            <section className="next" aria-labelledby="next-title">
              <h2 id="next-title">What happens next</h2>
              <ol>
                <li>We read your request and check which aircraft are free.</li>
                <li>We come back to you with options, timings and a price.</li>
                <li>You choose, we confirm, and you fly.</li>
              </ol>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
