import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { getServices } from '../data/services.js'
import { SITE, telLink } from '../data/site.js'
import { useLang } from '../i18n/index.js'
import LangSwitch from './LangSwitch.jsx'
import { imageUrl } from './Picture.jsx'

const LINKS = [
  ['/#services', 'services'],
  ['/#route', 'route'],
  ['/#why', 'why'],
]

export default function Header() {
  const { key } = useLocation()
  const { lang, path, t, link } = useLang()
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
      data-solid={path !== '/' || scrolled || open}
      onBlur={(event) => open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <div className="header__bar wrap">
        <Link to={link('/')} className="brand" aria-label={t.brandHome}>
          <img className="brand__mark" src={imageUrl('logo-mark.webp')} alt="" width="321" height="176" />
          <img className="brand__word" src={imageUrl('logo-word.webp')} alt="" width="597" height="132" />
        </Link>

        <nav className="header__nav" aria-label={t.nav.main}>
          {LINKS.map(([to, name]) => (
            <Link key={to} to={link(to)}>{t.nav[name]}</Link>
          ))}
          <Link to={link('/enquire')} className="btn btn--line btn--small">{t.nav.touch}</Link>
        </nav>

        <LangSwitch />

        <button className="header__toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? t.nav.close : t.nav.open}</span>
        </button>
      </div>

      <nav id="menu" className="menu" aria-label={t.nav.menu} hidden={!open}>
        <div className="wrap">
          {getServices(lang).map((service) => (
            <Link key={service.slug} to={link(`/services/${service.slug}`)} className="menu__service">{service.name}</Link>
          ))}
          <Link to={link('/#route')} className="menu__link">{t.nav.route}</Link>
          <Link to={link('/#why')} className="menu__link">{t.nav.why}</Link>
          <Link to={link('/enquire')} className="btn btn--gold">{t.nav.touchToday}</Link>
          {SITE.phone && <a className="menu__mail" href={telLink}>{SITE.phone}</a>}
          <a className="menu__mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </nav>
    </header>
  )
}
