import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Crown, Globe, Handshake, ShieldCheck } from 'lucide-react'
import CabinWindow from '../components/CabinWindow.jsx'
import Closing from '../components/Closing.jsx'
import Picture, { srcSet } from '../components/Picture.jsx'
import RoutePlanner from '../components/RoutePlanner.jsx'
import { SERVICES } from '../data/services.js'
import { prefersLessMotion, useInView } from '../lib/useInView.js'

// Portrait and narrow screens stack the hero: words first, then a tighter crop of the scene
const STACKED = '(max-width: 899px), (max-aspect-ratio: 11/10)'

const REASONS = [
  [ShieldCheck, 'Safety & Reliability', 'If the weather, the airfield or the aircraft isn’t right, we say so and plan again. The schedule comes second.'],
  [Crown, 'Premium Experience', 'Your own cabin and your own timings, with the small things settled before you step on board.'],
  [Handshake, 'Professional Service', 'Clear quotes, straight answers, and people who pick up the phone when plans change.'],
  [Globe, 'Pan-India Support', 'From metro airports to small airstrips and helipads, we get you close to where you need to be.'],
]

function Hero() {
  return (
    <section className="hero">
      <div className="hero__scene">
        <Picture
          name="hero-wide"
          widths={[1500, 2398]}
          ratio={2398 / 1828}
          sizes="132vh"
          alt="A traveller walks towards a private jet at sunset while a helicopter passes overhead"
          fetchPriority="high"
        >
          <source media={STACKED} type="image/avif" srcSet={srcSet('hero-tall', [780, 1190], 'avif')} sizes="100vw" />
          <source media={STACKED} type="image/webp" srcSet={srcSet('hero-tall', [780, 1190], 'webp')} sizes="100vw" />
        </Picture>
      </div>
      <div className="wrap hero__copy">
        <h1>
          Time is <br />
          your greatest <em>luxury.</em>
        </h1>
        <svg className="hero__swoosh" viewBox="0 0 540 44" aria-hidden="true">
          <path d="M0 42C120 -6 330 -8 540 34C330 4 130 8 0 42Z" />
        </svg>
        <p className="lede">Premium private jet and helicopter charter services across India.</p>
        <div className="actions">
          <Link to="/#services" className="btn btn--gold">Explore our charter services <ArrowRight aria-hidden="true" /></Link>
          <Link to="/enquire" className="btn btn--line">Get in touch</Link>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [ref, seen] = useInView(0.3)
  const [armed, setArmed] = useState(false)

  // Shades start down only if the row is still below the fold, then lift as it scrolls into view.
  useEffect(() => {
    if (ref.current.getBoundingClientRect().top > window.innerHeight && !prefersLessMotion()) setArmed(true)
  }, [ref])

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="services__head">
          <h2 id="services-title">Our charter services</h2>
          <p className="lede">Four ways to travel with us. Choose a window to look closer.</p>
        </div>
        <ul className="services__row" ref={ref}>
          {SERVICES.map((service, index) => (
            <li key={service.slug} style={{ '--i': index }}>
              <Link to={`/services/${service.slug}`} className="service-link" viewTransition>
                <CabinWindow service={service} shade={armed && !seen ? 'closed' : 'open'} sizes="(min-width: 760px) 23vw, 36vw" />
                <span className="service-link__text">
                  <strong>{service.name}</strong>
                  <span>{service.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="why__head">
          <h2 id="why-title">Why choose Vayusetu Aviation?</h2>
          <p className="voice">Fly in comfort. Travel in style.</p>
        </div>
        <ul className="why__row">
          {REASONS.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon aria-hidden="true" strokeWidth={1.25} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <RoutePlanner />
      <Why />
      <Closing />
    </>
  )
}
