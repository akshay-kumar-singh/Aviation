import { memo, useEffect, useId, useMemo, useState } from 'react'
import { AIRFIELD_DOTS, CITIES, MAP_VIEW } from '../data/airfields.js'
import { PLANE } from '../data/shapes.js'
import { bridge } from '../lib/route.js'
import { prefersLessMotion, useInView } from '../lib/useInView.js'

// Always named on the map, with the side their label sits on so neighbours don't collide
const LANDMARKS = { DEL: 'right', BOM: 'left', CCU: 'right', MAA: 'right', BLR: 'left', HYD: 'right' }
const REST = 0.6 // where along the arch the plane settles

const Airfields = memo(function Airfields() {
  return (
    <g className="map__fields">
      {Object.entries(AIRFIELD_DOTS).map(([kind, d]) => (
        <path key={kind} className={`map__dots map__dots--${kind}`} d={d} />
      ))}
    </g>
  )
})

function Label({ city, away, side, className = '' }) {
  // At the ends of a route, the label points away from the other city
  const left = side ? side === 'left' : away ? city.x < away.x : city.x > 560
  return (
    <text className={`map__label ${className}`} x={city.x + (left ? -12 : 12)} y={city.y + 5} textAnchor={left ? 'end' : 'start'}>
      {city.name.replace(/ \(.*/, '')}
    </text>
  )
}

export default function AirBridge({ from, to, onPick }) {
  const id = useId()
  const [ref, seen] = useInView(0.3)
  const [progress, setProgress] = useState(1)
  const [hover, setHover] = useState(null)
  const route = useMemo(() => (from && to && from.code !== to.code ? bridge(from, to) : null), [from, to])

  // Build the bridge from one city to the other whenever the route changes.
  useEffect(() => {
    if (!seen || !route || prefersLessMotion()) return
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const p = Math.min(1, (now - start) / 1500)
      setProgress(p)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      setProgress(1)
    }
  }, [seen, route])

  const drawn = 1 - (1 - Math.min(1, progress / 0.7)) ** 2
  const flown = REST * (1 - (1 - progress) ** 3)
  const plane = route?.planeAt(flown)
  const ends = [from, to].filter(Boolean)
  const showLabel = (code) => !ends.some((city) => city.code === code) && hover?.code !== code

  return (
    <svg ref={ref} className="map" viewBox={MAP_VIEW} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9de93" />
          <stop offset="1" stopColor="#e5ab40" />
        </linearGradient>
        {route && (
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-120" y="-120" width="960" height="1000">
            <path d={route.archLine} pathLength="1" fill="none" stroke="#fff" strokeWidth="12" strokeDasharray="1 1" strokeDashoffset={1 - drawn} />
          </mask>
        )}
      </defs>

      <Airfields />

      {CITIES.filter((city) => LANDMARKS[city.code] && showLabel(city.code) && !route?.covers(city)).map((city) => (
        <Label key={city.code} city={city} side={LANDMARKS[city.code]} className="map__label--faint" />
      ))}

      {route && (
        <g className="map__bridge">
          <line {...route.deck} className="map__deck" />
          {route.cables.map(({ t, ...cable }) => (
            <line key={t} {...cable} className="map__cable" style={{ opacity: drawn >= t ? 1 : 0 }} />
          ))}
          <path d={route.archShape} fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
          <path d={PLANE} className="map__plane" transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle}) scale(0.4)`} />
        </g>
      )}

      {hover && !ends.some((city) => city.code === hover.code) && (
        <g>
          <circle cx={hover.x} cy={hover.y} r="5" className="map__end" />
          <Label city={hover} />
        </g>
      )}
      {ends.map((city) => (
        <g key={city.code}>
          <circle cx={city.x} cy={city.y} r="6" className="map__end" />
          <Label city={city} away={ends.find((other) => other !== city)} className="map__label--end" />
        </g>
      ))}

      {onPick &&
        CITIES.map((city) => (
          <circle
            key={city.code}
            cx={city.x}
            cy={city.y}
            r="12"
            className="map__hit"
            onMouseEnter={() => setHover(city)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onPick(city)}
          />
        ))}
    </svg>
  )
}
