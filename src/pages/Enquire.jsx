import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowRight, Check, Copy, Flower2, Globe, HeartPulse, Helicopter, Megaphone, Mountain, Plane, Star } from 'lucide-react'
import AirBridge from '../components/AirBridge.jsx'
import CityPicker from '../components/CityPicker.jsx'
import { cityName, findCity } from '../data/airfields.js'
import { findService, getServices } from '../data/services.js'
import { SITE } from '../data/site.js'
import { useLang } from '../i18n/index.js'
import { EMPTY, TIMES, TRIPS, compose, formatDate, mailtoLink, validate, whatsappLink } from '../lib/enquiry.js'
import { estimate, formatDuration } from '../lib/route.js'

const ICONS = {
  jet: Plane,
  helicopter: Helicopter,
  ambulance: HeartPulse,
  pilgrimage: Mountain,
  wedding: Flower2,
  election: Megaphone,
  travel: Globe,
  event: Star,
}
const FIELD_ORDER = ['from', 'to', 'date', 'returnDate', 'passengers', 'name', 'phone', 'email']

// A listed place is shown in the visitor's language. Anything else stays as typed.
const localPlace = (text, lang) => {
  const city = findCity(text)
  return city ? cityName(city, lang) : text
}

const today = () => {
  const now = new Date()
  return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function Field({ name, label, optional, error, className = '', children }) {
  const { t } = useLang()
  return (
    <div className={`field ${className}`} data-invalid={Boolean(error)}>
      <label htmlFor={name}>{label}{optional && <span> {t.form.optional}</span>}</label>
      {children}
      {error && <p className="field__error" id={`${name}-error`}>{t.errors[error]}</p>}
    </div>
  )
}

function TripCard({ form }) {
  const { lang, t } = useLang()
  const from = findCity(form.from)
  const to = findCity(form.to)
  const route = useMemo(() => (from && to && from.code !== to.code ? estimate(from, to) : null), [from, to])
  const service = findService(form.service, lang)
  // The chosen aircraft if it can fly this route, otherwise the way that works. A long trip by helicopter alone isn't possible.
  const kind = route?.minutes[service.flight] ? service.flight : service.flight === 'helicopter' && route?.best === 'jet' ? null : route?.best

  return (
    <aside className="trip" aria-label={t.trip.label}>
      <div className="trip__map"><AirBridge from={from} to={to} /></div>
      <div className="trip__body">
        <p className="trip__route">
          <span>{form.from.trim() || t.form.from}</span>
          <ArrowRight aria-label={t.trip.to} />
          <span>{form.to.trim() || t.form.to}</span>
        </p>
        <dl>
          <div><dt>{t.trip.service}</dt><dd>{service.name}</dd></div>
          <div><dt>{t.trip.date}</dt><dd>{formatDate(form.date, lang) || t.trip.noDate}</dd></div>
          {form.trip === 'return' && <div><dt>{t.trip.return}</dt><dd>{formatDate(form.returnDate, lang) || t.trip.noReturn}</dd></div>}
          <div><dt>{t.trip.passengers}</dt><dd>{form.passengers || '0'}</dd></div>
          {route && <div><dt>{t.trip.time}</dt><dd>{kind ? t.trip.about(formatDuration(route.minutes[kind], t), t.by[kind]) : t.trip.tooFar}</dd></div>}
        </dl>
      </div>
    </aside>
  )
}

function Ready({ message, onEdit }) {
  const { t } = useLang()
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
      <h2 ref={heading} tabIndex={-1}>{t.ready.title}</h2>
      <p>
        {onWhatsApp ? t.ready.whatsapp : t.ready.email} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <pre ref={text}>{message.body}</pre>
      <div className="actions">
        {onWhatsApp ? (
          <a className="btn btn--gold" href={whatsappLink(message)} target="_blank" rel="noopener">{t.ready.openWhatsApp}</a>
        ) : (
          <a className="btn btn--gold" href={mailtoLink(message)}>{t.ready.openEmail}</a>
        )}
        <button type="button" className="btn btn--outline" onClick={copy}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span aria-live="polite">{copied ? t.ready.copied : t.ready.copy}</span>
        </button>
        <button type="button" className="text-link" onClick={onEdit}>{t.ready.change}</button>
      </div>
    </div>
  )
}

export default function Enquire() {
  const { lang, t } = useLang()
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sentBy, setSentBy] = useState(null)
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

  // Listed places change with the language. Runs after the step above, so places from the link are included.
  useEffect(() => {
    setForm((current) => ({ ...current, from: localPlace(current.from, lang), to: localPlace(current.to, lang) }))
  }, [params, lang])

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
    setSentBy(via)
    open(compose(form, lang, t))
  }
  const byEmail = submit('email', (ready) => window.location.assign(mailtoLink(ready)))
  const byWhatsApp = submit('whatsapp', (ready) => window.open(whatsappLink(ready), '_blank', 'noopener'))

  const { alert } = findService(form.service, lang)

  return (
    <section className="enquire">
      <div className="wrap">
        <div className="enquire__head">
          <h1>{t.form.title}</h1>
          <p className="lede">{t.form.lede}</p>
        </div>

        <div className="enquire__grid">
          {sentBy ? (
            <Ready message={{ ...compose(form, lang, t), via: sentBy }} onEdit={() => setSentBy(null)} />
          ) : (
            <form className="form" onSubmit={byEmail} noValidate>
              <fieldset className="choice">
                <legend>{t.form.need}</legend>
                <div className="choice__row choice__row--services">
                  {getServices(lang).map((service) => {
                    const Icon = ICONS[service.image]
                    return (
                      <label key={service.slug}>
                        <input type="radio" name="service" value={service.slug} checked={form.service === service.slug} onChange={set('service')} />
                        <span><Icon aria-hidden="true" strokeWidth={1.5} />{service.name}</span>
                      </label>
                    )
                  })}
                </div>
                {alert && <p className="choice__alert" role="status">{alert}</p>}
              </fieldset>

              <fieldset className="choice">
                <legend>{t.form.trip}</legend>
                <div className="choice__row">
                  {TRIPS.map((value) => (
                    <label key={value}>
                      <input type="radio" name="trip" value={value} checked={form.trip === value} onChange={set('trip')} />
                      <span>{t.trips[value]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form__row">
                <Field name="from" label={t.form.from} error={errors.from}>
                  <CityPicker {...input('from')} onChange={setPlace('from')} anyPlace placeholder={t.form.place} />
                </Field>
                <Field name="to" label={form.trip === 'multi' ? t.form.finalStop : t.form.to} error={errors.to}>
                  <CityPicker {...input('to')} onChange={setPlace('to')} anyPlace placeholder={t.form.place} />
                </Field>
              </div>

              <div className="form__row form__row--three">
                <Field name="date" label={t.form.date} error={errors.date}>
                  <input {...input('date')} type="date" min={minDate || undefined} />
                </Field>
                {form.trip === 'return' && (
                  <Field name="returnDate" label={t.form.returnDate} optional error={errors.returnDate}>
                    <input {...input('returnDate')} type="date" min={form.date || minDate || undefined} />
                  </Field>
                )}
                <Field name="time" label={t.form.time}>
                  <select {...input('time')}>{TIMES.map((time) => <option key={time} value={time}>{t.times[time]}</option>)}</select>
                </Field>
                <Field name="passengers" label={t.form.passengers} error={errors.passengers}>
                  <input {...input('passengers')} type="number" inputMode="numeric" min="1" max="200" />
                </Field>
              </div>

              <Field name="notes" label={form.trip === 'multi' ? t.form.stops : t.form.notes} optional>
                <textarea {...input('notes')} rows="3" placeholder={t.form.notesHint} />
              </Field>

              <div className="form__row form__row--three">
                <Field name="name" label={t.form.name} error={errors.name}>
                  <input {...input('name')} autoComplete="name" />
                </Field>
                <Field name="phone" label={t.form.phone} error={errors.phone}>
                  <input {...input('phone')} type="tel" autoComplete="tel" />
                </Field>
                <Field name="email" label={t.form.email} optional error={errors.email}>
                  <input {...input('email')} type="email" autoComplete="email" />
                </Field>
              </div>

              <div className="actions">
                <button className="btn btn--gold" type="submit">{t.form.submit} <ArrowRight aria-hidden="true" /></button>
                {SITE.whatsapp && <button className="btn btn--outline" type="button" onClick={byWhatsApp}>{t.form.whatsapp}</button>}
              </div>
              <p className="form__note">{t.form.note(Boolean(SITE.whatsapp))}</p>
            </form>
          )}

          <div className="enquire__side">
            <TripCard form={form} />
            <section className="next" aria-labelledby="next-title">
              <h2 id="next-title">{t.next.title}</h2>
              <ol>
                {t.next.steps.map((step, index) => <li key={index}>{step}</li>)}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
