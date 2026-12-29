import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Crown, Globe, Handshake, ShieldCheck } from 'lucide-react'
import CabinWindow from '../components/CabinWindow.jsx'
import Closing from '../components/Closing.jsx'
import Picture, { srcSet } from '../components/Picture.jsx'
import RoutePlanner from '../components/RoutePlanner.jsx'
import { getServices } from '../data/services.js'
import { useLang } from '../i18n/index.js'
import { prefersLessMotion, useInView } from '../lib/useInView.js'

// Portrait and narrow screens stack the hero: words first, then a tighter crop of the scene
const STACKED = '(max-width: 899px), (max-aspect-ratio: 11/10)'

const REASON_ICONS = [ShieldCheck, Crown, Handshake, Globe]

function Hero() {
  const { t, link } = useLang()
  return (
    <section className="hero">
      <div className="hero__scene">
        <Picture
          name="hero-wide"
          widths={[1500, 2398]}
          ratio={2398 / 1828}
          sizes="132vh"
          alt={t.hero.alt}
          fetchPriority="high"
        >
          <source media={STACKED} type="image/avif" srcSet={srcSet('hero-tall', [780, 1190], 'avif')} sizes="100vw" />
          <source media={STACKED} type="image/webp" srcSet={srcSet('hero-tall', [780, 1190], 'webp')} sizes="100vw" />
        </Picture>
      </div>
      <div className="wrap hero__copy">
        <h1>
          {t.hero.lines[0]} <br />
          {t.hero.lines[1]} <em>{t.hero.accent}</em>
        </h1>
        <svg className="hero__swoosh" viewBox="0 0 540 44" aria-hidden="true">
          <path d="M0 42C120 -6 330 -8 540 34C330 4 130 8 0 42Z" />
        </svg>
        <p className="lede">{t.hero.lede}</p>
        <div className="actions">
          <Link to={link('/#services')} className="btn btn--gold">{t.hero.explore} <ArrowRight aria-hidden="true" /></Link>
          <Link to={link('/enquire')} className="btn btn--line">{t.nav.touch}</Link>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { lang, t, link } = useLang()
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
          <h2 id="services-title">{t.services.title}</h2>
          <p className="lede">{t.services.lede}</p>
        </div>
        <ul className="services__row" ref={ref}>
          {getServices(lang).map((service, index) => (
            <li key={service.slug} style={{ '--i': index % 4 }}>
              <Link to={link(`/services/${service.slug}`)} className="service-link" viewTransition>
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
  const { t } = useLang()
  return (
    <section className="why" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="why__head">
          <h2 id="why-title">{t.why.title}</h2>
          <p className="voice">{t.why.voice}</p>
        </div>
        <ul className="why__row">
          {t.why.reasons.map(([title, text], index) => {
            const Icon = REASON_ICONS[index]
            return (
              <li key={index}>
                <Icon aria-hidden="true" strokeWidth={1.25} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )
          })}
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
