import { byCode } from '../data/airfields.js'

const EARTH_KM = 6371
const rad = (deg) => (deg * Math.PI) / 180
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export function distanceKm(a, b) {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h))
}

// Planning averages for a first estimate, not the performance of a particular aircraft.
export const AVERAGES = {
  jet: { kmh: 720, climbAndLandMin: 15 },
  helicopter: { kmh: 230, climbAndLandMin: 5, maxKm: 500 },
}
// Below this a jet spends the whole trip climbing and descending.
const JET_MIN_KM = 150

export function flightMinutes(km, kind) {
  const { kmh, climbAndLandMin } = AVERAGES[kind]
  return Math.max(10, Math.round(((km / kmh) * 60 + climbAndLandMin) / 5) * 5)
}

// `t` is the text of the current language, from src/i18n.
export const formatDuration = (minutes, t) => t.duration(Math.floor(minutes / 60), minutes % 60)

export function clockAfter(minutes, t, startHour = 9) {
  const total = startHour * 60 + minutes
  return t.clock(Math.floor(total / 60) % 24, String(total % 60).padStart(2, '0'))
}

// `best` is the way to fly, and `minutes` has a time for each way that is possible on this route.
export function estimate(from, to) {
  const km = distanceKm(from, to)
  const abroad = Boolean(from.abroad || to.abroad)
  const helipadOnly = Boolean(from.gate || to.gate)
  const inHelicopterRange = km <= AVERAGES.helicopter.maxKm && !abroad
  const route = { km: Math.round(km), abroad, helipadOnly, changes: [] }

  if (helipadOnly && !inHelicopterRange) {
    // A jet between the nearest airports, and a helicopter to or from the places without a runway
    const start = from.gate ? byCode(from.gate) : from
    const end = to.gate ? byCode(to.gate) : to
    let both = flightMinutes(distanceKm(start, end), 'jet')
    if (from.gate) both += flightMinutes(distanceKm(from, start), 'helicopter')
    if (to.gate) both += flightMinutes(distanceKm(end, to), 'helicopter')
    return { ...route, best: 'both', changes: [from.gate && start, to.gate && end].filter(Boolean), minutes: { jet: null, helicopter: null, both } }
  }
  return {
    ...route,
    best: helipadOnly || (km < JET_MIN_KM && !abroad) ? 'helicopter' : 'jet',
    minutes: {
      jet: helipadOnly ? null : flightMinutes(km, 'jet'),
      helicopter: inHelicopterRange ? flightMinutes(km, 'helicopter') : null,
      both: null,
    },
  }
}

// The route drawn as a bridge: the ground line is the deck, the flight is the arch above it.
export function bridge(a, b) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const length = Math.hypot(dx, dy) || 1
  // Unit normal to the deck, turned to face up the page (or left, for routes running north to south).
  let nx = dy / length
  let ny = -dx / length
  if (ny > 0.05 || (Math.abs(ny) <= 0.05 && nx > 0)) {
    nx = -nx
    ny = -ny
  }
  const rise = clamp(length * 0.27, 18, 120)
  const lift = (t) => 4 * t * (1 - t) * rise
  const arch = (height) => {
    const cx = (a.x + b.x) / 2 + nx * height * 2
    const cy = (a.y + b.y) / 2 + ny * height * 2
    return { cx, cy }
  }
  const outer = arch(rise + 1.6)
  const inner = arch(rise - 1.6)
  const middle = arch(rise)
  const count = clamp(Math.round(length / 17), 3, 24)
  const n = (value) => Math.round(value * 10) / 10

  return {
    deck: { x1: a.x, y1: a.y, x2: b.x, y2: b.y },
    // Two curves that meet at the ends, so the arch swells in the middle like the swoosh in the logo.
    archShape: `M${a.x} ${a.y}Q${n(outer.cx)} ${n(outer.cy)} ${b.x} ${b.y}Q${n(inner.cx)} ${n(inner.cy)} ${a.x} ${a.y}Z`,
    archLine: `M${a.x} ${a.y}Q${n(middle.cx)} ${n(middle.cy)} ${b.x} ${b.y}`,
    cables: Array.from({ length: count }, (_, i) => {
      const t = (i + 1) / (count + 1)
      const x = a.x + dx * t
      const y = a.y + dy * t
      return { t, x1: n(x), y1: n(y), x2: n(x + nx * lift(t)), y2: n(y + ny * lift(t)) }
    }),
    // True when a point sits under the arch or right beside it.
    covers(point) {
      const px = point.x - a.x
      const py = point.y - a.y
      const t = (px * dx + py * dy) / (length * length)
      const height = px * nx + py * ny
      return t > 0 && t < 1 && height > -16 && height < lift(t) + 45
    },
    planeAt(t) {
      const slope = 4 * (1 - 2 * t) * rise
      return {
        x: a.x + dx * t + nx * lift(t),
        y: a.y + dy * t + ny * lift(t),
        angle: (Math.atan2(dy + ny * slope, dx + nx * slope) * 180) / Math.PI,
      }
    },
  }
}
