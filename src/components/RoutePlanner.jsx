import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeftRight, ArrowRight } from 'lucide-react'
import { CITIES } from '../data/airfields.js'
import { AVERAGES, clockAfter, estimate, formatDuration } from '../lib/route.js'
import AirBridge from './AirBridge.jsx'
import NameBridge from './NameBridge.jsx'

const byCode = (code) => CITIES.find((city) => city.code === code)

function CitySelect({ label, value, onChange }) {
  return (
    <label className="route__field">
      <span>{label}</span>
      <select value={value.code} onChange={(event) => onChange(byCode(event.target.value))}>
        {CITIES.map((city) => (
          <option key={city.code} value={city.code}>{city.name}</option>
        ))}
      </select>
    </label>
  )
}

export default function RoutePlanner() {
  const [[from, to], setRoute] = useState(() => [byCode('DEL'), byCode('GOI')])
  const { km, best, minutes } = estimate(from, to)

  // Choosing the city already at the other end swaps the two.
  const setFrom = (city) => setRoute([city, city.code === to.code ? from : to])
  const setTo = (city) => setRoute([city.code === from.code ? to : from, city])

  const request = `/enquire?${new URLSearchParams({
    service: best === 'jet' ? 'private-jet-charter' : 'helicopter-charter',
    from: from.name,
    to: to.name,
  })}`

  return (
    <section className="route" id="route" aria-labelledby="route-title">
      <div className="wrap route__grid">
        <div className="route__copy">
          <NameBridge />
          <h2 id="route-title">Vayu is air. <br />Setu is a bridge.</h2>
          <p className="lede">Our name is what we do. Pick two cities and see how little of your day the journey takes.</p>

          <div className="route__form">
            <CitySelect label="From" value={from} onChange={setFrom} />
            <button type="button" className="route__swap" onClick={() => setRoute([to, from])}>
              <ArrowLeftRight aria-hidden="true" />
              <span className="sr-only">Swap the two cities</span>
            </button>
            <CitySelect label="To" value={to} onChange={setTo} />
          </div>

          <div className="route__result" aria-live="polite">
            <p className="route__time">
              <strong>{formatDuration(minutes[best])}</strong> by {best}
            </p>
            <p>
              {km.toLocaleString('en-IN')} km in a straight line. Take off at 9:00 am and you land at about {clockAfter(minutes[best])}.
            </p>
            <p>
              {best === 'helicopter'
                ? 'This hop is too short for a jet to save you any time.'
                : minutes.helicopter
                  ? `A helicopter takes about ${formatDuration(minutes.helicopter)}, and can land closer to the door.`
                  : 'Too far for one helicopter flight, though one can take you on from the airport.'}
            </p>
          </div>

          <Link to={request} className="btn btn--gold">
            Request this route <ArrowRight aria-hidden="true" />
          </Link>
          <p className="route__note">
            An estimate using average speeds of {AVERAGES.jet.kmh} km/h for a jet and {AVERAGES.helicopter.kmh} km/h for a helicopter, plus time to
            climb and land. Your quote will have the real timings.
          </p>
        </div>

        <figure className="route__map">
          <AirBridge from={from} to={to} onPick={setTo} />
          <figcaption>
            Every dot is an airport, airstrip or helipad in India. <span className="route__hint">Click a city to fly there.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
