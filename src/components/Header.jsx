import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { SERVICES } from '../data/services.js'
import { SITE, telLink } from '../data/site.js'
import { imageUrl } from './Picture.jsx'

const LINKS = [
  ['/#services', 'Services'],
  ['/#route', 'Plan a route'],
  ['/#why', 'Why Vayusetu'],
]

export default function Header() {
  const { pathname, key } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [key])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    document.documentElement.classList.add('menu-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className="header"
      data-solid={pathname !== '/' || scrolled || open}
      onBlur={(event) => open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <div className="header__bar wrap">
        <Link to="/" className="brand" aria-label="Vayusetu Aviation, home">
          <img className="brand__mark" src={imageUrl('logo-mark.webp')} alt="" width="321" height="176" />
          <img className="brand__word" src={imageUrl('logo-word.webp')} alt="" width="597" height="132" />
        </Link>

        <nav className="header__nav" aria-label="Main">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
          <Link to="/enquire" className="btn btn--line btn--small">Get in touch</Link>
        </nav>

        <button className="header__toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <nav id="menu" className="menu" aria-label="Menu" hidden={!open}>
        <div className="wrap">
          {SERVICES.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`} className="menu__service">{service.name}</Link>
          ))}
          <Link to="/#route" className="menu__link">Plan a route</Link>
          <Link to="/#why" className="menu__link">Why Vayusetu</Link>
          <Link to="/enquire" className="btn btn--gold">Get in touch today</Link>
          {SITE.phone && <a className="menu__mail" href={telLink}>{SITE.phone}</a>}
          <a className="menu__mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </nav>
    </header>
  )
}
