import Picture from './Picture.jsx'

const SCENES = {
  jet: { name: 'window-jet', widths: [420, 728] },
  helicopter: { name: 'window-helicopter', widths: [420, 696] },
  travel: { name: 'window-travel', widths: [420, 640] },
  ambulance: { name: 'window-ambulance', widths: [420, 640] },
  pilgrimage: { name: 'window-pilgrimage', widths: [420, 640] },
  wedding: { name: 'window-wedding', widths: [420, 640] },
  election: { name: 'window-election', widths: [420, 640] },
  event: { name: 'window-event', widths: [420, 608] },
}

// An aircraft window with a pull-up shade. `shade` is "closed" or "open".
export default function CabinWindow({ service, shade = 'open', sizes, eager = false }) {
  const scene = SCENES[service.image]
  return (
    <span className="window" data-shade={shade} style={{ viewTransitionName: `window-${service.image}` }}>
      <span className="window__glass">
        <Picture {...scene} ratio={0.8} sizes={sizes} alt={service.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
      </span>
      <span className="window__shade" aria-hidden="true" />
    </span>
  )
}
