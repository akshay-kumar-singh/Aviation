import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeftRight, ArrowRight } from 'lucide-react'
import { byCode, cityName } from '../data/airfields.js'
import { useLang } from '../i18n/index.js'
import { AVERAGES, clockAfter, estimate, formatDuration } from '../lib/route.js'
import AirBridge from './AirBridge.jsx'
import CityPicker from './CityPicker.jsx'
import NameBridge from './NameBridge.jsx'

function CityField({ id, label, value, onChange }) {
  const { lang } = useLang()
  return (
    <div className="route__field">
      <label htmlFor={id}>{label}</label>
      <CityPicker id={id} value={cityName(value, lang)} onChange={(_, city) => onChange(city)} />
    </div>
  )
}

export default function RoutePlanner() {
  const { lang, t, link } = useLang()
  const [[from, to], setRoute] = useState(() => [byCode('DEL'), byCode('GOI')])
  const { km, best, minutes, abroad, helipadOnly, changes } = estimate(from, to)
  const time = (value) => formatDuration(value, t)

  // Choosing the city already at the other end swaps the two.
  const setFrom = (city) => setRoute([city, city.code === to.code ? from : to])
  const setTo = (city) => setRoute([city.code === from.code ? to : from, city])

  const service = helipadOnly ? 'pilgrimage-by-helicopter' : best === 'jet' ? 'private-jet-charter' : 'helicopter-charter'
  const request = link(`/enquire?${new URLSearchParams({ service, from: from.name, to: to.name })}`)

  let advice = t.route.tooFar
  if (best === 'both') advice = t.route.change(changes.map((city) => cityName(city, lang)).join(t.route.and))
  else if (helipadOnly) advice = t.route.helipadOnly
  else if (best === 'helicopter') advice = t.route.short
  else if (abroad) advice = t.route.abroad
  else if (minutes.helicopter) advice = t.route.alsoHelicopter(time(minutes.helicopter))

  return (
    <section className="route" id="route" aria-labelledby="route-title">
      <div className="wrap route__grid">
        <div className="route__copy">
          <NameBridge />
          <h2 id="route-title">{t.route.title[0]} <br />{t.route.title[1]}</h2>
          <p className="lede">{t.route.lede}</p>

          <div className="route__form">
            <CityField id="route-from" label={t.route.from} value={from} onChange={setFrom} />
            <button type="button" className="route__swap" onClick={() => setRoute([to, from])}>
              <ArrowLeftRight aria-hidden="true" />
              <span className="sr-only">{t.route.swap}</span>
            </button>
            <CityField id="route-to" label={t.route.to} value={to} onChange={setTo} />
          </div>

          <div className="route__result" aria-live="polite">
            <p className="route__time">
              <strong>{time(minutes[best])}</strong> {t.by[best]}
            </p>
            <p>
              {t.route.distance(km.toLocaleString('en-IN'))}
              {best !== 'both' && ` ${t.route.landing(clockAfter(0, t), clockAfter(minutes[best], t), abroad)}`}
            </p>
            <p>{advice}</p>
          </div>

          <Link to={request} className="btn btn--gold">
            {t.route.request} <ArrowRight aria-hidden="true" />
          </Link>
          <p className="route__note">{t.route.note(AVERAGES.jet.kmh, AVERAGES.helicopter.kmh)}</p>
        </div>

        <figure className="route__map">
          <AirBridge from={from} to={to} onPick={setTo} />
          <figcaption>
            {t.route.caption} <span className="route__hint">{t.route.hint}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
